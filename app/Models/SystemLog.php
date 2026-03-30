<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SystemLog extends Model
{
    protected $fillable = ['type', 'message', 'user_id', 'metadata'];

    protected function casts(): array
    {
        return [
            'metadata' => 'array',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public static function log(string $type, string $message, ?int $userId = null, array $metadata = []): static
    {
        return static::create([
            'type' => $type,
            'message' => $message,
            'user_id' => $userId,
            'metadata' => !empty($metadata) ? $metadata : null,
        ]);
    }
}
