<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Opportunity;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OpportunityController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Opportunity::with('company')
            ->where('status', 'active');

        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhereHas('company', fn ($c) => $c->where('name', 'like', "%{$search}%"))
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($type = $request->input('type')) {
            $query->where('type', $type);
        }

        if ($grade = $request->input('grade')) {
            $query->where('grade', $grade);
        }

        if ($format = $request->input('format')) {
            $query->where('format', $format);
        }

        if ($city = $request->input('city')) {
            $query->where('city', $city);
        }

        if ($salaryMin = $request->input('salary_min')) {
            $query->where('salary_max', '>=', (int) $salaryMin);
        }

        if ($salaryMax = $request->input('salary_max')) {
            $query->where('salary_min', '<=', (int) $salaryMax);
        }

        if ($tags = $request->input('tags')) {
            $tagList = is_array($tags) ? $tags : explode(',', $tags);
            foreach ($tagList as $tag) {
                $query->whereJsonContains('tags', trim($tag));
            }
        }

        $opportunities = $query->orderByDesc('is_featured')
            ->orderByDesc('published_at')
            ->get();

        return response()->json($opportunities);
    }

    public function show(int $id): JsonResponse
    {
        $opportunity = Opportunity::with('company')->findOrFail($id);
        $opportunity->increment('views_count');

        return response()->json($opportunity);
    }
}
