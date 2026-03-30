<?php

use App\Http\Controllers\CuratorController;
use App\Http\Controllers\EmployerController;
use App\Http\Controllers\NetworkController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\SeekerController;
use App\Http\Controllers\VacancyController;
use App\Models\Application;
use App\Models\Opportunity;
use App\Models\SystemLog;
use App\Models\Tag;
use App\Services\MatchService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::view('/terms', 'terms')->name('terms');

Route::get('/', function () {
    $opportunities = Opportunity::with('company')
        ->where('status', 'active')
        ->orderByDesc('is_featured')
        ->orderByDesc('published_at')
        ->get();
    $tags = Tag::orderBy('category')->orderBy('name')->get()->groupBy('category');

    $mapData = $opportunities->map(function ($o) {
        return [
            'id' => $o->id, 'title' => $o->title, 'type' => $o->type,
            'lat' => $o->lat, 'lng' => $o->lng, 'city_label' => $o->city_label,
            'company' => $o->company->name ?? '', 'logo_letter' => $o->company->logo_letter ?? '?',
            'salary_min' => $o->salary_min, 'salary_max' => $o->salary_max,
            'tags' => $o->tags ?? [], 'is_featured' => $o->is_featured,
        ];
    })->values();

    $matchData = [];
    $authFavIds = [];
    if (auth()->check() && auth()->user()->role === 'seeker') {
        $matchData = MatchService::computeForUser(auth()->user(), $opportunities);
        $authFavIds = auth()->user()->favourites()->pluck('opportunity_id')->toArray();
    }

    return view('welcome', compact('opportunities', 'tags', 'mapData', 'matchData', 'authFavIds'));
})->name('home');

Route::get('/vacancy/{id}', [VacancyController::class, 'show'])->name('vacancy.show');

Route::get('/api/opportunities', function () {
    return Opportunity::with('company')
        ->where('status', 'active')
        ->orderByDesc('is_featured')
        ->orderByDesc('published_at')
        ->get()
        ->map(fn ($o) => [
            'id' => $o->id, 'title' => $o->title, 'type' => $o->type,
            'lat' => $o->lat, 'lng' => $o->lng,
            'company' => $o->company->name ?? '', 'logo_letter' => $o->company->logo_letter ?? '?',
            'city_label' => $o->city_label, 'salary_min' => $o->salary_min, 'salary_max' => $o->salary_max,
            'tags' => $o->tags ?? [], 'is_featured' => $o->is_featured,
        ]);
})->name('api.opportunities');

Route::get('/api/pulse', function () {
    $query = SystemLog::with('user')->orderByDesc('created_at')->limit(10);

    if (!auth()->check() || auth()->user()->role !== 'curator') {
        $query->whereNotIn('type', ['MOD']);
    }

    return $query->get()->map(fn ($l) => [
        'time' => $l->created_at->format('H:i:s'),
        'tag'  => $l->type,
        'msg'  => $l->message,
    ]);
})->name('api.pulse');


