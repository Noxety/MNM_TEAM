<?php

namespace Tests\Feature\Public;

use App\Models\Department;
use App\Models\TeamLevel;
use App\Models\TeamMember;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicTeamTest extends TestCase
{
    use RefreshDatabase;

    public function test_team_index_only_lists_visible_members(): void
    {
        $activeLevel = TeamLevel::factory()->create();
        $inactiveLevel = TeamLevel::factory()->inactive()->create();
        $activeDepartment = Department::factory()->create();
        $inactiveDepartment = Department::factory()->inactive()->create();

        $visible = TeamMember::factory()->forLevel($activeLevel)->create([
            'name' => 'Visible Member',
            'display_order' => 1,
        ]);
        $inactive = TeamMember::factory()->forLevel($activeLevel)->inactive()->create();
        $inactiveLevelMember = TeamMember::factory()->forLevel($inactiveLevel)->create();
        $inactiveDepartmentMember = TeamMember::factory()
            ->forLevel($activeLevel)
            ->inDepartment($inactiveDepartment)
            ->create();
        $activeDepartmentMember = TeamMember::factory()
            ->forLevel($activeLevel)
            ->inDepartment($activeDepartment)
            ->create(['display_order' => 2]);

        $this->get(route('team.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('team/index')
                ->has('members.data', 2)
                ->where('members.data.0.id', $visible->id)
                ->where('members.data.1.id', $activeDepartmentMember->id)
                ->where('filters.search', '')
                ->where('filters.level', '')
                ->where('filters.department', '')
                ->where('filters.featured', false)
                ->has('levels', 1)
                ->has('departments', 1));

        $this->assertDatabaseHas('team_members', ['id' => $inactive->id]);
        $this->assertDatabaseHas('team_members', ['id' => $inactiveLevelMember->id]);
        $this->assertDatabaseHas('team_members', ['id' => $inactiveDepartmentMember->id]);
    }

    public function test_team_index_filters_by_search_level_department_and_featured(): void
    {
        $engineering = TeamLevel::factory()->create(['name' => 'Engineering Level']);
        $design = TeamLevel::factory()->create(['name' => 'Design Level']);
        $platform = Department::factory()->create(['name' => 'Platform Department']);
        $brand = Department::factory()->create(['name' => 'Brand Department']);

        $matching = TeamMember::factory()
            ->forLevel($engineering)
            ->inDepartment($platform)
            ->featured()
            ->create([
                'name' => 'Ada Lovelace',
                'job_title' => 'Principal Blame Engineer',
                'tagline' => 'Ships the algorithm and the apology.',
            ]);

        TeamMember::factory()
            ->forLevel($design)
            ->inDepartment($brand)
            ->create([
                'name' => 'Grace Hopper',
                'job_title' => 'Design Systems Lead',
                'tagline' => 'Makes the bug report beautiful.',
            ]);

        $this->get(route('team.index', ['search' => 'Lovelace']))
            ->assertInertia(fn (Assert $page) => $page
                ->has('members.data', 1)
                ->where('members.data.0.id', $matching->id));

        $this->get(route('team.index', ['level' => $engineering->slug]))
            ->assertInertia(fn (Assert $page) => $page
                ->has('members.data', 1)
                ->where('members.data.0.id', $matching->id));

        $this->get(route('team.index', ['department' => $brand->slug]))
            ->assertInertia(fn (Assert $page) => $page
                ->has('members.data', 1)
                ->where('members.data.0.name', 'Grace Hopper'));

        $this->get(route('team.index', ['featured' => 1]))
            ->assertInertia(fn (Assert $page) => $page
                ->has('members.data', 1)
                ->where('members.data.0.id', $matching->id)
                ->where('filters.featured', true));
    }

    public function test_public_profile_can_be_viewed_and_exposes_gallery(): void
    {
        $member = TeamMember::factory()->create();
        $member->photos()->createMany([
            ['image_path' => '/team/gallery/one.jpg', 'caption' => 'One', 'display_order' => 0],
            ['image_path' => '/team/gallery/two.jpg', 'caption' => 'Two', 'display_order' => 1],
        ]);

        $this->get(route('team.show', $member->slug))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('team/show')
                ->where('member.slug', $member->slug)
                ->has('member.gallery', 2)
                ->where('member.gallery.0.caption', 'One')
                ->has('related'));
    }

    public function test_public_profile_is_hidden_when_member_or_taxonomy_is_inactive(): void
    {
        $inactiveMember = TeamMember::factory()->inactive()->create();
        $inactiveLevel = TeamLevel::factory()->inactive()->create();
        $inactiveLevelMember = TeamMember::factory()->forLevel($inactiveLevel)->create();
        $inactiveDepartment = Department::factory()->inactive()->create();
        $inactiveDepartmentMember = TeamMember::factory()
            ->inDepartment($inactiveDepartment)
            ->create();

        $this->get(route('team.show', $inactiveMember->slug))->assertNotFound();
        $this->get(route('team.show', $inactiveLevelMember->slug))->assertNotFound();
        $this->get(route('team.show', $inactiveDepartmentMember->slug))->assertNotFound();
    }

    public function test_related_members_are_visible_and_limited_to_three(): void
    {
        $level = TeamLevel::factory()->create();
        $department = Department::factory()->create();
        $member = TeamMember::factory()->forLevel($level)->inDepartment($department)->create();

        $sameLevel = TeamMember::factory()->forLevel($level)->create(['display_order' => 1]);
        $sameDepartment = TeamMember::factory()
            ->forLevel(TeamLevel::factory()->create())
            ->inDepartment($department)
            ->create(['display_order' => 2]);
        $third = TeamMember::factory()->forLevel($level)->create(['display_order' => 3]);
        TeamMember::factory()->forLevel($level)->create(['display_order' => 4]);
        TeamMember::factory()->forLevel($level)->inactive()->create(['display_order' => 0]);

        $this->get(route('team.show', $member->slug))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('related', 3)
                ->where('related.0.id', $sameLevel->id)
                ->where('related.1.id', $sameDepartment->id)
                ->where('related.2.id', $third->id));
    }

    public function test_home_only_shows_visible_featured_members_and_falls_back_to_visible_members(): void
    {
        $level = TeamLevel::factory()->create();

        $featured = TeamMember::factory()->forLevel($level)->featured()->create(['display_order' => 1]);
        $regular = TeamMember::factory()->forLevel($level)->create(['display_order' => 2]);
        $hiddenFeatured = TeamMember::factory()->forLevel($level)->featured()->inactive()->create();

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('home')
                ->has('featuredMembers', 1)
                ->where('featuredMembers.0.id', $featured->id));

        $featured->update(['is_featured' => false]);

        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page
                ->has('featuredMembers', 2)
                ->where('featuredMembers.0.id', $featured->id)
                ->where('featuredMembers.1.id', $regular->id));

        $this->assertDatabaseHas('team_members', ['id' => $hiddenFeatured->id]);
    }

    public function test_team_index_paginates_nine_members_per_page(): void
    {
        $level = TeamLevel::factory()->create();

        TeamMember::factory()->count(10)->forLevel($level)->create();

        $this->get(route('team.index'))
            ->assertInertia(fn (Assert $page) => $page
                ->has('members.data', 9)
                ->where('members.current_page', 1)
                ->where('members.last_page', 2));

        $this->get(route('team.index', ['page' => 2]))
            ->assertInertia(fn (Assert $page) => $page
                ->has('members.data', 1)
                ->where('members.current_page', 2));
    }
}
