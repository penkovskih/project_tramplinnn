<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Connection;
use App\Models\Invitation;
use App\Models\Opportunity;
use App\Models\Recommendation;
use App\Models\SystemLog;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SeekerController extends Controller
{
    public function overview()
    {
        $user = auth()->user();

        $applicationsCount = Application::where('user_id', $user->id)->count();
        $invitationsCount = Invitation::where('seeker_id', $user->id)->count();
        $favouritesCount = $user->favourites()->count();
        $connectionsCount = Connection::where('status', 'accepted')
            ->where(fn ($q) => $q->where('sender_id', $user->id)->orWhere('receiver_id', $user->id))
            ->count();

        $invitations = Invitation::with(['employer', 'opportunity.company'])
            ->where('seeker_id', $user->id)
            ->orderByDesc('created_at')
            ->get();

        $recommendations = Recommendation::with(['recommender', 'opportunity.company'])
            ->where('recommended_user_id', $user->id)
            ->orderByDesc('created_at')
            ->limit(5)
            ->get();

        $logs = SystemLog::orderByDesc('created_at')->limit(20)->get();

        // ── Smart recommendations ───────────────────────────────────────────
        $userSkills = $user->skills ?? [];
        $smartOpps  = collect();
        if (!empty($userSkills)) {
            $smartOpps = Opportunity::with('company')
                ->where('status', 'active')
                ->whereNotIn('id', Application::where('user_id', $user->id)->pluck('opportunity_id'))
                ->get()
                ->map(function ($opp) use ($userSkills) {
                    $reqSkills = array_map('mb_strtolower', (array) ($opp->required_skills ?? []));
                    $tags      = array_map('mb_strtolower', (array) ($opp->tags ?? []));
                    $all       = array_unique(array_merge($reqSkills, $tags));
                    if (empty($all)) return null;
                    $matched = count(array_intersect(array_map('mb_strtolower', $userSkills), $all));
                    return $matched > 0 ? ['opp' => $opp, 'score' => round($matched / count($all) * 100)] : null;
                })
                ->filter()
                ->sortByDesc('score')
                ->values()
                ->take(4);
        }

        // ── Upcoming events (calendar) ──────────────────────────────────────
        $upcomingEvents = Opportunity::with('company')
            ->where('status', 'active')
            ->where('type', 'event')
            ->where(fn ($q) => $q->whereNotNull('event_date')->where('event_date', '>=', now()))
            ->orderBy('event_date')
            ->limit(5)
            ->get();

        return view('seeker.overview', compact(
            'user', 'applicationsCount', 'invitationsCount', 'favouritesCount',
            'connectionsCount', 'invitations', 'recommendations', 'logs',
            'smartOpps', 'upcomingEvents'
        ));
    }

    public function profile()
    {
        $user = auth()->user();
        return view('seeker.profile', compact('user'));
    }

    public function updateProfile(Request $request)
    {
        $user = auth()->user();
        $validated = $request->validate([
            'name'            => 'nullable|string|max:100',
            'surname'         => 'nullable|string|max:100',
            'university'      => 'nullable|string|max:200',
            'graduation_year' => 'nullable|integer|min:2020|max:2035',
            'bio'             => 'nullable|string|max:3000',
            'github_url'      => 'nullable|url|max:255',
            'skills'          => 'nullable|string|max:1000',
            'portfolio_links' => 'nullable|string|max:2000',
        ]);

        if (isset($validated['skills'])) {
            $validated['skills'] = array_values(array_filter(array_map('trim', explode(',', $validated['skills']))));
        }

        if (isset($validated['portfolio_links'])) {
            $links = array_values(array_filter(array_map('trim', explode("\n", $validated['portfolio_links']))));
            $validated['portfolio_links'] = !empty($links) ? $links : null;
        }

        $user->update(array_filter($validated, fn ($v) => $v !== null));

        return back()->with('success', 'Профиль обновлён');
    }

    public function applications()
    {
        $user = auth()->user();
        $applications = Application::with(['opportunity.company'])
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->get();

        return view('seeker.applications', compact('user', 'applications'));
    }

    public function withdrawApplication(int $id)
    {
        $app = Application::where('user_id', auth()->id())->findOrFail($id);
        $app->delete();

        return back()->with('success', 'Отклик отозван');
    }

    public function favourites()
    {
        $user = auth()->user();
        $favourites = $user->favourites()->with('company')->get();

        return view('seeker.favourites', compact('user', 'favourites'));
    }

    public function networking()
    {
        $user = auth()->user();

        $acceptedIds = Connection::where('status', 'accepted')
            ->where(fn ($q) => $q->where('sender_id', $user->id)->orWhere('receiver_id', $user->id))
            ->get()
            ->map(fn ($c) => $c->sender_id === $user->id ? $c->receiver_id : $c->sender_id);

        $contacts = User::whereIn('id', $acceptedIds)->get();

        $incoming = Connection::with('sender')
            ->where('receiver_id', $user->id)
            ->where('status', 'pending')
            ->get();

        $outgoing = Connection::with('receiver')
            ->where('sender_id', $user->id)
            ->where('status', 'pending')
            ->get();

        $recommendations = Recommendation::with(['recommender', 'opportunity.company'])
            ->where('recommended_user_id', $user->id)
            ->orderByDesc('created_at')
            ->get();

        return view('seeker.networking', compact('user', 'contacts', 'incoming', 'outgoing', 'recommendations'));
    }

    public function privacy()
    {
        $user = auth()->user();
        return view('seeker.privacy', compact('user'));
    }

    public function togglePrivacy(Request $request)
    {
        $user = auth()->user();
        $user->update(['privacy_mode' => !$user->privacy_mode]);

        if ($request->expectsJson()) {
            return response()->json(['privacy_mode' => $user->privacy_mode]);
        }

        return back()->with('success', $user->privacy_mode ? 'Профиль скрыт' : 'Профиль виден');
    }

    public function updateTheme(Request $request)
    {
        $request->validate(['theme' => 'required|in:dark,light']);
        auth()->user()->update(['theme' => $request->theme]);
        return response()->json(['theme' => $request->theme]);
    }

    public function uploadResume(Request $request)
    {
        $request->validate([
            'resume' => 'required|file|mimes:pdf,doc,docx|max:5120',
        ]);

        $user = auth()->user();

        if ($user->resume_path) {
            Storage::disk('public')->delete($user->resume_path);
        }

        $path = $request->file('resume')->store('resumes', 'public');
        $user->update(['resume_path' => $path]);

        return back()->with('success', 'Резюме загружено: ' . $request->file('resume')->getClientOriginalName());
    }

    public function deleteResume()
    {
        $user = auth()->user();
        if ($user->resume_path) {
            Storage::disk('public')->delete($user->resume_path);
            $user->update(['resume_path' => null]);
        }

        return back()->with('success', 'Резюме удалено');
    }
}
