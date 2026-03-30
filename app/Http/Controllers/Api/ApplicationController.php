<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ApplicationController extends Controller
{
    public function index(): JsonResponse
    {
        $user = Auth::user();

        if ($user->role === 'seeker') {
            $applications = Application::with('opportunity.company')
                ->where('user_id', $user->id)
                ->orderByDesc('created_at')
                ->get();
        } else {
            $companyId = $user->company_id;
            $applications = Application::with(['user', 'opportunity'])
                ->whereHas('opportunity', fn ($q) => $q->where('company_id', $companyId))
                ->orderByDesc('created_at')
                ->get();
        }

        return response()->json($applications);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'opportunity_id' => 'required|exists:opportunities,id',
            'cover_letter' => 'nullable|string|max:2000',
        ]);

        $existing = Application::where('user_id', Auth::id())
            ->where('opportunity_id', $validated['opportunity_id'])
            ->first();

        if ($existing) {
            return response()->json(['message' => 'Вы уже откликнулись на эту вакансию'], 409);
        }

        $application = Application::create([
            'user_id' => Auth::id(),
            'opportunity_id' => $validated['opportunity_id'],
            'cover_letter' => $validated['cover_letter'] ?? null,
            'status' => 'pending',
        ]);

        return response()->json($application, 201);
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,review,invited,rejected,reserve',
        ]);

        $application = Application::findOrFail($id);

        $user = Auth::user();
        if ($user->role === 'employer') {
            $application->load('opportunity');
            if ($application->opportunity->company_id !== $user->company_id) {
                abort(403);
            }
        } elseif ($user->role !== 'curator') {
            abort(403);
        }

        $application->update(['status' => $validated['status']]);

        return response()->json($application);
    }
}
