<?php

namespace App\Models;

use Database\Factories\TeamMemberPhotoFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property int $team_member_id
 * @property string $image_path
 * @property string|null $caption
 * @property int $display_order
 * @property string $image_url
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['team_member_id', 'image_path', 'caption', 'display_order'])]
class TeamMemberPhoto extends Model
{
    /** @use HasFactory<TeamMemberPhotoFactory> */
    use HasFactory;

    protected $appends = ['image_url'];

    /**
     * @return BelongsTo<TeamMember, $this>
     */
    public function teamMember(): BelongsTo
    {
        return $this->belongsTo(TeamMember::class);
    }

    public function getImageUrlAttribute(): string
    {
        if (Str::startsWith($this->image_path, ['http://', 'https://'])) {
            return $this->image_path;
        }

        if (Str::startsWith($this->image_path, '/')) {
            return url($this->image_path);
        }

        return url(Storage::disk('public')->url($this->image_path));
    }

    protected function casts(): array
    {
        return [
            'display_order' => 'integer',
        ];
    }
}
