@extends('layouts.dashboard')
@section('title', 'Личный кабинет — Студент')

@section('sidebar-nav')
    @include('seeker._sidebar')
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: SEEKER_DASHBOARD — [UID]: {{ $user->id }}
</div>
<h1 class="font-display text-2xl font-bold mb-8">Личный кабинет</h1>

<div id="overview" class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
    @php
        $stats = [
            ['label' => 'Отклики', 'value' => $applications->count(), 'color' => 'c-primary'],
            ['label' => 'Приглашения', 'value' => $invitations->count(), 'color' => 'c-accent'],
            ['label' => 'Избранное', 'value' => $favourites->count(), 'color' => 'c-accent-green'],
            ['label' => 'Контакты', 'value' => $connectionsCount ?? 0, 'color' => 'c-warning'],
        ];
    @endphp
    @foreach($stats as $s)
        <div class="rounded-xl border border-c-border-glow p-4 surface-card" >
            <div class="font-mono text-2xl font-bold text-{{ $s['color'] }}">{{ $s['value'] }}</div>
            <div class="text-xs text-c-text-3 mt-1">{{ $s['label'] }}</div>
        </div>
    @endforeach
</div>

<div class="mb-8 px-4 py-3 rounded-lg border border-c-border-glow font-mono text-xs surface-card" >
    <span class="text-c-text-3">[STATUS]:</span>
    <span class="text-c-accent-green">ACTIVE</span>
    <span class="text-c-text-3 ml-4">[RATING]:</span>
    <span class="text-c-accent">{{ $user->rating }}/10</span>
    <span class="text-c-text-3 ml-4">[PRIVACY]:</span>
    <span class="{{ $user->privacy_mode ? 'text-c-accent-green' : 'text-c-warning' }}">{{ $user->privacy_mode ? 'HIDDEN' : 'PUBLIC' }}</span>
    <span class="text-c-text-3 ml-4">[JOINED]:</span>
    <span class="text-c-text-2">{{ $user->created_at->format('Y-m-d') }}</span>
</div>

<div class="mb-8 flex items-center gap-4 px-4 py-3 rounded-lg border border-c-border-glow surface-card" 
     x-data="{ on: {{ $user->privacy_mode ? 'true' : 'false' }}, loading: false }">
    <div class="flex-1">
        <div class="text-sm font-semibold text-c-text">Приватный режим</div>
        <div class="text-xs text-c-text-3 mt-0.5">Скрыть профиль из каталога студентов</div>
    </div>
    <button @click="
        on = !on;
        loading = true;
        fetch('{{ route('seeker.privacy.toggle') }}', {
            method: 'PATCH',
            headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json', 'Content-Type': 'application/json' },
        }).then(r => r.json()).then(d => { on = d.privacy_mode; loading = false; }).catch(() => { on = !on; loading = false; });
    " type="button" :disabled="loading" class="relative w-11 h-6 rounded-full transition-colors" :class="on ? 'bg-c-accent-green' : 'bg-c-bg-2 border border-c-border-glow'">
        <span class="absolute top-0.5 w-5 h-5 rounded-full bg-c-text transition-all shadow"
              :style="{ left: on ? '1.25rem' : '0.125rem' }"></span>
    </button>
</div>

<section id="applications" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        Мои отклики
    </h2>
    @forelse($applications as $app)
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-border-glow surface-card"
             >
            <div>
                <a href="{{ route('vacancy.show', $app->opportunity_id) }}" class="text-sm font-semibold text-c-text hover:text-c-accent transition-colors">
                    {{ $app->opportunity->title ?? '—' }}
                </a>
                <div class="text-xs text-c-text-3 mt-0.5">
                    {{ $app->opportunity->company->name ?? '' }} · {{ $app->created_at->diffForHumans() }}
                </div>
            </div>
            @php
                $statusColors = [
                    'pending' => 'text-c-warning border-c-warning/30 bg-c-warning/10',
                    'review' => 'text-c-accent border-c-accent/30 bg-c-accent/10',
                    'invited' => 'text-c-accent-green border-c-accent-green/30 bg-c-accent-green/10',
                    'rejected' => 'text-c-danger border-c-danger/30 bg-c-danger/10',
                    'reserve' => 'text-c-primary border-c-primary/30 bg-c-primary/10',
                ];
                $statusLabels = ['pending'=>'Ожидание', 'review'=>'Рассмотрение', 'invited'=>'Приглашён', 'rejected'=>'Отказ', 'reserve'=>'Резерв'];
            @endphp
            <span class="px-2.5 py-0.5 rounded-full text-xs font-mono border {{ $statusColors[$app->status] ?? 'text-c-text-3' }}">
                {{ $statusLabels[$app->status] ?? $app->status }}
            </span>
        </div>
    @empty
        <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg">
            [EMPTY]: Откликов пока нет
        </div>
    @endforelse
