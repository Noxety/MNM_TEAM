<?php

namespace App\Http\Resources;

use App\Models\TeamMember;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin TeamMember
 */
class TeamMemberResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'job_title' => $this->job_title,
            'profile_photo_url' => $this->profile_photo_url,
            'tagline' => $this->tagline,
            'bio' => $this->bio,
            'favorite_excuse' => $this->favorite_excuse,
            'superpower' => $this->superpower,
            'current_status' => $this->current_status,
            'skills' => $this->skills ?? [],
            'social_links' => $this->social_links ?? [],
            'is_featured' => $this->is_featured,
            'level' => $this->whenLoaded(
                'level',
                fn () => (new TeamLevelResource($this->level))->resolve(),
            ),
            'department' => $this->whenLoaded(
                'department',
                fn () => $this->department
                    ? (new DepartmentResource($this->department))->resolve()
                    : null,
            ),
            'gallery' => $this->whenLoaded(
                'photos',
                fn () => TeamMemberPhotoResource::collection($this->photos)->resolve(),
                [],
            ),
        ];
    }
}
