<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Resources\TeamMemberResource;
use App\Models\TeamMember;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $featured = TeamMember::query()
            ->visible()
            ->featured()
            ->with(['level:id,name,slug,badge_style,display_order', 'department:id,name,slug'])
            ->ordered()
            ->limit(4)
            ->get();

        if ($featured->isEmpty()) {
            $featured = TeamMember::query()
                ->visible()
                ->with(['level:id,name,slug,badge_style,display_order', 'department:id,name,slug'])
                ->ordered()
                ->limit(4)
                ->get();
        }

        return Inertia::render('home', [
            'featuredMembers' => TeamMemberResource::collection($featured)->resolve(),
        ]);
    }
}