</section>

@if($invitations->count())
<section class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-accent-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        Приглашения
    </h2>
    @foreach($invitations as $inv)
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-accent-green/20"
             style="background:rgba(46,213,115,.04);">
            <div>
                <div class="text-sm font-semibold text-c-text">{{ $inv->opportunity->title ?? '—' }}</div>
                <div class="text-xs text-c-text-3">от {{ $inv->employer->name ?? '' }} · {{ $inv->created_at->diffForHumans() }}</div>
                @if($inv->message)<div class="text-xs text-c-text-2 mt-1">{{ $inv->message }}</div>@endif
            </div>
            @if($inv->status === 'pending')
                <div class="flex gap-2">
                    <form method="POST" action="{{ route('invitation.respond', $inv->id) }}">
                        @csrf @method('PATCH')
                        <input type="hidden" name="status" value="accepted">
                        <button type="submit" class="px-3 py-1 text-xs font-mono rounded-lg border border-c-accent-green/40 text-c-accent-green hover:bg-c-accent-green/10 transition-all">Принять</button>
                    </form>
                    <form method="POST" action="{{ route('invitation.respond', $inv->id) }}">
                        @csrf @method('PATCH')
                        <input type="hidden" name="status" value="declined">
                        <button type="submit" class="px-3 py-1 text-xs font-mono rounded-lg border border-c-danger/40 text-c-danger hover:bg-c-danger/10 transition-all">Отклонить</button>
                    </form>
                </div>
            @else
                <span class="text-xs font-mono {{ $inv->status === 'accepted' ? 'text-c-accent-green' : 'text-c-danger' }}">
                    {{ $inv->status === 'accepted' ? 'Принято' : 'Отклонено' }}
                </span>
            @endif
        </div>
    @endforeach
</section>
@endif

<section id="favourites" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-danger" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/></svg>
        Избранное
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        @forelse($favourites as $fav)
            <div class="rounded-xl border border-c-border-glow p-4 hover:border-c-accent/30 transition-all surface-card" >
                <div class="flex items-center gap-3 mb-2">
                    <div class="w-9 h-9 rounded-lg bg-c-primary/20 border border-c-primary/30 flex items-center justify-center font-mono text-xs font-bold text-c-text">
                        {{ $fav->company->logo_letter ?? '?' }}
                    </div>
                    <div>
                        <a href="{{ route('vacancy.show', $fav->id) }}" class="text-sm font-semibold text-c-text hover:text-c-accent transition-colors">{{ $fav->title }}</a>
                        <div class="text-xs text-c-text-3">{{ $fav->company->name ?? '' }}</div>
                    </div>
                </div>
                @if($fav->salary_min || $fav->salary_max)
                    <div class="font-mono text-sm text-c-accent">
                        {{ number_format($fav->salary_min ?? 0, 0, '', ' ') }}–{{ number_format($fav->salary_max ?? 0, 0, '', ' ') }} {{ $fav->salary_currency }}
                    </div>
                @endif
                <form method="POST" action="{{ route('favourite.toggle', $fav->id) }}" class="mt-2">
                    @csrf
                    <button type="submit" class="text-xs font-mono text-c-danger/70 hover:text-c-danger transition-colors">Убрать</button>
                </form>
            </div>
        @empty
            <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg col-span-2">
                [EMPTY]: Ничего не сохранено
            </div>
        @endforelse
    </div>
</section>

