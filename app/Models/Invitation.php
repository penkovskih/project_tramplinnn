<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Invitation extends Model
{
    protected $fillable = ['employer_id', 'seeker_id', 'opportunity_id', 'message', 'status'];

    public function employer(): BelongsTo { return $this->belongsTo(User::class, 'employer_id'); }
    public function seeker(): BelongsTo { return $this->belongsTo(User::class, 'seeker_id'); }
    public function opportunity(): BelongsTo { return $this->belongsTo(Opportunity::class); }
}
