<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Resources\DepartmentResource;
use App\Http\Resources\TeamLevelResource;
use App\Http\Resources\TeamMemberResource;
use App\Models\Department;
use App\Models\TeamLevel;
use App\Models\TeamMember;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TeamController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $level = trim((string) $request->query('level', ''));
        $department = trim((string) $request->query('department', ''));
        $featured = $request->boolean('featured');

        $members = TeamMember::query()
            ->visible()
            ->with(['level:id,name,slug,badge_style,display_order', 'department:id,name,slug'])
            ->when($search !== '', function (Builder $query) use ($search): void {
                $query->where(function (Builder $query) use ($search): void {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('job_title', 'like', "%{$search}%")
                        ->orWhere('tagline', 'like', "%{$search}%");
                });
            })
            ->when($level !== '', fn (Builder $query) => $query->whereHas(
                'level',
                fn (Builder $query) => $query->where('slug', $level),
            ))
            ->when($department !== '', fn (Builder $query) => $query->whereHas(
                'department',
                fn (Builder $query) => $query->where('slug', $department),
            ))
            ->when($featured, fn (Builder $query) => $query->featured())
            ->ordered()
            ->paginate(9)
            ->withQueryString()
            ->through(fn (TeamMember $member): array => (new TeamMemberResource($member))->resolve());

        return Inertia::render('team/index', [
            'members' => $members,
            'levels' => TeamLevelResource::collection(
                TeamLevel::query()->active()->ordered()->get(),
            )->resolve(),
            'departments' => DepartmentResource::collection(
                Department::query()->active()->ordered()->get(),
            )->resolve(),
            'filters' => [
                'search' => $search,
                'level' => $level,
                'department' => $department,
                'featured' => $featured,
            ],
        ]);
    }

    public function show(TeamMember $teamMember): Response
    {
        $teamMember->load([
            'level:id,name,slug,badge_style,display_order,is_active',
            'department:id,name,slug,is_active',
            'photos',
        ]);

        abort_unless($teamMember->is_active, 404);

        $levelIsActive = $teamMember->level->is_active;
        $departmentIsActive = $teamMember->department === null || $teamMember->department->is_active;

        abort_unless($levelIsActive && $departmentIsActive, 404);

        $related = TeamMember::query()
            ->visible()
            ->whereKeyNot($teamMember->getKey())
            ->where(function (Builder $query) use ($teamMember): void {
                $query->where('team_level_id', $teamMember->team_level_id);

                if ($teamMember->department_id !== null) {
                    $query->orWhere('department_id', $teamMember->department_id);
                }
            })
            ->with(['level:id,name,slug,badge_style,display_order', 'department:id,name,slug'])
            ->ordered()
            ->limit(3)
            ->get();

        if ($related->isEmpty()) {
            $related = TeamMember::query()
                ->visible()
                ->whereKeyNot($teamMember->getKey())
                ->with(['level:id,name,slug,badge_style,display_order', 'department:id,name,slug'])
                ->ordered()
                ->limit(3)
                ->get();
        }

        return Inertia::render('team/show', [
            'member' => (new TeamMemberResource($teamMember))->resolve(),
            'related' => TeamMemberResource::collection($related)->resolve(),
        ]);
    }
}
