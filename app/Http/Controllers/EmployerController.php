<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Invitation;
use App\Models\Notification;
use App\Models\Opportunity;
use App\Models\SystemLog;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class EmployerController extends Controller
{
    public function dashboard()
    {
        $user = auth()->user()->load('company');
        $company = $user->company;
        $vacancies = Opportunity::with(['applications.user'])
            ->where('company_id', $user->company_id)
            ->orderByDesc('created_at')
            ->get();
        $invitations = Invitation::with(['seeker', 'opportunity'])
            ->where('employer_id', $user->id)
            ->orderByDesc('created_at')
            ->get();

        $seekers = User::where('role', 'seeker')
            ->where('privacy_mode', false)
            ->select('id', 'name', 'surname', 'university', 'graduation_year')
            ->orderBy('name')
            ->get();

        return view('employer.dashboard', compact('user', 'company', 'vacancies', 'invitations', 'seekers'));
    }

    public function searchSeekers(Request $request)
    {
        $q = $request->input('q', '');
        $users = User::where('role', 'seeker')
            ->where('privacy_mode', false)
            ->where(function ($query) use ($q) {
                $query->where('name', 'like', "%{$q}%")
                      ->orWhere('surname', 'like', "%{$q}%")
                      ->orWhere('university', 'like', "%{$q}%");
            })
            ->select('id', 'name', 'surname', 'university', 'graduation_year')
            ->limit(20)
            ->get();

        return response()->json($users);
    }

    public function updateCompany(Request $request)
    {
        $user = auth()->user();
        if (!$user->company_id) abort(403);

        $validated = $request->validate([
            'name'          => 'required|string|max:255',
            'description'   => 'nullable|string|max:5000',
            'website'       => 'nullable|url|max:255',
            'city'          => 'nullable|string|max:100',
            'contact_email' => 'nullable|email|max:255',
            'video_url'     => 'nullable|url|max:255',
            'social_vk'     => 'nullable|url|max:255',
            'social_tg'     => 'nullable|url|max:255',
            'social_hh'     => 'nullable|url|max:255',
        ]);

        $socialLinks = array_filter([
            'vk' => $validated['social_vk'] ?? null,
            'telegram' => $validated['social_tg'] ?? null,
            'hh' => $validated['social_hh'] ?? null,
        ]);

        $company = $user->company;
        $company->update([
            'name'          => $validated['name'],
            'description'   => $validated['description'] ?? null,
            'website'       => $validated['website'] ?? null,
            'city'          => $validated['city'] ?? null,
            'contact_email' => $validated['contact_email'] ?? null,
            'video_url'     => $validated['video_url'] ?? null,
            'social_links'  => !empty($socialLinks) ? $socialLinks : null,
            'logo_letter'   => mb_substr($validated['name'], 0, 2),
        ]);

        SystemLog::log('SYS', "Компания \"{$company->name}\" обновила профиль", $user->id);

        return back()->with('success', 'Профиль компании обновлён');
    }

    public function submitVerification(Request $request)
    {
        $user = auth()->user();
        if (!$user->company_id) abort(403);

        $request->validate([
            'inn'    => 'required|string|size:12',
            'domain' => 'nullable|string|max:255',
            'docs'   => 'required|file|mimes:pdf,jpg,jpeg,png|max:10240',
        ]);

        $company = $user->company;
        if ($company->status === 'verified') {
            return back()->with('error', 'Компания уже верифицирована');
        }

        $path = $request->file('docs')->store('verification_docs', 'public');

        $company->update([
            'inn' => $request->input('inn'),
            'domain' => $request->input('domain'),
            'verification_docs_path' => $path,
            'docs_submitted' => true,
            'status' => 'pending',
        ]);

        SystemLog::log('MOD', "Компания \"{$company->name}\" подала заявку на верификацию (ИНН: {$request->input('inn')})", $user->id);

        return back()->with('success', 'Документы отправлены на проверку');
    }

    public function storeVacancy(Request $request)
    {
        $user = auth()->user();
        if ($user->role !== 'employer' || !$user->company_id) {
            abort(403);
        }

        $validated = $request->validate([
            'title'           => 'required|string|max:255',
            'description'     => 'required|string|max:5000',
            'salary_min'      => 'nullable|integer|min:0',
            'salary_max'      => 'nullable|integer|min:0',
            'work_format'     => 'nullable|in:office,remote,hybrid',
            'employment_type' => 'nullable|in:internship,part-time,full-time',
            'city'            => 'nullable|string|max:100',
            'skills'          => 'nullable|string|max:1000',
        ]);

        $type = match ($validated['employment_type'] ?? 'internship') {
            'internship' => 'internship',
            default      => 'vacancy',
        };

        $skills = [];
        if (!empty($validated['skills'])) {
            $skills = array_map('trim', explode(',', $validated['skills']));
        }

        Opportunity::create([
            'title'       => $validated['title'],
            'description' => $validated['description'],
            'salary_min'  => $validated['salary_min'] ?? null,
            'salary_max'  => $validated['salary_max'] ?? null,
            'format'      => $validated['work_format'] ?? 'office',
            'city'        => $validated['city'] ?? null,
            'city_label'  => $validated['city'] ?? null,
            'tags'        => $skills,
            'type'        => $type,
            'grade'       => 'junior',
            'status'      => 'pending',
            'company_id'  => $user->company_id,
            'published_at' => now(),
        ]);

        return redirect()->route('employer.dashboard')->with('success', 'Вакансия создана');
    }

    public function toggleVacancy(int $id, Request $request)
    {
        $user = auth()->user();
        $vacancy = Opportunity::where('id', $id)
            ->where('company_id', $user->company_id)
            ->firstOrFail();

        $statusMap = [
            'active'  => ['label' => 'Акт.',          'bg' => 'bg-emerald-900/40', 'text' => 'text-emerald-400', 'border' => 'border-emerald-500/30'],
            'pending' => ['label' => 'На модерации',   'bg' => 'bg-gray-700/40',    'text' => 'text-gray-100',    'border' => 'border-gray-500/30'],
            'draft'   => ['label' => 'Черновик',        'bg' => 'bg-slate-800/60',   'text' => 'text-slate-400',   'border' => 'border-slate-600/30'],
            'closed'  => ['label' => 'Закрыта',         'bg' => 'bg-red-900/30',     'text' => 'text-red-400',     'border' => 'border-red-500/20'],
        ];

        // Cycle action: active→draft, draft→pending. Employer cannot set active.
        if ($request->input('action') === 'cycle') {
            $cycle = ['active' => 'draft', 'draft' => 'pending'];
            $newStatus = $cycle[$vacancy->status] ?? null;
            if (!$newStatus) {
                $st = $statusMap[$vacancy->status] ?? $statusMap['draft'];
                if ($request->expectsJson()) {
                    return response()->json([
                        'status' => $vacancy->status,
                        'label'  => $st['label'],
                        'btnClass' => $st['bg'] . ' ' . $st['text'] . ' ' . $st['border'],
                    ]);
                }
                return back();
            }
        } else {
            $newStatus = $request->input('status');
            $allowed = in_array($user->role, ['curator', 'admin'])
                ? ['active', 'closed', 'pending', 'draft']
                : ['closed', 'pending', 'draft'];
            if (!$newStatus || !in_array($newStatus, $allowed)) {
                $vacancy->update(['status' => $vacancy->status === 'active' ? 'closed' : 'active']);
                $newStatus = $vacancy->fresh()->status;
            }
        }

        $data = ['status' => $newStatus];
        if ($newStatus === 'active') {
            $data['published_at'] = now();
        }
        $vacancy->update($data);

        $fresh = $vacancy->fresh()->status;
        $st = $statusMap[$fresh] ?? $statusMap['draft'];

        if ($request->expectsJson()) {
            return response()->json([
                'status'   => $fresh,
                'label'    => $st['label'],
                'btnClass' => $st['bg'] . ' ' . $st['text'] . ' ' . $st['border'],
            ]);
        }

        return back()->with('success', 'Статус обновлён');
    }

    public function destroyVacancy(int $id)
    {
        $user = auth()->user();
        Opportunity::where('id', $id)
            ->where('company_id', $user->company_id)
            ->firstOrFail()
            ->delete();

        return back()->with('success', 'Вакансия удалена');
    }

    public function updateApplicationStatus(int $id, Request $request)
    {
        $user = auth()->user();
        $validated = $request->validate([
            'status' => 'required|in:pending,review,invited,rejected,reserve',
        ]);

        $application = Application::with('opportunity')
            ->whereHas('opportunity', fn ($q) => $q->where('company_id', $user->company_id))
            ->findOrFail($id);

        $application->update(['status' => $validated['status']]);

        $statusLabels = [
            'review'   => 'На рассмотрении',
            'invited'  => 'Приглашение на интервью',
            'rejected' => 'Отклонён',
            'reserve'  => 'В резерве',
            'pending'  => 'Ожидает решения',
        ];
        $label = $statusLabels[$validated['status']] ?? $validated['status'];
        Notification::notify(
            $application->user_id,
            'application_status',
            'Статус вашего отклика изменён',
            '«' . ($application->opportunity->title ?? 'Вакансия') . '»: ' . $label,
            ['opportunity_id' => $application->opportunity_id, 'status' => $validated['status']]
        );

        if ($request->expectsJson()) {
            return response()->json(['status' => $application->fresh()->status, 'message' => 'Статус отклика обновлён']);
        }
        return back()->with('success', 'Статус отклика обновлён');
    }

    public function invite(Request $request)
    {
        $user = auth()->user();
        if ($user->role !== 'employer' || !$user->company_id) abort(403);

        $validated = $request->validate([
            'seeker_id'      => 'required|exists:users,id',
            'opportunity_id' => 'required|exists:opportunities,id',
            'message'        => 'nullable|string|max:2000',
        ]);

        Opportunity::where('id', $validated['opportunity_id'])
            ->where('company_id', $user->company_id)->firstOrFail();

        $existing = Invitation::where('employer_id', $user->id)
            ->where('seeker_id', $validated['seeker_id'])
            ->where('opportunity_id', $validated['opportunity_id'])
            ->first();

        if ($existing) {
            return back()->with('error', 'Приглашение уже отправлено');
        }

        $opp = Opportunity::find($validated['opportunity_id']);

        Invitation::create([
            'employer_id'    => $user->id,
            'seeker_id'      => $validated['seeker_id'],
            'opportunity_id' => $validated['opportunity_id'],
            'message'        => $validated['message'] ?? null,
            'status'         => 'pending',
        ]);

        Notification::notify(
            $validated['seeker_id'],
            'invitation',
            'Вас пригласили на вакансию',
            ($user->company->name ?? 'Работодатель') . ' приглашает вас на «' . ($opp->title ?? 'вакансию') . '»',
            ['opportunity_id' => $validated['opportunity_id']]
        );

        return back()->with('success', 'Приглашение отправлено');
    }
}
