<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            if (! Schema::hasColumn('companies', 'verification_docs_path')) {
                $table->string('verification_docs_path')->nullable()->after('docs_submitted');
            }
            if (! Schema::hasColumn('companies', 'social_links')) {
                $table->json('social_links')->nullable()->after('contact_email');
            }
            if (! Schema::hasColumn('companies', 'photos')) {
                $table->json('photos')->nullable()->after('social_links');
            }
            if (! Schema::hasColumn('companies', 'video_url')) {
                $table->string('video_url')->nullable()->after('photos');
            }
            if (! Schema::hasColumn('companies', 'domain')) {
                $table->string('domain')->nullable()->after('inn');
            }
        });

        Schema::table('users', function (Blueprint $table) {
            if (! Schema::hasColumn('users', 'resume_path')) {
                $table->string('resume_path')->nullable()->after('avatar');
            }
            if (! Schema::hasColumn('users', 'portfolio_links')) {
                $table->json('portfolio_links')->nullable()->after('resume_path');
            }
            if (! Schema::hasColumn('users', 'graduation_year')) {
                $table->unsignedSmallInteger('graduation_year')->nullable()->after('university');
            }
            if (! Schema::hasColumn('users', 'is_banned')) {
                $table->boolean('is_banned')->default(false)->after('company_id');
            }
            if (! Schema::hasColumn('users', 'privacy_mode')) {
                $table->boolean('privacy_mode')->default(false)->after('is_banned');
            }
        });
    }

    public function down(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            $table->dropColumn(['verification_docs_path', 'social_links', 'photos', 'video_url', 'domain']);
        });
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['resume_path', 'portfolio_links', 'graduation_year', 'is_banned', 'privacy_mode']);
        });
    }
};
