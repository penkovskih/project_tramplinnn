<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            $table->json('social_links')->nullable()->after('website');
            $table->json('photos')->nullable()->after('logo');
            $table->string('video_url')->nullable()->after('photos');
            $table->string('verification_docs_path')->nullable()->after('docs_submitted');
        });
    }

    public function down(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            $table->dropColumn(['social_links', 'photos', 'video_url', 'verification_docs_path']);
        });
    }
};
