<?php

namespace Tests\Feature\Admin;

use App\Models\Department;
use App\Models\TeamLevel;
use App\Models\TeamMember;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TeamMemberManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_a_member_with_portrait_and_gallery(): void
    {
        Storage::fake('public');

        $admin = User::factory()->admin()->create();
        $level = TeamLevel::factory()->create();
        $department = Department::factory()->create();

        $response = $this->actingAs($admin)->post(route('admin.team-members.store'), [
            'name' => 'Ada Lovelace',
            'job_title' => 'Principal Blame Engineer',
            'team_level_id' => $level->id,
            'department_id' => $department->id,
            'profile_photo' => UploadedFile::fake()->image('portrait.jpg', 600, 600),
            'tagline' => 'Ships the algorithm and the apology.',
            'bio' => 'Responsible for the first bug and its first excuse.',
            'favorite_excuse' => 'It worked in the meeting.',
            'superpower' => 'Turning scope creep into a roadmap.',
            'current_status' => 'Accepting blame by appointment.',
            'skills' => [' Laravel ', 'React', 'Laravel'],
            'github_url' => 'https://github.com/ada',
            'linkedin_url' => 'https://www.linkedin.com/in/ada',
            'x_url' => null,
            'website_url' => 'https://ada.example.com',
            'gallery_photos' => [
                UploadedFile::fake()->image('one.jpg'),
                UploadedFile::fake()->image('two.jpg'),
            ],
            'new_gallery_captions' => ['On site', ''],
            'is_featured' => true,
            'is_active' => true,
            'display_order' => 3,
        ]);

        $response->assertRedirect(route('admin.team-members.index'));

        $member = TeamMember::query()->firstOrFail();

        $this->assertSame('ada-lovelace', $member->slug);
        $this->assertSame(['Laravel', 'React'], $member->skills);
        $this->assertSame([
            'github' => 'https://github.com/ada',
            'linkedin' => 'https://www.linkedin.com/in/ada',
            'website' => 'https://ada.example.com',
        ], $member->social_links);
        $this->assertTrue($member->is_featured);
        $this->assertTrue($member->is_active);
        $this->assertSame(3, $member->display_order);
        $this->assertSame($department->id, $member->department_id);
        $this->assertNotNull($member->profile_photo_path);
        Storage::disk('public')->assertExists($member->profile_photo_path);

        $photos = $member->photos()->get();

        $this->assertCount(2, $photos);
        $this->assertSame('On site', $photos[0]->caption);
        $this->assertNull($photos[1]->caption);
        $this->assertSame([1, 2], $photos->pluck('display_order')->all());

        foreach ($photos as $photo) {
            Storage::disk('public')->assertExists($photo->image_path);
        }
    }

    public function test_publishing_a_member_requires_a_portrait(): void
    {
        Storage::fake('public');

        $admin = User::factory()->admin()->create();
        $level = TeamLevel::factory()->create();

        $payload = [
            'name' => 'No Portrait',
            'job_title' => 'Professional Witness',
            'team_level_id' => $level->id,
            'is_active' => true,
        ];

        $this->actingAs($admin)
            ->post(route('admin.team-members.store'), $payload)
            ->assertSessionHasErrors('profile_photo');

        $this->assertDatabaseCount('team_members', 0);

        $this->actingAs($admin)
            ->post(route('admin.team-members.store'), [
                ...$payload,
                'is_active' => false,
            ])
            ->assertRedirect(route('admin.team-members.index'));

        $this->assertDatabaseHas('team_members', [
            'name' => 'No Portrait',
            'profile_photo_path' => null,
            'is_active' => false,
        ]);
    }

    public function test_admin_can_replace_and_remove_a_profile_portrait(): void
    {
        Storage::fake('public');

        $admin = User::factory()->admin()->create();
        $level = TeamLevel::factory()->create();

        Storage::disk('public')->put('team/profiles/old.jpg', 'old');

        $member = TeamMember::factory()->forLevel($level)->create([
            'profile_photo_path' => 'team/profiles/old.jpg',
        ]);

        $this->actingAs($admin)
            ->put(route('admin.team-members.update', $member), [
                'name' => $member->name,
                'job_title' => $member->job_title,
                'team_level_id' => $level->id,
                'profile_photo' => UploadedFile::fake()->image('new.jpg'),
                'is_active' => true,
            ])
            ->assertRedirect(route('admin.team-members.index'));

        $member->refresh();
        $newPath = $member->profile_photo_path;

        $this->assertNotNull($newPath);
        $this->assertNotSame('team/profiles/old.jpg', $newPath);
        Storage::disk('public')->assertMissing('team/profiles/old.jpg');
        Storage::disk('public')->assertExists($newPath);

        $this->actingAs($admin)
            ->put(route('admin.team-members.update', $member), [
                'name' => $member->name,
                'job_title' => $member->job_title,
                'team_level_id' => $level->id,
                'remove_profile_photo' => true,
                'is_active' => true,
            ])
            ->assertSessionHasErrors('profile_photo');

        $this->assertSame($newPath, $member->fresh()->profile_photo_path);

        $this->actingAs($admin)
            ->put(route('admin.team-members.update', $member), [
                'name' => $member->name,
                'job_title' => $member->job_title,
                'team_level_id' => $level->id,
                'remove_profile_photo' => true,
                'is_active' => false,
            ])
            ->assertRedirect(route('admin.team-members.index'));

        $this->assertNull($member->fresh()->profile_photo_path);
        Storage::disk('public')->assertMissing($newPath);
    }

    public function test_admin_can_reorder_remove_and_add_gallery_photos(): void
    {
        Storage::fake('public');

        $admin = User::factory()->admin()->create();
        $member = TeamMember::factory()->create();

        Storage::disk('public')->put('team/gallery/old-one.jpg', 'one');
        Storage::disk('public')->put('team/gallery/old-two.jpg', 'two');

        $first = $member->photos()->create([
            'image_path' => 'team/gallery/old-one.jpg',
            'caption' => 'Old one',
            'display_order' => 1,
        ]);
        $second = $member->photos()->create([
            'image_path' => 'team/gallery/old-two.jpg',
            'caption' => 'Old two',
            'display_order' => 2,
        ]);

        $this->actingAs($admin)
            ->put(route('admin.team-members.update', $member), [
                'name' => $member->name,
                'job_title' => $member->job_title,
                'team_level_id' => $member->team_level_id,
                'is_active' => false,
                'gallery' => [
                    [
                        'id' => $second->id,
                        'caption' => 'New two',
                        'display_order' => 9,
                    ],
                ],
                'removed_gallery_ids' => [$first->id],
                'gallery_photos' => [UploadedFile::fake()->image('new.jpg')],
                'new_gallery_captions' => ['Brand new'],
            ])
            ->assertRedirect(route('admin.team-members.index'));

        $this->assertDatabaseMissing('team_member_photos', ['id' => $first->id]);
        Storage::disk('public')->assertMissing('team/gallery/old-one.jpg');

        $second->refresh();
        $this->assertSame('New two', $second->caption);
        $this->assertSame(9, $second->display_order);
        Storage::disk('public')->assertExists('team/gallery/old-two.jpg');

        $newPhoto = $member->photos()->where('id', '!=', $second->id)->firstOrFail();
        $this->assertSame('Brand new', $newPhoto->caption);
        $this->assertSame(10, $newPhoto->display_order);
        Storage::disk('public')->assertExists($newPhoto->image_path);
    }

    public function test_admin_can_soft_delete_a_member(): void
    {
        $admin = User::factory()->admin()->create();
        $member = TeamMember::factory()->create();

        $this->actingAs($admin)
            ->delete(route('admin.team-members.destroy', $member))
            ->assertRedirect(route('admin.team-members.index'));

        $this->assertSoftDeleted('team_members', ['id' => $member->id]);
    }

    public function test_admin_member_index_supports_search_and_status_filters(): void
    {
        $admin = User::factory()->admin()->create();
        $level = TeamLevel::factory()->create();

        $active = TeamMember::factory()->forLevel($level)->create([
            'name' => 'Visible Engineer',
            'job_title' => 'Staff Bug Wrangler',
        ]);
        $inactive = TeamMember::factory()->forLevel($level)->inactive()->create([
            'name' => 'Former Witness',
            'job_title' => 'Ghost Maintainer',
        ]);

        $this->actingAs($admin)
            ->get(route('admin.team-members.index', ['search' => 'Engineer']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/team-members/index')
                ->has('members.data', 1)
                ->where('members.data.0.id', $active->id)
                ->where('filters.search', 'Engineer'));

        $this->actingAs($admin)
            ->get(route('admin.team-members.index', ['status' => 'inactive']))
            ->assertInertia(fn (Assert $page) => $page
                ->has('members.data', 1)
                ->where('members.data.0.id', $inactive->id));
    }

    public function test_member_validation_rejects_inactive_levels_and_duplicate_slugs(): void
    {
        $admin = User::factory()->admin()->create();
        $inactiveLevel = TeamLevel::factory()->inactive()->create();
        $level = TeamLevel::factory()->create();
        TeamMember::factory()->forLevel($level)->create(['slug' => 'taken-slug']);

        $this->actingAs($admin)
            ->post(route('admin.team-members.store'), [
                'name' => 'Inactive Level',
                'job_title' => 'Witness',
                'team_level_id' => $inactiveLevel->id,
                'is_active' => false,
            ])
            ->assertSessionHasErrors('team_level_id');

        $this->actingAs($admin)
            ->post(route('admin.team-members.store'), [
                'name' => 'Duplicate Slug',
                'slug' => 'taken-slug',
                'job_title' => 'Witness',
                'team_level_id' => $level->id,
                'is_active' => false,
            ])
            ->assertSessionHasErrors('slug');
    }

    public function test_non_admins_cannot_mutate_team_members(): void
    {
        $user = User::factory()->create();
        $member = TeamMember::factory()->create();
        $level = TeamLevel::factory()->create();

        $this->actingAs($user)
            ->put(route('admin.team-members.update', $member), [
                'name' => 'Hacked',
                'job_title' => 'Intruder',
                'team_level_id' => $level->id,
                'is_active' => false,
            ])
            ->assertForbidden();

        $this->actingAs($user)
            ->delete(route('admin.team-members.destroy', $member))
            ->assertForbidden();

        $this->assertDatabaseHas('team_members', ['id' => $member->id]);
        $this->assertNotSoftDeleted('team_members', ['id' => $member->id]);
    }
}
