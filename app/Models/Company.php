<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Company extends Model
{
    protected $fillable = [
        'name', 'inn', 'domain', 'website', 'social_links', 'logo', 'logo_letter',
        'photos', 'video_url', 'city', 'contact_email', 'description',
        'status', 'docs_submitted', 'verification_docs_path',
    ];

    protected function casts(): array
    {
        return [
            'social_links' => 'array',
            'photos' => 'array',
            'docs_submitted' => 'boolean',
        ];
    }

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }

    public function opportunities(): HasMany
    {
        return $this->hasMany(Opportunity::class);
    }
}
