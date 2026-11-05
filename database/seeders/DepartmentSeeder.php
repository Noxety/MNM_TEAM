<?php

namespace Database\Seeders;

use App\Models\Department;
use Illuminate\Database\Seeder;

class DepartmentSeeder extends Seeder
{
    public function run(): void
    {
        $departments = [
            ['name' => 'Management', 'slug' => 'management', 'description' => 'Strategy, prioritisation, and climate-controlled urgency.'],
            ['name' => 'Backend', 'slug' => 'backend', 'description' => 'Where the data lives and the alibis are compiled.'],
            ['name' => 'Frontend', 'slug' => 'frontend', 'description' => 'Turning designs into edge cases since the last redesign.'],
            ['name' => 'Mobile', 'slug' => 'mobile', 'description' => 'Shipping to small screens and reviewing on large phones.'],
            ['name' => 'UI/UX Design', 'slug' => 'ui-ux-design', 'description' => 'Making the incident dashboard look intentional.'],
            ['name' => 'QA / Testing', 'slug' => 'qa-testing', 'description' => 'Professionally skeptical. Occasionally apologetic.'],
            ['name' => 'DevOps', 'slug' => 'devops', 'description' => 'Keeps production alive and the rollback script warm.'],
            ['name' => 'Product / Operations', 'slug' => 'product-operations', 'description' => 'Coordinates humans, calendars, and plausible deadlines.'],
        ];

        foreach ($departments as $index => $department) {
            Department::query()->updateOrCreate(
                ['slug' => $department['slug']],
                [
                    ...$department,
                    'display_order' => $index + 1,
                    'is_active' => true,
                ],
            );
        }
    }
}
