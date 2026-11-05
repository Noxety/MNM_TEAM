<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SiteContentRequest;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SiteContentController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('admin/content/edit', [
            'content' => SiteSetting::content(),
        ]);
    }

    public function update(SiteContentRequest $request): RedirectResponse
    {
        SiteSetting::putContent($request->validated());

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Website copy updated. New excuses are live.',
        ]);

        return to_route('admin.content.edit');
    }
}