Route::middleware('auth')->group(function () {
    Route::get('/dashboard', function () {
        return match (auth()->user()->role) {
            'seeker'   => redirect()->route('seeker.dashboard'),
            'employer' => redirect()->route('employer.dashboard'),
            'curator'  => redirect()->route('curator.dashboard'),
            default    => redirect('/'),
        };
    })->name('dashboard');

    Route::post('/apply', function (Request $request) {
        $validated = $request->validate([
            'opportunity_id' => 'required|exists:opportunities,id',
            'cover_letter'   => 'nullable|string|max:2000',
        ]);

        $exists = Application::where('user_id', auth()->id())
            ->where('opportunity_id', $validated['opportunity_id'])
            ->exists();

        if ($exists) {
            return back()->with('error', 'Вы уже откликнулись на эту вакансию');
        }

        Application::create([
            'user_id'        => auth()->id(),
            'opportunity_id' => $validated['opportunity_id'],
            'cover_letter'   => $validated['cover_letter'] ?? null,
            'status'         => 'pending',
        ]);

        \App\Models\SystemLog::log('SYS', 'Новый отклик на вакансию #' . $validated['opportunity_id'], auth()->id());

        // Notify the employer
        $opp = Opportunity::with('company.users')->find($validated['opportunity_id']);
        if ($opp && $opp->company) {
            $employer = $opp->company->users()->where('role', 'employer')->first();
            if ($employer) {
                \App\Models\Notification::notify(
                    $employer->id, 'new_application',
                    'Новый отклик на вакансию',
                    auth()->user()->name . ' откликнулся на «' . $opp->title . '»',
                    ['opportunity_id' => $opp->id, 'application_user_id' => auth()->id()]
                );
            }
        }

        return back()->with('success', 'Отклик отправлен!');
    })->name('apply');

    Route::post('/favourite/{id}', function (int $id) {
        $user = auth()->user();
        $exists = $user->favourites()->where('opportunity_id', $id)->exists();
        $exists ? $user->favourites()->detach($id) : $user->favourites()->attach($id);
        if (request()->expectsJson()) {
            return response()->json(['favourited' => ! $exists]);
        }
        return back()->with('success', $exists ? 'Удалено из избранного' : 'Добавлено в избранное');
    })->name('favourite.toggle');

    Route::patch('/invitation/{id}/respond', function (int $id, Request $request) {
        $validated = $request->validate(['status' => 'required|in:accepted,declined']);
        $invitation = auth()->user()->invitationsReceived()->findOrFail($id);
        $invitation->update(['status' => $validated['status']]);
        return back()->with('success', 'Ответ обновлён');
    })->name('invitation.respond');

    Route::get('/network', [NetworkController::class, 'contacts'])->name('network.contacts');
    Route::get('/network/directory', [NetworkController::class, 'seekerDirectory'])->name('network.directory');
    Route::post('/network/connect', [NetworkController::class, 'sendRequest'])->name('network.connect');
    Route::patch('/network/connection/{id}/respond', [NetworkController::class, 'respondRequest'])->name('network.connection.respond');
    Route::delete('/network/connection/{id}', [NetworkController::class, 'removeConnection'])->name('network.connection.remove');
    Route::post('/network/recommend', [NetworkController::class, 'recommend'])->name('network.recommend');

    // ── Notifications ────────────────────────────────────────────────────────
    Route::get('/notifications', [NotificationController::class, 'index'])->name('notifications.index');
    Route::patch('/notifications/read-all', [NotificationController::class, 'markAllRead'])->name('notifications.readAll');
    Route::patch('/notifications/{id}/read', [NotificationController::class, 'markRead'])->name('notifications.read');
    Route::patch('/theme', [SeekerController::class, 'updateTheme'])->name('theme.update');

    Route::middleware('role:seeker')->prefix('seeker')->group(function () {
        Route::get('/', [SeekerController::class, 'overview'])->name('seeker.dashboard');
        Route::get('/profile', [SeekerController::class, 'profile'])->name('seeker.profile');
        Route::patch('/profile', [SeekerController::class, 'updateProfile'])->name('seeker.profile.update');
        Route::get('/applications', [SeekerController::class, 'applications'])->name('seeker.applications');
        Route::delete('/applications/{id}', [SeekerController::class, 'withdrawApplication'])->name('seeker.application.withdraw');
        Route::get('/favourites', [SeekerController::class, 'favourites'])->name('seeker.favourites');
        Route::get('/networking', [SeekerController::class, 'networking'])->name('seeker.networking');
        Route::get('/settings', [SeekerController::class, 'privacy'])->name('seeker.privacy');
        Route::patch('/privacy', [SeekerController::class, 'togglePrivacy'])->name('seeker.privacy.toggle');
        Route::post('/resume', [SeekerController::class, 'uploadResume'])->name('seeker.resume.upload');
        Route::delete('/resume', [SeekerController::class, 'deleteResume'])->name('seeker.resume.delete');
    });

    Route::middleware('role:employer')->group(function () {
        Route::get('/employer', [EmployerController::class, 'dashboard'])->name('employer.dashboard');
        Route::get('/employer/seekers-search', [EmployerController::class, 'searchSeekers'])->name('employer.seekers.search');
        Route::post('/employer/vacancy', [EmployerController::class, 'storeVacancy'])->name('employer.vacancy.store');
        Route::patch('/employer/vacancy/{id}/toggle', [EmployerController::class, 'toggleVacancy'])->name('employer.vacancy.toggle');
        Route::delete('/employer/vacancy/{id}', [EmployerController::class, 'destroyVacancy'])->name('employer.vacancy.destroy');
        Route::patch('/employer/application/{id}/status', [EmployerController::class, 'updateApplicationStatus'])->name('employer.application.status');
        Route::post('/employer/invite', [EmployerController::class, 'invite'])->name('employer.invite');
        Route::patch('/employer/company', [EmployerController::class, 'updateCompany'])->name('employer.company.update');
        Route::post('/employer/company/verify', [EmployerController::class, 'submitVerification'])->name('employer.company.verify');
    });

    Route::middleware('role:curator')->group(function () {
        Route::get('/curator', [CuratorController::class, 'dashboard'])->name('curator.dashboard');
        Route::patch('/curator/opportunity/{id}/approve', [CuratorController::class, 'approveOpportunity'])->name('curator.opportunity.approve');
        Route::patch('/curator/opportunity/{id}/reject', [CuratorController::class, 'rejectOpportunity'])->name('curator.opportunity.reject');
        Route::delete('/curator/opportunity/{id}', [CuratorController::class, 'destroyOpportunity'])->name('curator.opportunity.destroy');
        Route::patch('/curator/company/{id}/verify', [CuratorController::class, 'verifyCompany'])->name('curator.company.verify');
        Route::patch('/curator/company/{id}/reject', [CuratorController::class, 'rejectCompany'])->name('curator.company.reject');
        Route::patch('/curator/user/{id}/ban', [CuratorController::class, 'toggleBanUser'])->name('curator.user.ban');
        Route::post('/curator/tags', [CuratorController::class, 'storeTag'])->name('curator.tags.store');
        Route::delete('/curator/tags/{id}', [CuratorController::class, 'destroyTag'])->name('curator.tags.destroy');
        Route::post('/curator/staff', [CuratorController::class, 'storeStaff'])->name('curator.staff.store');
        Route::get('/curator/logs', [CuratorController::class, 'logs'])->name('curator.logs');
    });
});

require __DIR__.'/auth.php';
