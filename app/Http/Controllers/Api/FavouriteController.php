<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class FavouriteController extends Controller
{
    public function index(): JsonResponse
    {
        $ids = Auth::user()->favourites()->pluck('opportunities.id');
        return response()->json($ids);
    }

    public function toggle(int $opportunityId): JsonResponse
    {
        $user = Auth::user();
        $exists = $user->favourites()->where('opportunity_id', $opportunityId)->exists();

        if ($exists) {
            $user->favourites()->detach($opportunityId);
            return response()->json(['favourited' => false]);
        }

        $user->favourites()->attach($opportunityId);
        return response()->json(['favourited' => true]);
    }
}
