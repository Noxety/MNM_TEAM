<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class StoreTeamMemberRequest extends FormRequest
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
        return $this->memberRules();
    }

    protected function prepareForValidation(): void
    {
        if (blank($this->input('slug')) && filled($this->input('name'))) {
            $this->merge(['slug' => Str::slug((string) $this->input('name'))]);
        }

        $this->merge([
            'is_active' => $this->boolean('is_active'),
            'is_featured' => $this->boolean('is_featured'),
        ]);
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    protected function memberRules(?int $ignoreId = null): array
    {
        return [
            'name' => ['required', 'string', 'max:150'],
            'slug' => [
                'required',
                'alpha_dash',
                'max:150',
                Rule::unique('team_members', 'slug')->ignore($ignoreId),
            ],
            'job_title' => ['required', 'string', 'max:150'],
            'team_level_id' => [
                'required',
                Rule::exists('team_levels', 'id')->where('is_active', true),
            ],
            'department_id' => [
                'nullable',
                Rule::exists('departments', 'id')->where('is_active', true),
            ],
            'profile_photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'remove_profile_photo' => ['sometimes', 'boolean'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'bio' => ['nullable', 'string', 'max:5000'],
            'favorite_excuse' => ['nullable', 'string', 'max:255'],
            'superpower' => ['nullable', 'string', 'max:255'],
            'current_status' => ['nullable', 'string', 'max:255'],
            'skills' => ['nullable', 'array', 'max:20'],
            'skills.*' => ['string', 'max:40'],
            'github_url' => ['nullable', 'url:http,https', 'max:255'],
            'linkedin_url' => ['nullable', 'url:http,https', 'max:255'],
            'x_url' => ['nullable', 'url:http,https', 'max:255'],
            'website_url' => ['nullable', 'url:http,https', 'max:255'],
            'gallery_photos' => ['nullable', 'array', 'max:6'],
            'gallery_photos.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'new_gallery_captions' => ['nullable', 'array', 'max:6'],
            'new_gallery_captions.*' => ['nullable', 'string', 'max:255'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
            'display_order' => ['nullable', 'integer', 'min:0', 'max:9999'],
        ];
    }
}
