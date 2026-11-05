<?php

namespace Database\Factories;

use App\Models\Department;
use App\Models\TeamLevel;
use App\Models\TeamMember;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<TeamMember>
 */
class TeamMemberFactory extends Factory
{
    public function definition(): array
    {
        $name = fake()->name();

        return [
            'team_level_id' => TeamLevel::factory(),
            'department_id' => null,
            'name' => $name,
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(1, 999999),
            'job_title' => fake()->jobTitle(),
            'profile_photo_path' => '/portraits/placeholder.svg',
            'tagline' => fake()->sentence(),
            'bio' => fake()->paragraph(),
            'favorite_excuse' => fake()->sentence(),
            'superpower' => fake()->sentence(),
            'current_status' => fake()->sentence(),
            'skills' => ['Laravel', 'React', 'Excuse engineering'],
            'social_links' => ['github' => 'https://github.com/blameverse'],
            'is_featured' => false,
            'is_active' => true,
            'display_order' => fake()->numberBetween(0, 20),
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (): array => [
            'is_active' => false,
        ]);
    }

    public function featured(): static
    {
        return $this->state(fn (): array => [
            'is_featured' => true,
        ]);
    }

    public function withoutPortrait(): static
    {
        return $this->state(fn (): array => [
            'profile_photo_path' => null,
        ]);
    }

    public function forLevel(TeamLevel $level): static
    {
        return $this->state(fn (): array => [
            'team_level_id' => $level->id,
        ]);
    }

    public function inDepartment(Department $department): static
    {
        return $this->state(fn (): array => [
            'department_id' => $department->id,
        ]);
    }
}
