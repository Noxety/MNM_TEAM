<?php

namespace Database\Seeders;

use App\Models\TeamLevel;
use Illuminate\Database\Seeder;

class TeamLevelSeeder extends Seeder
{
    public function run(): void
    {
        $levels = [
            [
                'name' => 'Management',
                'slug' => 'management',
                'description' => 'Owns the roadmap, the meetings, and the phrase “let us take this offline.”',
                'badge_style' => 'violet',
                'display_order' => 1,
            ],
            [
                'name' => 'Lead',
                'slug' => 'lead',
                'description' => 'Senior enough to approve things and wise enough to ask someone else to deploy them.',
                'badge_style' => 'cyan',
                'display_order' => 2,
            ],
            [
                'name' => 'Senior',
                'slug' => 'senior',
                'description' => 'Has seen this bug before. Cannot prove it. Will mention it in review anyway.',
                'badge_style' => 'lime',
                'display_order' => 3,
            ],
            [
                'name' => 'Mid-level',
                'slug' => 'mid-level',
                'description' => 'The engine room. Writes the code and the first draft of the incident report.',
                'badge_style' => 'amber',
                'display_order' => 4,
            ],
            [
                'name' => 'Junior',
                'slug' => 'junior',
                'description' => 'Asks excellent questions, breaks the staging environment, learns quickly.',
                'badge_style' => 'pink',
                'display_order' => 5,
            ],
            [
                'name' => 'Intern',
                'slug' => 'intern',
                'description' => 'Knows where everything is. Has never been given a production password, allegedly.',
                'badge_style' => 'slate',
                'display_order' => 6,
            ],
        ];

        foreach ($levels as $level) {
            TeamLevel::query()->updateOrCreate(
                ['slug' => $level['slug']],
                [...$level, 'is_active' => true],
            );
        }
    }
}
