<?php

namespace Tests\Feature\Admin;

use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteContentManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_the_content_editor_with_merged_defaults(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->get(route('admin.content.edit'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/content/edit')
                ->where('content.brand.tagline', 'We Code. You Blame.')
                ->where('content.home.headline', 'Meet the people behind the bugs.'));
    }

    public function test_admin_can_update_site_content_and_the_cache_is_invalidated(): void
    {
        $admin = User::factory()->admin()->create();
        $content = config('blameverse.content');

        // Prime the content cache before the update.
        $this->assertSame('We Code. You Blame.', SiteSetting::content()['brand']['tagline']);

        $content['brand']['tagline'] = 'We Ship. You Celebrate.';
        $content['brand']['contact_email'] = 'blame@example.com';
        $content['home']['headline'] = 'Meet the people behind the features.';
        $content['home']['stats'][0]['value'] = '100%';
        $content['seo']['home_title'] = 'BlameVerse — Now With Fewer Excuses';

        $this->actingAs($admin)
            ->put(route('admin.content.update'), $content)
            ->assertRedirect(route('admin.content.edit'));

        $this->assertDatabaseHas('site_settings', ['key' => SiteSetting::CONTENT_KEY]);

        $fresh = SiteSetting::content();
        $this->assertSame('We Ship. You Celebrate.', $fresh['brand']['tagline']);
        $this->assertSame('Meet the people behind the features.', $fresh['home']['headline']);
        $this->assertSame('100%', $fresh['home']['stats'][0]['value']);

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('site.brand.tagline', 'We Ship. You Celebrate.')
                ->where('site.brand.contact_email', 'blame@example.com')
                ->where('site.home.headline', 'Meet the people behind the features.')
                ->where('site.seo.home_title', 'BlameVerse — Now With Fewer Excuses'));
    }

    public function test_site_content_validation_reports_missing_sections(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->put(route('admin.content.update'), [
                'home' => [],
                'team' => [],
                'seo' => [],
            ])
            ->assertSessionHasErrors(['brand', 'home.eyebrow', 'team.eyebrow', 'seo.home_title']);

        $this->assertDatabaseMissing('site_settings', ['key' => SiteSetting::CONTENT_KEY]);
    }

    public function test_stored_content_is_used_by_the_editor(): void
    {
        $admin = User::factory()->admin()->create();
        $content = config('blameverse.content');
        $content['team']['headline'] = 'The Usual Suspects, Now With Photos';

        SiteSetting::putContent($content);
        Cache::forget(SiteSetting::CACHE_KEY);

        $this->actingAs($admin)
            ->get(route('admin.content.edit'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('content.team.headline', 'The Usual Suspects, Now With Photos'));
    }
}
