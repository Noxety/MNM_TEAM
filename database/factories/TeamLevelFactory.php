<?php

namespace Database\Factories;

use App\Models\TeamLevel;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<TeamLevel>
 */
class TeamLevelFactory extends Factory
{
    public function definition(): array
    {
        $name = 'Level '.fake()->unique()->numberBetween(1, 999999);

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'description' => fake()->sentence(),
            'badge_style' => fake()->randomElement(['lime', 'violet', 'cyan', 'amber', 'pink', 'slate']),
            'display_order' => fake()->numberBetween(0, 20),
            'is_active' => true,
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (): array => [
            'is_active' => false,
        ]);
    }
}
