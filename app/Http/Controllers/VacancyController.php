<?php

namespace App\Http\Controllers;

use App\Models\Connection;
use App\Models\Opportunity;
use Illuminate\Http\Request;

class VacancyController extends Controller
{
    public function show(int $id)
    {
        $opportunity = Opportunity::with('company')->findOrFail($id);
        $opportunity->increment('views_count');

        $related = Opportunity::with('company')
            ->where('status', 'active')
            ->where('id', '!=', $id)
            ->where('type', $opportunity->type)
            ->limit(3)
            ->get();

        $hasApplied = false;
        $isFavourited = false;
        $connections = collect();
        if (auth()->check()) {
            $hasApplied = $opportunity->applications()->where('user_id', auth()->id())->exists();
            $isFavourited = auth()->user()->favourites()->where('opportunity_id', $id)->exists();

            if (auth()->user()->role === 'seeker') {
                $userId = auth()->id();
                $connections = Connection::with(['sender', 'receiver'])
                    ->where('status', 'accepted')
                    ->where(fn ($q) => $q->where('sender_id', $userId)->orWhere('receiver_id', $userId))
                    ->get()
                    ->map(fn ($c) => $c->sender_id === $userId ? $c->receiver : $c->sender);
            }
        }

        return view('vacancy.show', compact('opportunity', 'related', 'hasApplied', 'isFavourited', 'connections'));
    }
}
