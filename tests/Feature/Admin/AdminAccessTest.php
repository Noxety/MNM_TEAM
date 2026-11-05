<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_login_for_admin_pages(): void
    {
        $this->get(route('admin.dashboard'))->assertRedirect(route('login'));
        $this->get(route('admin.team-members.index'))->assertRedirect(route('login'));
        $this->get(route('admin.content.edit'))->assertRedirect(route('login'));
    }

    public function test_non_admin_users_are_forbidden_from_admin_pages(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('admin.dashboard'))
            ->assertForbidden();

        $this->actingAs($user)
            ->post(route('admin.team-members.store'), [])
            ->assertForbidden();

        $this->actingAs($user)
            ->put(route('admin.content.update'), [])
            ->assertForbidden();
    }

    public function test_admins_can_visit_the_admin_dashboard(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->get(route('admin.dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/dashboard')
                ->has('stats')
                ->has('recentMembers')
                ->where('admin', $admin->name));
    }
}
