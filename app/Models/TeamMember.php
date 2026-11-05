<?php

namespace App\Models;

use Database\Factories\TeamMemberFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property int $team_level_id
 * @property int|null $department_id
 * @property string $name
 * @property string $slug
 * @property string $job_title
 * @property string|null $profile_photo_path
 * @property string $profile_photo_url
 * @property string|null $tagline
 * @property string|null $bio
 * @property string|null $favorite_excuse
 * @property string|null $superpower
 * @property string|null $current_status
 * @property array<int, string>|null $skills
 * @property array<string, string>|null $social_links
 * @property bool $is_featured
 * @property bool $is_active
 * @property int $display_order
 * @property TeamLevel $level
 * @property Department|null $department
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property Carbon|null $deleted_at
 */
#[Fillable([
    'team_level_id',
    'department_id',
    'name',
    'slug',
    'job_title',
    'profile_photo_path',
    'tagline',
    'bio',
    'favorite_excuse',
    'superpower',
    'current_status',
    'skills',
    'social_links',
    'is_featured',
    'is_active',
    'display_order',
])]
class TeamMember extends Model
{
    /** @use HasFactory<TeamMemberFactory> */
    use HasFactory, SoftDeletes;

    protected $appends = ['profile_photo_url'];

    /**
     * @return BelongsTo<TeamLevel, $this>
     */
    public function level(): BelongsTo
    {
        return $this->belongsTo(TeamLevel::class, 'team_level_id');
    }

    /**
     * @return BelongsTo<Department, $this>
     */
    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }

    /**
     * @return HasMany<TeamMemberPhoto, $this>
     */
    public function photos(): HasMany
    {
        return $this->hasMany(TeamMemberPhoto::class)->orderBy('display_order')->orderBy('id');
    }

    /**
     * Public visibility includes an active level and, when assigned, an active department.
     *
     * @param  Builder<TeamMember>  $query
     * @return Builder<TeamMember>
     */
    public function scopeVisible(Builder $query): Builder
    {
        return $query
            ->where('is_active', true)
            ->whereHas('level', fn (Builder $level) => $level->where('is_active', true))
            ->where(function (Builder $query): void {
                $query->whereNull('department_id')
                    ->orWhereHas('department', fn (Builder $department) => $department->where('is_active', true));
            });
    }

    /**
     * @param  Builder<TeamMember>  $query
     * @return Builder<TeamMember>
     */
    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    /**
     * @param  Builder<TeamMember>  $query
     * @return Builder<TeamMember>
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('display_order')->orderBy('name');
    }

    public function getProfilePhotoUrlAttribute(): ?string
    {
        $path = $this->profile_photo_path;

        if (blank($path)) {
            return null;
        }

        if (Str::startsWith($path, ['http://', 'https://'])) {
            return $path;
        }

        if (Str::startsWith($path, '/')) {
            return url($path);
        }

        return url(Storage::disk('public')->url($path));
    }

    protected function casts(): array
    {
        return [
            'skills' => 'array',
            'social_links' => 'array',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
            'display_order' => 'integer',
        ];
    }
}
