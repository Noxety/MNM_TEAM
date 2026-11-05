<?php

use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\DepartmentController;
use App\Http\Controllers\Admin\SiteContentController;
use App\Http\Controllers\Admin\TeamLevelController;
use App\Http\Controllers\Admin\TeamMemberController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\TeamController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/team', [TeamController::class, 'index'])->name('team.index');
Route::get('/team/{teamMember:slug}', [TeamController::class, 'show'])->name('team.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::middleware(['auth', 'verified', 'can:manage-team'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/', AdminDashboardController::class)->name('dashboard');

        Route::resource('team-members', TeamMemberController::class)->except(['show']);
        Route::resource('team-levels', TeamLevelController::class)->except(['show']);
        Route::resource('departments', DepartmentController::class)->except(['show']);

        Route::get('content', [SiteContentController::class, 'edit'])->name('content.edit');
        Route::put('content', [SiteContentController::class, 'update'])->name('content.update');
    });

require __DIR__.'/settings.php';
