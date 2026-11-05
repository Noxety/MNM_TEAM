<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\TeamLevelRequest;
use App\Models\TeamLevel;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class TeamLevelController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/team-levels/index', [
            'levels' => TeamLevel::query()
                ->withCount('members')
                ->ordered()
                ->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/team-levels/create');
    }

    public function store(TeamLevelRequest $request): RedirectResponse
    {
        TeamLevel::query()->create([
            ...$request->validated(),
            'display_order' => $request->validated('display_order') ?? 0,
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Level created. The org chart grows more sophisticated.',
        ]);

        return to_route('admin.team-levels.index');
    }

    public function edit(TeamLevel $teamLevel): Response
    {
        return Inertia::render('admin/team-levels/edit', [
            'level' => $teamLevel,
        ]);
    }

    public function update(TeamLevelRequest $request, TeamLevel $teamLevel): RedirectResponse
    {
        $teamLevel->update([
            ...$request->validated(),
            'display_order' => $request->validated('display_order') ?? 0,
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Level updated. Seniority has been recalculated.',
        ]);

        return to_route('admin.team-levels.index');
    }

    public function destroy(TeamLevel $teamLevel): RedirectResponse
    {
        if ($teamLevel->members()->withTrashed()->exists()) {
            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Reassign this level’s members before deleting it.',
            ]);

            return to_route('admin.team-levels.index');
        }

        $teamLevel->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Level deleted. Nobody has claimed responsibility.',
        ]);

        return to_route('admin.team-levels.index');
    }
}
