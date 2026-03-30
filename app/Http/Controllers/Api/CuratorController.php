<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\Opportunity;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CuratorController extends Controller
{
    public function pendingOpportunities(): JsonResponse
    {
        $items = Opportunity::with('company')
            ->where('status', 'pending')
            ->orderByDesc('created_at')
            ->get();

        return response()->json($items);
    }

    public function moderateOpportunity(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:active,rejected',
        ]);

        $opp = Opportunity::findOrFail($id);
        $opp->update([
            'status' => $validated['status'],
            'is_verified' => $validated['status'] === 'active',
            'published_at' => $validated['status'] === 'active' ? now() : null,
        ]);

        return response()->json($opp);
    }

    public function companies(): JsonResponse
    {
        return response()->json(Company::orderByDesc('created_at')->get());
    }

    public function verifyCompany(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:verified,rejected',
        ]);

        $company = Company::findOrFail($id);
        $company->update(['status' => $validated['status']]);

        return response()->json($company);
    }

    public function users(): JsonResponse
    {
        return response()->json(User::select('id', 'name', 'surname', 'email', 'role', 'created_at')->get());
    }
}
