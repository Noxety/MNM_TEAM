<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTeamMemberRequest;
use App\Http\Requests\UpdateTeamMemberRequest;
use App\Models\Department;
use App\Models\TeamLevel;
use App\Models\TeamMember;
use App\Models\TeamMemberPhoto;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class TeamMemberController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $level = $request->query('level');
        $department = $request->query('department');
        $status = $request->query('status');
        $featured = $request->query('featured');

        $members = TeamMember::query()
            ->with(['level:id,name,badge_style', 'department:id,name'])
            ->when($search !== '', function (Builder $query) use ($search): void {
                $query->where(function (Builder $query) use ($search): void {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('job_title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%");
                });
            })
            ->when($level, fn (Builder $query) => $query->where('team_level_id', $level))
            ->when($department, fn (Builder $query) => $query->where('department_id', $department))
            ->when($status === 'active', fn (Builder $query) => $query->where('is_active', true))
            ->when($status === 'inactive', fn (Builder $query) => $query->where('is_active', false))
            ->when($featured === 'yes', fn (Builder $query) => $query->where('is_featured', true))
            ->ordered()
            ->paginate(10)
            ->withQueryString()
            ->through(fn (TeamMember $member): array => [
                'id' => $member->id,
                'name' => $member->name,
                'slug' => $member->slug,
                'job_title' => $member->job_title,
                'profile_photo_url' => $member->profile_photo_url,
                'level' => [
                    'id' => $member->level->id,
                    'name' => $member->level->name,
                    'badge_style' => $member->level->badge_style,
                ],
                'department' => $member->department
                    ? ['id' => $member->department->id, 'name' => $member->department->name]
                    : null,
                'is_active' => $member->is_active,
                'is_featured' => $member->is_featured,
                'display_order' => $member->display_order,
                'updated_at' => $member->updated_at?->toIso8601String(),
            ]);

        return Inertia::render('admin/team-members/index', [
            'members' => $members,
            'levels' => TeamLevel::query()->ordered()->get(['id', 'name', 'slug', 'is_active']),
            'departments' => Department::query()->ordered()->get(['id', 'name', 'slug', 'is_active']),
            'filters' => [
                'search' => $search,
                'level' => $level,
                'department' => $department,
                'status' => $status,
                'featured' => $featured,
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/team-members/create', [
            ...$this->formOptions(),
        ]);
    }

    public function store(StoreTeamMemberRequest $request): RedirectResponse
    {
        $this->ensurePublishable($request);

        $validated = $request->validated();
        $profilePath = null;
        $galleryPaths = [];

        try {
            DB::transaction(function () use ($request, $validated, &$profilePath, &$galleryPaths): void {
                if ($request->hasFile('profile_photo')) {
                    $storedPath = $request->file('profile_photo')->store('team/profiles', 'public');

                    if ($storedPath === false) {
                        throw new \RuntimeException('Unable to store the profile photo.');
                    }

                    $profilePath = $storedPath;
                }

                $member = TeamMember::query()->create([
                    ...$this->memberAttributes($validated),
                    'profile_photo_path' => $profilePath,
                ]);

                $galleryPaths = $this->storeNewGalleryPhotos($member, $request);
            });
        } catch (Throwable $exception) {
            $this->deleteStoredFile($profilePath);

            foreach ($galleryPaths as $path) {
                $this->deleteStoredFile($path);
            }

            throw $exception;
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Suspect added. The blame graph has been updated.',
        ]);

        return to_route('admin.team-members.index');
    }

    public function edit(TeamMember $teamMember): Response
    {
        $teamMember->load('photos');

        return Inertia::render('admin/team-members/edit', [
            ...$this->formOptions(),
            'member' => $this->memberPayload($teamMember),
        ]);
    }

    public function update(UpdateTeamMemberRequest $request, TeamMember $teamMember): RedirectResponse
    {
        $this->ensurePublishable($request, $teamMember);

        $validated = $request->validated();
        $oldProfilePath = $teamMember->profile_photo_path;
        $newProfilePath = null;
        $newGalleryPaths = [];
        $removedGalleryPaths = [];

        try {
            DB::transaction(function () use (
                $request,
                $validated,
                $teamMember,
                &$newProfilePath,
                &$newGalleryPaths,
                &$removedGalleryPaths
            ): void {
                $attributes = $this->memberAttributes($validated);

                if ($request->hasFile('profile_photo')) {
                    $storedPath = $request->file('profile_photo')->store('team/profiles', 'public');

                    if ($storedPath === false) {
                        throw new \RuntimeException('Unable to store the profile photo.');
                    }

                    $newProfilePath = $storedPath;
                    $attributes['profile_photo_path'] = $newProfilePath;
                } elseif ($request->boolean('remove_profile_photo')) {
                    $attributes['profile_photo_path'] = null;
                }

                $teamMember->update($attributes);

                $this->syncGalleryPhotos($teamMember, $validated, $request, $removedGalleryPaths, $newGalleryPaths);
            });
        } catch (Throwable $exception) {
            $this->deleteStoredFile($newProfilePath);

            foreach ($newGalleryPaths as $path) {
                $this->deleteStoredFile($path);
            }

            throw $exception;
        }

        if (($newProfilePath !== null || $request->boolean('remove_profile_photo')) && $oldProfilePath !== $newProfilePath) {
            $this->deleteStoredFile($oldProfilePath);
        }

        collect($removedGalleryPaths)->each(fn (string $path) => $this->deleteStoredFile($path));

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Profile updated. Witness statements remain unchanged.',
        ]);

        return to_route('admin.team-members.index');
    }

    public function destroy(TeamMember $teamMember): RedirectResponse
    {
        $teamMember->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Profile moved to the witness protection programme.',
        ]);

        return to_route('admin.team-members.index');
    }

    /**
     * @return array{levels: mixed, departments: mixed}
     */
    private function formOptions(): array
    {
        return [
            'levels' => TeamLevel::query()
                ->active()
                ->ordered()
                ->get(['id', 'name', 'slug', 'badge_style']),
            'departments' => Department::query()
                ->active()
                ->ordered()
                ->get(['id', 'name', 'slug']),
        ];
    }

    /**
     * @param  array<string, mixed>  $validated
     * @return array<string, mixed>
     */
    private function memberAttributes(array $validated): array
    {
        $skills = [];

        foreach ($validated['skills'] ?? [] as $skill) {
            $skill = trim((string) $skill);

            if ($skill !== '' && ! in_array($skill, $skills, true)) {
                $skills[] = $skill;
            }
        }

        $socialLinks = [];

        foreach ([
            'github' => $validated['github_url'] ?? null,
            'linkedin' => $validated['linkedin_url'] ?? null,
            'x' => $validated['x_url'] ?? null,
            'website' => $validated['website_url'] ?? null,
        ] as $key => $url) {
            if (filled($url)) {
                $socialLinks[$key] = (string) $url;
            }
        }

        return [
            ...Arr::only($validated, [
                'team_level_id',
                'department_id',
                'name',
                'slug',
                'job_title',
                'tagline',
                'bio',
                'favorite_excuse',
                'superpower',
                'current_status',
                'is_featured',
                'is_active',
            ]),
            'skills' => $skills,
            'social_links' => $socialLinks,
            'display_order' => $validated['display_order'] ?? 0,
        ];
    }

    private function ensurePublishable(Request $request, ?TeamMember $member = null): void
    {
        $willHavePortrait = $request->hasFile('profile_photo')
            || (! $request->boolean('remove_profile_photo') && filled($member?->profile_photo_path));

        if ($request->boolean('is_active') && ! $willHavePortrait) {
            throw ValidationException::withMessages([
                'profile_photo' => 'Upload a profile portrait before publishing this suspect.',
            ]);
        }
    }

    /**
     * @return array<int, string>
     */
    private function storeNewGalleryPhotos(TeamMember $member, Request $request): array
    {
        $paths = [];
        $captions = $request->input('new_gallery_captions', []);
        $nextOrder = (int) $member->photos()->max('display_order') + 1;

        foreach ($request->file('gallery_photos', []) as $index => $file) {
            $path = $file->store('team/gallery', 'public');

            if ($path === false) {
                throw new \RuntimeException('Unable to store a gallery photo.');
            }

            $paths[] = $path;

            $member->photos()->create([
                'image_path' => $path,
                'caption' => $this->nullableCaption($captions[$index] ?? null),
                'display_order' => $nextOrder + $index,
            ]);
        }

        return $paths;
    }

    /**
     * @param  array<string, mixed>  $validated
     * @param  array<int, string>  $removedPaths
     * @param  array<int, string>  $newPaths
     */
    private function syncGalleryPhotos(
        TeamMember $member,
        array $validated,
        Request $request,
        array &$removedPaths,
        array &$newPaths
    ): void {
        $removedIds = [];

        foreach ($validated['removed_gallery_ids'] ?? [] as $id) {
            $removedId = (int) $id;

            if (! in_array($removedId, $removedIds, true)) {
                $removedIds[] = $removedId;
            }
        }

        if ($removedIds !== []) {
            $removedPhotos = $member->photos()->whereIn('id', $removedIds)->get();

            foreach ($removedPhotos as $photo) {
                $removedPaths[] = $photo->image_path;
                $photo->delete();
            }
        }

        foreach ($validated['gallery'] ?? [] as $item) {
            /** @var TeamMemberPhoto|null $photo */
            $photo = $member->photos()->whereKey($item['id'])->first();

            if ($photo === null) {
                continue;
            }

            $photo->update([
                'caption' => $this->nullableCaption($item['caption'] ?? null),
                'display_order' => (int) $item['display_order'],
            ]);
        }

        $captions = $validated['new_gallery_captions'] ?? [];
        $nextOrder = (int) $member->photos()->max('display_order') + 1;

        foreach ($request->file('gallery_photos', []) as $index => $file) {
            $path = $file->store('team/gallery', 'public');

            if ($path === false) {
                throw new \RuntimeException('Unable to store a gallery photo.');
            }

            $newPaths[] = $path;

            $member->photos()->create([
                'image_path' => $path,
                'caption' => $this->nullableCaption($captions[$index] ?? null),
                'display_order' => $nextOrder + $index,
            ]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    private function memberPayload(TeamMember $member): array
    {
        $social = $member->social_links ?? [];

        return [
            'id' => $member->id,
            'name' => $member->name,
            'slug' => $member->slug,
            'job_title' => $member->job_title,
            'team_level_id' => $member->team_level_id,
            'department_id' => $member->department_id,
            'profile_photo_url' => $member->profile_photo_url,
            'tagline' => $member->tagline ?? '',
            'bio' => $member->bio ?? '',
            'favorite_excuse' => $member->favorite_excuse ?? '',
            'superpower' => $member->superpower ?? '',
            'current_status' => $member->current_status ?? '',
            'skills' => $member->skills ?? [],
            'github_url' => $social['github'] ?? '',
            'linkedin_url' => $social['linkedin'] ?? '',
            'x_url' => $social['x'] ?? '',
            'website_url' => $social['website'] ?? '',
            'is_featured' => $member->is_featured,
            'is_active' => $member->is_active,
            'display_order' => $member->display_order,
            'gallery' => $member->photos->map(fn (TeamMemberPhoto $photo): array => [
                'id' => $photo->id,
                'image_url' => $photo->image_url,
                'caption' => $photo->caption ?? '',
                'display_order' => $photo->display_order,
            ])->values(),
        ];
    }

    private function nullableCaption(mixed $caption): ?string
    {
        $caption = trim((string) $caption);

        return $caption === '' ? null : Str::limit($caption, 255, '');
    }

    private function deleteStoredFile(?string $path): void
    {
        if (blank($path) || Str::startsWith($path, ['http://', 'https://', '/'])) {
            return;
        }

        Storage::disk('public')->delete($path);
    }
}
