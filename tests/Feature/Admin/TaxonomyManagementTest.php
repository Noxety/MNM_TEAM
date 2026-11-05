<?php

namespace Tests\Feature\Admin;

use App\Models\Department;
use App\Models\TeamLevel;
use App\Models\TeamMember;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TaxonomyManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_manage_team_levels(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->post(route('admin.team-levels.store'), [
                'name' => 'Staff Engineer',
                'description' => 'Owns the architecture and the apology.',
                'badge_style' => 'lime',
                'display_order' => 4,
                'is_active' => true,
            ])
            ->assertRedirect(route('admin.team-levels.index'));

        $level = TeamLevel::query()->firstOrFail();

        $this->assertSame('staff-engineer', $level->slug);
        $this->assertSame(4, $level->display_order);
        $this->assertTrue($level->is_active);

        $this->actingAs($admin)
            ->put(route('admin.team-levels.update', $level), [
                'name' => 'Principal Engineer',
                'slug' => 'principal-engineer',
                'description' => 'Blames the roadmap.',
                'badge_style' => 'violet',
                'display_order' => 2,
                'is_active' => false,
            ])
            ->assertRedirect(route('admin.team-levels.index'));

        $level->refresh();
        $this->assertSame('Principal Engineer', $level->name);
        $this->assertSame('principal-engineer', $level->slug);
        $this->assertSame('violet', $level->badge_style);
        $this->assertFalse($level->is_active);

        $this->actingAs($admin)
            ->get(route('admin.team-levels.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/team-levels/index')
                ->has('levels', 1)
                ->where('levels.0.id', $level->id));
    }

    public function test_team_level_with_members_cannot_be_deleted_but_empty_levels_can(): void
    {
        $admin = User::factory()->admin()->create();
        $used = TeamLevel::factory()->create();
        $empty = TeamLevel::factory()->create();
        $member = TeamMember::factory()->forLevel($used)->create();

        $this->actingAs($admin)
            ->delete(route('admin.team-levels.destroy', $used))
            ->assertRedirect(route('admin.team-levels.index'));

        $this->assertDatabaseHas('team_levels', ['id' => $used->id]);

        $member->delete();

        $this->actingAs($admin)
            ->delete(route('admin.team-levels.destroy', $used))
            ->assertRedirect(route('admin.team-levels.index'));

        $this->assertDatabaseHas('team_levels', ['id' => $used->id]);

        $this->actingAs($admin)
            ->delete(route('admin.team-levels.destroy', $empty))
            ->assertRedirect(route('admin.team-levels.index'));

        $this->assertDatabaseMissing('team_levels', ['id' => $empty->id]);
    }

    public function test_admin_can_manage_departments(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->post(route('admin.departments.store'), [
                'name' => 'Applied Blame',
                'description' => 'Turns incidents into case studies.',
                'display_order' => 1,
                'is_active' => true,
            ])
            ->assertRedirect(route('admin.departments.index'));

        $department = Department::query()->firstOrFail();

        $this->assertSame('applied-blame', $department->slug);
        $this->assertTrue($department->is_active);

        $this->actingAs($admin)
            ->put(route('admin.departments.update', $department), [
                'name' => 'Applied Accountability',
                'slug' => 'applied-accountability',
                'description' => 'Still not our fault.',
                'display_order' => 5,
                'is_active' => false,
            ])
            ->assertRedirect(route('admin.departments.index'));

        $department->refresh();
        $this->assertSame('Applied Accountability', $department->name);
        $this->assertFalse($department->is_active);

        $this->actingAs($admin)
            ->get(route('admin.departments.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/departments/index')
                ->has('departments', 1)
                ->where('departments.0.id', $department->id));
    }

    public function test_department_with_members_cannot_be_deleted_but_empty_departments_can(): void
    {
        $admin = User::factory()->admin()->create();
        $used = Department::factory()->create();
        $empty = Department::factory()->create();
        $member = TeamMember::factory()->inDepartment($used)->create();

        $this->actingAs($admin)
            ->delete(route('admin.departments.destroy', $used))
            ->assertRedirect(route('admin.departments.index'));

        $this->assertDatabaseHas('departments', ['id' => $used->id]);

        $member->delete();

        $this->actingAs($admin)
            ->delete(route('admin.departments.destroy', $used))
            ->assertRedirect(route('admin.departments.index'));

        $this->assertDatabaseHas('departments', ['id' => $used->id]);

        $this->actingAs($admin)
            ->delete(route('admin.departments.destroy', $empty))
            ->assertRedirect(route('admin.departments.index'));

        $this->assertDatabaseMissing('departments', ['id' => $empty->id]);
    }

    public function test_taxonomy_slugs_must_be_unique(): void
    {
        $admin = User::factory()->admin()->create();
        $level = TeamLevel::factory()->create(['slug' => 'taken-level']);
        $department = Department::factory()->create(['slug' => 'taken-department']);

        $this->actingAs($admin)
            ->post(route('admin.team-levels.store'), [
                'name' => 'Another Level',
                'slug' => $level->slug,
                'is_active' => true,
            ])
            ->assertSessionHasErrors('slug');

        $this->actingAs($admin)
            ->post(route('admin.departments.store'), [
                'name' => 'Another Department',
                'slug' => $department->slug,
                'is_active' => true,
            ])
            ->assertSessionHasErrors('slug');
    }
}
