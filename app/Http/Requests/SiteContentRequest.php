<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class SiteContentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('manage-team') ?? false;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'brand' => ['required', 'array'],
            'brand.tagline' => ['required', 'string', 'max:120'],
            'brand.short_description' => ['required', 'string', 'max:500'],
            'brand.footer_joke' => ['nullable', 'string', 'max:500'],
            'brand.contact_email' => ['nullable', 'email', 'max:255'],
            'brand.social_links' => ['nullable', 'array', 'max:6'],
            'brand.social_links.*.label' => ['required', 'string', 'max:50'],
            'brand.social_links.*.url' => ['required', 'url:http,https', 'max:255'],

            'home' => ['required', 'array'],
            'home.eyebrow' => ['required', 'string', 'max:180'],
            'home.headline' => ['required', 'string', 'max:180'],
            'home.supporting_text' => ['required', 'string', 'max:1000'],
            'home.primary_cta_label' => ['required', 'string', 'max:60'],
            'home.secondary_cta_label' => ['required', 'string', 'max:60'],
            'home.hero_status' => ['nullable', 'string', 'max:120'],
            'home.stats' => ['array', 'max:6'],
            'home.stats.*.value' => ['required', 'string', 'max:20'],
            'home.stats.*.label' => ['required', 'string', 'max:80'],
            'home.stats.*.note' => ['nullable', 'string', 'max:120'],
            'home.featured_heading' => ['required', 'string', 'max:120'],
            'home.featured_intro' => ['nullable', 'string', 'max:500'],
            'home.expertise_heading' => ['required', 'string', 'max:120'],
            'home.expertise_intro' => ['nullable', 'string', 'max:500'],
            'home.expertise' => ['array', 'max:6'],
            'home.expertise.*.title' => ['required', 'string', 'max:120'],
            'home.expertise.*.tag' => ['nullable', 'string', 'max:40'],
            'home.expertise.*.description' => ['required', 'string', 'max:500'],
            'home.principles_heading' => ['required', 'string', 'max:120'],
            'home.principles_intro' => ['nullable', 'string', 'max:500'],
            'home.principles' => ['array', 'max:6'],
            'home.principles.*.title' => ['required', 'string', 'max:160'],
            'home.principles.*.description' => ['required', 'string', 'max:500'],
            'home.cta_heading' => ['required', 'string', 'max:160'],
            'home.cta_text' => ['nullable', 'string', 'max:500'],
            'home.cta_button_label' => ['required', 'string', 'max:60'],
            'home.marquee' => ['array', 'max:8'],
            'home.marquee.*' => ['string', 'max:80'],

            'team' => ['required', 'array'],
            'team.eyebrow' => ['required', 'string', 'max:180'],
            'team.headline' => ['required', 'string', 'max:180'],
            'team.intro' => ['required', 'string', 'max:1000'],
            'team.empty_state' => ['required', 'string', 'max:255'],

            'seo' => ['required', 'array'],
            'seo.home_title' => ['required', 'string', 'max:160'],
            'seo.home_description' => ['required', 'string', 'max:320'],
            'seo.team_title' => ['required', 'string', 'max:160'],
            'seo.team_description' => ['required', 'string', 'max:320'],
        ];
    }
}
