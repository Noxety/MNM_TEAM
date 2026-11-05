<?php

namespace App\Http\Resources;

use App\Models\TeamLevel;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin TeamLevel
 */
class TeamLevelResource extends JsonResource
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
            'description' => $this->description,
            'badge_style' => $this->badge_style,
            'display_order' => $this->display_order,
        ];
    }
}
