<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('opportunities', function (Blueprint $table) {
            $table->id();
            $table->enum('type', ['vacancy', 'internship', 'event'])->default('vacancy');
            $table->string('event_type')->nullable();
            $table->enum('status', ['active', 'draft', 'closed', 'pending'])->default('pending');
            $table->string('title');
            $table->foreignId('company_id')->constrained()->cascadeOnDelete();
            $table->text('description');
            $table->text('full_description')->nullable();
            $table->json('tags')->nullable();
            $table->enum('grade', ['intern', 'junior', 'middle', 'senior'])->nullable();
            $table->enum('format', ['office', 'remote', 'hybrid'])->nullable();
            $table->string('city')->nullable();
            $table->string('city_label')->nullable();
            $table->integer('salary_min')->nullable();
            $table->integer('salary_max')->nullable();
            $table->string('salary_currency', 10)->default('₽');
            $table->string('prize')->nullable();
            $table->date('deadline')->nullable();
            $table->date('event_date')->nullable();
            $table->date('event_date_end')->nullable();
            $table->decimal('lat', 10, 7)->nullable();
            $table->decimal('lng', 10, 7)->nullable();
            $table->string('address')->nullable();
            $table->boolean('is_verified')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->enum('application_type', ['platform', 'external', 'email'])->default('platform');
            $table->string('application_url')->nullable();
            $table->string('contact_email')->nullable();
            $table->json('required_skills')->nullable();
            $table->json('preferred_skills')->nullable();
            $table->string('experience')->nullable();
            $table->string('education')->nullable();
            $table->boolean('relocation')->default(false);
            $table->boolean('test_task')->default(false);
            $table->text('test_task_desc')->nullable();
            $table->string('team_size')->nullable();
            $table->unsignedInteger('views_count')->default(0);
            $table->date('published_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('opportunities');
    }
};
