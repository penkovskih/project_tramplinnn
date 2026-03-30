<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name', 'surname', 'email', 'password', 'role',
        'university', 'graduation_year', 'github_url', 'portfolio_links',
        'skills', 'bio', 'avatar', 'company_id', 'resume_path',
        'is_banned', 'privacy_mode', 'theme',
    ];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'skills' => 'array',
            'portfolio_links' => 'array',
            'is_banned' => 'boolean',
            'privacy_mode' => 'boolean',
            'theme' => 'string',
        ];
    }

    public function isStudent(): bool { return $this->role === 'seeker'; }
    public function isEmployer(): bool { return $this->role === 'employer'; }
    public function isCurator(): bool { return $this->role === 'curator'; }
    public function isHeadCurator(): bool { return $this->role === 'curator' && $this->email === 'curator@tramplin.ru'; }

    public function initials(): string
    {
        return mb_substr($this->name, 0, 1) . mb_substr($this->surname ?? '', 0, 1);
    }

    public function getRatingAttribute(): int
    {
        $score = 0;
        if ($this->name) $score += 1;
        if ($this->surname) $score += 1;
        if ($this->university) $score += 1;
        if ($this->bio) $score += 1;
        if ($this->github_url) $score += 1;
        if ($this->resume_path) $score += 1;
        if (!empty($this->skills)) $score += min(count($this->skills), 2);
        $score += min($this->applications()->count(), 2);
        return min($score, 10);
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function applications(): HasMany
    {
        return $this->hasMany(Application::class);
    }

    public function favourites(): BelongsToMany
    {
        return $this->belongsToMany(Opportunity::class, 'favourites')->withTimestamps();
    }

    public function invitationsReceived(): HasMany
    {
        return $this->hasMany(Invitation::class, 'seeker_id');
    }

    public function invitationsSent(): HasMany
    {
        return $this->hasMany(Invitation::class, 'employer_id');
    }

    /* ── Networking ── */
    public function sentConnections(): HasMany
    {
        return $this->hasMany(Connection::class, 'sender_id');
    }

    public function receivedConnections(): HasMany
    {
        return $this->hasMany(Connection::class, 'receiver_id');
    }

    public function connections()
    {
        return Connection::where(function ($q) {
            $q->where('sender_id', $this->id)->orWhere('receiver_id', $this->id);
        })->where('status', 'accepted');
    }

    public function isConnectedWith(int $userId): bool
    {
        return Connection::where('status', 'accepted')
            ->where(fn ($q) => $q->where('sender_id', $this->id)->where('receiver_id', $userId))
            ->orWhere(fn ($q) => $q->where('sender_id', $userId)->where('receiver_id', $this->id)->where('status', 'accepted'))
            ->exists();
    }

    public function recommendations(): HasMany
    {
        return $this->hasMany(Recommendation::class, 'recommended_user_id');
    }

    public function recommendationsMade(): HasMany
    {
        return $this->hasMany(Recommendation::class, 'recommender_id');
    }

    public function skillMatchPercent(array $required): int
    {
        if (empty($required) || empty($this->skills)) return 0;
        $userSkills = array_map('mb_strtolower', $this->skills);
        $reqSkills = array_map('mb_strtolower', $required);
        $matched = count(array_intersect($userSkills, $reqSkills));
        return (int) round(($matched / count($reqSkills)) * 100);
    }
}
