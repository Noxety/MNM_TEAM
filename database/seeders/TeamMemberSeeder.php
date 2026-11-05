<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\TeamLevel;
use App\Models\TeamMember;
use Illuminate\Database\Seeder;

class TeamMemberSeeder extends Seeder
{
    public function run(): void
    {
        $members = [
            [
                'name' => 'Sai Lin Htun',
                'slug' => 'sai-lin-htun',
                'job_title' => 'Boss',
                'level' => 'management',
                'department' => 'management',
                'tagline' => 'I sign the blame, therefore it is official.',
                'bio' => 'Sai Lin Htun runs the show, approves the roadmap, and somehow still finds time to say “let us take this offline.” The final word on scope, schedule, and who gets the calendar invite.',
                'favorite_excuse' => 'I approved that in a previous role.',
                'superpower' => 'Can turn a status update into a 40-minute meeting with three action items.',
                'status' => 'Approving the next impossible deadline.',
                'skills' => ['Leadership', 'Roadmaps', 'Strategic “we”', 'Coffee diplomacy'],
                'social' => ['linkedin' => 'https://www.linkedin.com', 'github' => 'https://github.com'],
                'featured' => true,
            ],
            [
                'name' => 'Thiri Myat Noe',
                'slug' => 'thiri-myat-noe',
                'job_title' => 'Project Manager',
                'level' => 'management',
                'department' => 'management',
                'tagline' => 'The timeline is a suggestion. The spreadsheet is law.',
                'bio' => 'Thiri Myat Noe keeps the plan, the people, and the panic aligned. She tracks dependencies, chases updates, and makes sure “almost done” actually means almost done.',
                'favorite_excuse' => 'The dependency slipped.',
                'superpower' => 'Can find the one blocker nobody mentioned in standup.',
                'status' => 'Updating the plan nobody reads.',
                'skills' => ['Project management', 'Planning', 'Stakeholder updates', 'Risk tracking'],
                'social' => ['linkedin' => 'https://www.linkedin.com'],
                'featured' => true,
            ],
            [
                'name' => 'Soe Wanna',
                'slug' => 'soe-wanna',
                'job_title' => 'Senior Backend System Lead',
                'level' => 'senior',
                'department' => 'backend',
                'tagline' => 'The architecture diagram was accurate at the time.',
                'bio' => 'Soe Wanna designs the systems that keep everything running and the incident reports that explain why they briefly did not. He owns the service boundaries, the queue depth, and the phrase “well, it depends.”',
                'favorite_excuse' => 'The cache is lying again.',
                'superpower' => 'Can explain a race condition using only pasta metaphors.',
                'status' => 'Reviewing the review of the review.',
                'skills' => ['Laravel', 'PostgreSQL', 'Distributed systems', 'Calm on call'],
                'social' => ['github' => 'https://github.com', 'linkedin' => 'https://www.linkedin.com'],
                'featured' => true,
            ],
            [
                'name' => 'Arca Min',
                'slug' => 'arca-min',
                'job_title' => 'Full Stack Developer',
                'level' => 'mid-level',
                'department' => 'frontend',
                'tagline' => 'It passed locally. What else do you need?',
                'bio' => 'Arca Min spans the stack, the design system, and the narrow gap between “quick fix” and “full rewrite.” Fast, meticulous, and responsible for at least 60% of the team’s sentry breadcrumbs.',
                'favorite_excuse' => 'The staging environment is different.',
                'superpower' => 'Can turn one small change into fourteen pull requests.',
                'status' => 'Blaming the API.',
                'skills' => ['React', 'TypeScript', 'Laravel', 'CSS archaeology'],
                'social' => ['github' => 'https://github.com', 'website' => 'https://example.com'],
                'featured' => true,
            ],
            [
                'name' => 'Ye Htet Aung',
                'slug' => 'ye-htet-aung',
                'job_title' => 'Web Developer',
                'level' => 'junior',
                'department' => 'frontend',
                'tagline' => 'Currently learning from the best mistakes.',
                'bio' => 'Ye Htet Aung builds the interfaces, fixes the CSS, and asks the questions everyone else was too senior to ask. Rapidly becoming the person who understands the legacy email service.',
                'favorite_excuse' => 'The tutorial did it this way.',
                'superpower' => 'Asks the question everyone was too senior to ask.',
                'status' => 'Coffee compiling.',
                'skills' => ['HTML', 'CSS', 'JavaScript', 'Laravel'],
                'social' => ['github' => 'https://github.com'],
                'featured' => false,
            ],
            [
                'name' => 'Phyu Mar Win',
                'slug' => 'phyu-mar-win',
                'job_title' => 'Web Developer',
                'level' => 'junior',
                'department' => 'frontend',
                'tagline' => 'Pixel perfect, mostly.',
                'bio' => 'Phyu Mar Win turns designs into working pages and quietly fixes the one-pixel misalignments nobody else notices. Careful, curious, and already improving three processes.',
                'favorite_excuse' => 'It looks fine on my screen.',
                'superpower' => 'Can spot a CSS issue from three browser refreshes away.',
                'status' => 'Waiting for final copy (since Tuesday).',
                'skills' => ['HTML', 'CSS', 'React', 'Design systems'],
                'social' => ['github' => 'https://github.com'],
                'featured' => false,
            ],
        ];

        foreach ($members as $index => $member) {
            $level = TeamLevel::query()->where('slug', $member['level'])->firstOrFail();
            $department = Department::query()->where('slug', $member['department'])->firstOrFail();

            TeamMember::query()->updateOrCreate(
                ['slug' => $member['slug']],
                [
                    'team_level_id' => $level->id,
                    'department_id' => $department->id,
                    'name' => $member['name'],
                    'job_title' => $member['job_title'],
                    'profile_photo_path' => '/portraits/'.$member['slug'].'.svg',
                    'tagline' => $member['tagline'],
                    'bio' => $member['bio'],
                    'favorite_excuse' => $member['favorite_excuse'],
                    'superpower' => $member['superpower'],
                    'current_status' => $member['status'],
                    'skills' => $member['skills'],
                    'social_links' => $member['social'],
                    'is_featured' => $member['featured'],
                    'is_active' => true,
                    'display_order' => $index + 1,
                ],
            );
        }
    }
}