<section id="profile" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        Профиль
    </h2>
    <div class="rounded-xl border border-c-border-glow p-6 surface-card" >
        <form method="POST" action="{{ route('seeker.profile.update') }}" class="space-y-4">
            @csrf @method('PATCH')
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">NAME</label>
                    <input name="name" value="{{ old('name', $user->name) }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                    @error('name')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">SURNAME</label>
                    <input name="surname" value="{{ old('surname', $user->surname) }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                </div>
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">UNIVERSITY</label>
                <input name="university" value="{{ old('university', $user->university) }}"
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">GITHUB_URL</label>
                <input name="github_url" value="{{ old('github_url', $user->github_url) }}" type="url"
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                @error('github_url')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">GRADUATION_YEAR</label>
                    <input name="graduation_year" type="number" min="2020" max="2035" value="{{ old('graduation_year', $user->graduation_year) }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                           placeholder="2026">
                    @error('graduation_year')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <div></div>
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">PORTFOLIO_LINKS (по одной ссылке на строку)</label>
                <textarea name="portfolio_links" rows="3"
                          class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all resize-none"
                          placeholder="https://portfolio.dev&#10;https://behance.net/me">{{ old('portfolio_links', implode("\n", $user->portfolio_links ?? [])) }}</textarea>
                @error('portfolio_links')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">SKILLS (через запятую)</label>
                <input name="skills" value="{{ old('skills', implode(', ', $user->skills ?? [])) }}"
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                       placeholder="React, Python, Docker...">
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">BIO</label>
                <textarea name="bio" rows="3"
                          class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all resize-none">{{ old('bio', $user->bio) }}</textarea>
            </div>
            <button type="submit"
                    class="px-6 py-2 rounded-lg bg-c-primary text-c-text text-sm font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,.4)] transition-all">
                Сохранить
            </button>
        </form>

        <div class="mt-6 pt-6 border-t border-c-border-glow">
            <div class="font-mono text-xs text-c-text-3 mb-3">[RESUME_MODULE]</div>
            @if($user->resume_path)
                <div class="flex items-center gap-3 p-3 rounded-lg border border-c-accent-green/25 bg-c-accent-green/5 mb-3">
                    <svg class="w-5 h-5 text-c-accent-green flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                    <span class="text-sm text-c-accent-green font-mono">Файл загружен: {{ basename($user->resume_path) }}</span>
                    <form method="POST" action="{{ route('seeker.resume.delete') }}" class="ml-auto">
                        @csrf @method('DELETE')
                        <button type="submit" class="text-xs text-c-danger/70 hover:text-c-danger font-mono transition-colors">Удалить</button>
                    </form>
                </div>
            @endif
            <form method="POST" action="{{ route('seeker.resume.upload') }}" enctype="multipart/form-data" class="flex items-center gap-3">
                @csrf
                <input type="file" name="resume" accept=".pdf,.doc,.docx"
                       class="text-sm text-c-text-2 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-c-border-glow file:bg-c-bg-2 file:text-c-text-2 file:text-xs file:font-mono file:cursor-pointer hover:file:border-c-accent/40 transition-all">
                <button type="submit" class="px-4 py-1.5 rounded-lg border border-c-accent/30 text-c-accent text-xs font-mono hover:bg-c-accent/10 transition-all">
                    Загрузить
                </button>
            </form>
            @error('resume')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
        </div>
    </div>
</section>

@if(isset($recommendations) && $recommendations->count())
<section id="recommendations" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        Вас рекомендовали
    </h2>
    @foreach($recommendations as $rec)
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-accent/20" style="background:rgba(0,212,255,.04);">
            <div>
                <span class="text-sm font-semibold text-c-text">{{ $rec->recommender->name ?? '' }} {{ $rec->recommender->surname ?? '' }}</span>
                <span class="text-xs text-c-text-3">рекомендовал(а) вас на</span>
                <a href="{{ route('vacancy.show', $rec->opportunity_id) }}" class="text-sm text-c-accent hover:underline">{{ $rec->opportunity->title ?? '—' }}</a>
                @if($rec->message)<div class="text-xs text-c-text-2 mt-1">{{ $rec->message }}</div>@endif
            </div>
            <span class="text-xs font-mono text-c-text-3">{{ $rec->created_at->diffForHumans() }}</span>
        </div>
    @endforeach
</section>
@endif
@endsection
