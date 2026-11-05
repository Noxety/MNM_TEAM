<?php

namespace Database\Factories;

use App\Models\TeamMember;
use App\Models\TeamMemberPhoto;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<TeamMemberPhoto>
 */
class TeamMemberPhotoFactory extends Factory
{
    public function definition(): array
    {
        return [
            'team_member_id' => TeamMember::factory(),
            'image_path' => 'team/gallery/placeholder.jpg',
            'caption' => fake()->sentence(4),
            'display_order' => fake()->numberBetween(0, 10),
        ];
    }
}
