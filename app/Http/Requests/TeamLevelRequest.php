<?php

namespace App\Http\Requests;

use App\Models\TeamLevel;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class TeamLevelRequest extends FormRequest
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
        /** @var TeamLevel|null $level */
        $level = $this->route('team_level');

        return [
            'name' => ['required', 'string', 'max:100'],
            'slug' => [
                'required',
                'alpha_dash',
                'max:100',
                Rule::unique('team_levels', 'slug')->ignore($level?->id),
            ],
            'description' => ['nullable', 'string', 'max:500'],
            'badge_style' => ['nullable', Rule::in(['lime', 'violet', 'cyan', 'amber', 'pink', 'slate'])],
            'display_order' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'is_active' => ['boolean'],
        ];
    }

    protected function prepareForValidation(): void
    {
        if (blank($this->input('slug')) && filled($this->input('name'))) {
            $this->merge(['slug' => Str::slug((string) $this->input('name'))]);
        }

        $this->merge(['is_active' => $this->boolean('is_active')]);
    }
}
