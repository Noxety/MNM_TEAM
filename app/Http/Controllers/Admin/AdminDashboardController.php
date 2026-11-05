<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Department;
use App\Models\TeamLevel;
use App\Models\TeamMember;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $recent = TeamMember::query()
            ->with(['level:id,name,badge_style', 'department:id,name'])
            ->latest('updated_at')
            ->limit(5)
            ->get()
            ->map(fn (TeamMember $member): array => [
                'id' => $member->id,
                'name' => $member->name,
                'job_title' => $member->job_title,
                'profile_photo_url' => $member->profile_photo_url,
                'level' => $member->level->name,
                'is_active' => $member->is_active,
                'updated_at' => $member->updated_at?->diffForHumans(),
            ]);

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'total_members' => TeamMember::query()->count(),
                'active_members' => TeamMember::query()->where('is_active', true)->count(),
                'featured_members' => TeamMember::query()->where('is_featured', true)->count(),
                'departments' => Department::query()->count(),
                'levels' => TeamLevel::query()->count(),
            ],
            'recentMembers' => $recent,
            'admin' => $request->user()?->name,
            'today' => Carbon::now()->format('l, F j'),
        ]);
    }
}
