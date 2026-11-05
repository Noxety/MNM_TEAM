<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('team_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('team_level_id')->constrained()->restrictOnDelete();
            $table->foreignId('department_id')->nullable()->constrained()->restrictOnDelete();
            $table->string('name', 150);
            $table->string('slug', 150)->unique();
            $table->string('job_title', 150);
            $table->string('profile_photo_path')->nullable();
            $table->string('tagline')->nullable();
            $table->text('bio')->nullable();
            $table->string('favorite_excuse')->nullable();
            $table->string('superpower')->nullable();
            $table->string('current_status')->nullable();
            $table->json('skills')->nullable();
            $table->json('social_links')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('display_order')->default(0);
            $table->timestamps();
            $table->softDeletes();

            $table->index(['is_active', 'display_order']);
            $table->index(['is_featured', 'is_active']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('team_members');
    }
};
