<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->unsignedSmallInteger('graduation_year')->nullable()->after('university');
            $table->json('portfolio_links')->nullable()->after('github_url');
            $table->boolean('privacy_mode')->default(false)->after('is_banned');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['graduation_year', 'portfolio_links', 'privacy_mode']);
        });
    }
};
