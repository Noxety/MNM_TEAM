<?php

namespace App\Http\Resources;

use App\Models\TeamMemberPhoto;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin TeamMemberPhoto
 */
class TeamMemberPhotoResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'image_url' => $this->image_url,
            'caption' => $this->caption,
            'display_order' => $this->display_order,
        ];
    }
}
