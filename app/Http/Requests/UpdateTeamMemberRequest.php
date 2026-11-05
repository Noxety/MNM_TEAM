<?php

namespace App\Http\Requests;

use App\Models\TeamMember;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Support\Str;

class UpdateTeamMemberRequest extends StoreTeamMemberRequest
{
    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        /** @var TeamMember $member */
        $member = $this->route('team_member');

        return [
            ...$this->memberRules($member->id),
            'gallery' => ['nullable', 'array', 'max:50'],
            'gallery.*.id' => ['required', 'integer'],
            'gallery.*.caption' => ['nullable', 'string', 'max:255'],
            'gallery.*.display_order' => ['required', 'integer', 'min:0', 'max:9999'],
            'removed_gallery_ids' => ['nullable', 'array', 'max:50'],
            'removed_gallery_ids.*' => ['integer'],
        ];
    }

    protected function prepareForValidation(): void
    {
        parent::prepareForValidation();

        if (blank($this->input('slug')) && filled($this->input('name'))) {
            $this->merge(['slug' => Str::slug((string) $this->input('name'))]);
        }
    }
}
