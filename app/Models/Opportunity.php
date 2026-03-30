<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Opportunity extends Model
{
    protected $fillable = [
        'type', 'event_type', 'status', 'title', 'company_id', 'description',
        'full_description', 'tags', 'grade', 'format', 'city', 'city_label',
        'salary_min', 'salary_max', 'salary_currency', 'prize', 'deadline',
        'event_date', 'event_date_end', 'lat', 'lng', 'address',
        'is_verified', 'is_featured', 'application_type', 'application_url',
        'contact_email', 'required_skills', 'preferred_skills', 'experience',
        'education', 'relocation', 'test_task', 'test_task_desc', 'team_size',
        'views_count', 'published_at',
    ];

    protected function casts(): array
    {
        return [
            'tags' => 'array',
            'required_skills' => 'array',
            'preferred_skills' => 'array',
            'is_verified' => 'boolean',
            'is_featured' => 'boolean',
            'relocation' => 'boolean',
            'test_task' => 'boolean',
            'deadline' => 'date',
            'event_date' => 'date',
            'event_date_end' => 'date',
            'published_at' => 'date',
        ];
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function applications(): HasMany
    {
        return $this->hasMany(Application::class);
    }
}
