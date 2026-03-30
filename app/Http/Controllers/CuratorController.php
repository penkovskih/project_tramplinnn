<?php

namespace App\Http\Controllers;

use App\Models\Company;
use App\Models\Notification;
use App\Models\Opportunity;
use App\Models\SystemLog;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class CuratorController extends Controller
{
    public function dashboard()
    {
        $pendingOpportunities = Opportunity::with('company')
            ->orderByRaw("CASE WHEN status = 'pending' THEN 0 ELSE 1 END")
            ->orderByDesc('created_at')
            ->get();
        $companies = Company::orderByDesc('created_at')->get();
        $users = User::orderByDesc('created_at')->get();
        $tags = Tag::orderBy('category')->orderBy('name')->get()->groupBy('category');
        $recentLogs = SystemLog::with('user')->orderByDesc('created_at')->limit(20)->get();

        return view('curator.dashboard', compact('pendingOpportunities', 'companies', 'users', 'tags', 'recentLogs'));
    }

    public function approveOpportunity(int $id)
    {
        $opp = Opportunity::findOrFail($id);
        $opp->update([
            'status' => 'active',
            'is_verified' => true,
            'published_at' => now(),
        ]);
        SystemLog::log('MOD', "Вакансия \"{$opp->title}\" (#{$id}) одобрена", auth()->id());

        if ($opp->company) {
            $employer = $opp->company->users()->where('role', 'employer')->first();
            if ($employer) {
                Notification::notify(
                    $employer->id, 'system',
                    'Вакансия одобрена',
                    '«' . $opp->title . '» прошла модерацию и опубликована',
                    ['opportunity_id' => $id]
                );
            }
        }

        if (request()->expectsJson()) {
            return response()->json(['status' => 'active', 'message' => 'Вакансия одобрена']);
        }
        return back()->with('success', 'Вакансия одобрена');
    }

    public function rejectOpportunity(int $id, Request $request)
    {
        $request->validate(['reason' => 'nullable|string|max:1000']);
        $opp = Opportunity::findOrFail($id);
        $opp->update(['status' => 'rejected']);
        SystemLog::log('MOD', "Вакансия \"{$opp->title}\" (#{$id}) отклонена", auth()->id());

        if ($opp->company) {
            $employer = $opp->company->users()->where('role', 'employer')->first();
            if ($employer) {
                Notification::notify(
                    $employer->id, 'system',
                    'Вакансия отклонена модератором',
                    '«' . $opp->title . '» не прошла модерацию' . ($request->reason ? ': ' . $request->reason : ''),
                    ['opportunity_id' => $id]
                );
            }
        }

        if (request()->expectsJson()) {
            return response()->json(['status' => 'rejected', 'message' => 'Вакансия отклонена']);
        }
        return back()->with('success', 'Вакансия отклонена');
    }

    public function destroyOpportunity(int $id)
    {
        $opp = Opportunity::findOrFail($id);
        $title = $opp->title;
        $opp->delete();
        SystemLog::log('MOD', "Вакансия \"{$title}\" (#{$id}) удалена куратором", auth()->id());
        if (request()->expectsJson()) {
            return response()->json(['message' => 'Вакансия удалена']);
        }
        return back()->with('success', 'Вакансия удалена');
    }

    public function verifyCompany(int $id)
    {
        $company = Company::findOrFail($id);
        $company->update(['status' => 'verified']);
        SystemLog::log('MOD', "Компания \"{$company->name}\" (#{$id}) верифицирована", auth()->id());

        $companyEmployer = $company->users()->where('role', 'employer')->first();
        if ($companyEmployer) {
            Notification::notify(
                $companyEmployer->id, 'system',
                'Компания верифицирована',
                '«' . $company->name . '» получила статус верифицированной компании'
            );
        }

        if (request()->expectsJson()) {
            return response()->json(['status' => 'verified', 'message' => 'Компания верифицирована']);
        }
        return back()->with('success', 'Компания верифицирована');
    }

    public function rejectCompany(int $id)
    {
        $company = Company::findOrFail($id);
        $company->update(['status' => 'rejected']);
        SystemLog::log('MOD', "Компания \"{$company->name}\" (#{$id}) отклонена", auth()->id());

        $companyEmployer2 = $company->users()->where('role', 'employer')->first();
        if ($companyEmployer2) {
            Notification::notify(
                $companyEmployer2->id, 'system',
                'Компания не прошла верификацию',
                '«' . $company->name . '» — заявка на верификацию отклонена модератором'
            );
        }

        if (request()->expectsJson()) {
            return response()->json(['status' => 'rejected', 'message' => 'Компания отклонена']);
        }
        return back()->with('success', 'Компания отклонена');
    }

    public function toggleBanUser(int $id)
    {
        $target = User::findOrFail($id);
        $target->update(['is_banned' => !$target->is_banned]);
        $action = $target->is_banned ? 'заблокирован' : 'разблокирован';
        SystemLog::log('MOD', "Пользователь {$target->name} (#{$id}) {$action}", auth()->id());
        if (request()->expectsJson()) {
            return response()->json(['is_banned' => $target->is_banned, 'message' => "Пользователь {$action}"]);
        }
        return back()->with('success', $target->is_banned ? 'Пользователь заблокирован' : 'Пользователь разблокирован');
    }

    public function storeStaff(Request $request)
    {
        abort_unless(auth()->user()->isHeadCurator(), 403);

        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|string|lowercase|email|max:255|unique:users,email',
            'password' => 'required|string|min:8|max:255',
        ]);

        $curator = User::create([
            'name'     => $validated['name'],
            'email'    => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role'     => 'curator',
        ]);

        SystemLog::log('MOD', "Создан новый куратор: {$curator->name} ({$curator->email})", auth()->id());

        return back()->with('success', 'Куратор создан');
    }

    public function storeTag(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:60|unique:tags,name',
            'category' => 'required|string|max:40',
        ]);

        $tag = Tag::create([
            'name' => trim($validated['name']),
            'category' => Str::lower(trim($validated['category'])),
        ]);

        SystemLog::log('MOD', "Добавлен тег: {$tag->name} [{$tag->category}]", auth()->id());

        return back()->with('success', 'Тег добавлен');
    }

    public function destroyTag(int $id)
    {
        $tag = Tag::findOrFail($id);
        $tagName = $tag->name;

        Opportunity::whereJsonContains('tags', $tagName)->get()->each(function ($opportunity) use ($tagName) {
            $opportunity->update([
                'tags' => array_values(array_filter(
                    (array) $opportunity->tags,
                    fn ($value) => mb_strtolower((string) $value) !== mb_strtolower($tagName)
                )),
            ]);
        });

        User::whereNotNull('skills')->get()->each(function ($user) use ($tagName) {
            $skills = (array) $user->skills;
            $filteredSkills = array_values(array_filter(
                $skills,
                fn ($value) => mb_strtolower((string) $value) !== mb_strtolower($tagName)
            ));

            if ($filteredSkills !== $skills) {
                $user->update(['skills' => $filteredSkills]);
            }
        });

        $tag->delete();

        SystemLog::log('MOD', "Удален тег: {$tagName}", auth()->id());

        return back()->with('success', 'Тег удален');
    }

    public function logs()
    {
        $logs = SystemLog::with('user')->orderByDesc('created_at')->paginate(50);
        return view('curator.logs', compact('logs'));
    }
}
