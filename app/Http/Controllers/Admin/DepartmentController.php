<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\DepartmentRequest;
use App\Models\Department;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class DepartmentController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/departments/index', [
            'departments' => Department::query()
                ->withCount('members')
                ->ordered()
                ->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/departments/create');
    }

    public function store(DepartmentRequest $request): RedirectResponse
    {
        Department::query()->create([
            ...$request->validated(),
            'display_order' => $request->validated('display_order') ?? 0,
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Department created. Responsibilities successfully distributed.',
        ]);

        return to_route('admin.departments.index');
    }

    public function edit(Department $department): Response
    {
        return Inertia::render('admin/departments/edit', [
            'department' => $department,
        ]);
    }

    public function update(DepartmentRequest $request, Department $department): RedirectResponse
    {
        $department->update([
            ...$request->validated(),
            'display_order' => $request->validated('display_order') ?? 0,
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Department updated. The blame flow chart is current.',
        ]);

        return to_route('admin.departments.index');
    }

    public function destroy(Department $department): RedirectResponse
    {
        if ($department->members()->withTrashed()->exists()) {
            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Reassign this department’s members before deleting it.',
            ]);

            return to_route('admin.departments.index');
        }

        $department->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Department deleted. Its meetings have been cancelled.',
        ]);

        return to_route('admin.departments.index');
    }
}
