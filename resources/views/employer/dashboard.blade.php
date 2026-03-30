{{-- Employer Dashboard --}}
@extends('layouts.dashboard')
@section('title', 'Личный кабинет работодателя')

@section('sidebar-nav')
    <a href="#vacancies" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
        Вакансии
    </a>
    <a href="#applications" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        Отклики
    </a>
    <a href="#invite" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        Пригласить
    </a>
    <a href="#new-vacancy" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
        Новая вакансия
    </a>
    <a href="#company-profile" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        Профиль компании
    </a>
    <a href="#verification" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        Trust Center
    </a>
    <a href="#appearance" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        Оформление
    </a>
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: EMPLOYER_DASHBOARD — [CID]: {{ $company->id ?? '—' }}
</div>
<h1 class="font-display text-2xl font-bold mb-8">{{ $company->name ?? 'Компания' }}</h1>

<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
    @php
        $stats = [
            ['label' => 'Вакансии', 'value' => $vacancies->count(), 'color' => 'c-primary'],
            ['label' => 'Откликов', 'value' => $vacancies->sum(fn($v) => $v->applications->count()), 'color' => 'c-accent'],
            ['label' => 'Активные', 'value' => $vacancies->where('status', 'active')->count(), 'color' => 'c-accent-green'],
            ['label' => 'Приглашения', 'value' => $invitations->count(), 'color' => 'c-warning'],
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
    <span class="text-c-text-3">[COMPANY_STATUS]:</span>
    @if(($company->status ?? '') === 'verified')
        <span class="text-c-accent-green flex items-center gap-1">VERIFIED <svg class="w-3.5 h-3.5 inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg></span>
    @else
        <span class="text-c-warning">{{ strtoupper($company->status ?? 'PENDING') }}</span>
    @endif
    <span class="text-c-text-3 ml-4">[INN]:</span>
    <span class="text-c-text-2">{{ $company->inn ?? '—' }}</span>
</div>

@include('partials.theme-settings', ['themeSectionId' => 'appearance', 'themeWrapperClass' => 'space-y-4 mb-10'])

<section id="vacancies" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4">Мои вакансии</h2>
    @forelse($vacancies as $v)
        @php
            $statusMap = [
                'active'  => ['label' => 'Акт.', 'bg' => 'bg-emerald-900/40', 'text' => 'text-emerald-400', 'border' => 'border-emerald-500/30'],
                'pending' => ['label' => 'На модерации', 'bg' => 'bg-gray-700/40', 'text' => 'text-gray-100', 'border' => 'border-gray-500/30'],
                'draft'   => ['label' => 'Черновик', 'bg' => 'bg-slate-800/60', 'text' => 'text-slate-400', 'border' => 'border-slate-600/30'],
                'closed'  => ['label' => 'Закрыта', 'bg' => 'bg-red-900/30', 'text' => 'text-red-400', 'border' => 'border-red-500/20'],
            ];
            $st = $statusMap[$v->status] ?? $statusMap['draft'];
            // Cycle: active→draft, draft→pending, pending stays locked (only curator can activate)
            $cycleTo = match($v->status) { 'active' => 'draft', 'draft' => 'pending', default => null };
        @endphp
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-border-glow surface-card"
             
             x-data="{ status: '{{ $v->status }}', saving: false, label: '{{ $st['label'] }}', btnClass: '{{ $st['bg'] }} {{ $st['text'] }} {{ $st['border'] }}' }">
            <div class="flex-1 min-w-0">
                <a href="{{ route('vacancy.show', $v->id) }}" class="text-sm font-semibold text-c-text hover:text-c-accent transition-colors truncate block">
                    {{ $v->title }}
                </a>
                <div class="flex items-center gap-3 mt-0.5 text-xs text-c-text-3">
                    <span>{{ $v->applications->count() }} откликов</span>
                    @if($v->salary_min || $v->salary_max)
                        <span class="font-mono text-c-accent">{{ number_format($v->salary_min ?? 0, 0, '', ' ') }}–{{ number_format($v->salary_max ?? 0, 0, '', ' ') }} ₽</span>
                    @endif
                </div>
            </div>
            <div class="flex items-center gap-2 ml-4">
                {{-- Status badge-button --}}
                <button
                    @if($cycleTo)
                    @click="
                        if (saving) return;
                        saving = true;
                        fetch('{{ route('employer.vacancy.toggle', $v->id) }}', {
                            method: 'PATCH',
                            headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json', 'Content-Type': 'application/json' },
                            body: JSON.stringify({ action: 'cycle' })
                        }).then(r => r.json()).then(d => {
                            status = d.status;
                            label = d.label;
                            btnClass = d.btnClass;
                            saving = false;
                        }).catch(() => saving = false);
                    "
                    @endif
                    :disabled="saving || status === 'pending' || status === 'closed'"
                    class="inline-flex items-center gap-1 px-3 py-1 rounded-full border font-mono text-xs font-bold transition-all"
                    :class="btnClass + (saving || status === 'pending' || status === 'closed' ? ' opacity-60 cursor-default' : ' cursor-pointer hover:brightness-125 hover:shadow-[0_0_10px_currentColor]')"
                    x-text="label"
                    :title="status === 'pending' ? 'Ожидает проверки куратором' : (status === 'closed' ? 'Закрыта' : 'Нажмите для смены статуса')">
                </button>

                {{-- Preview (eye) button --}}
                <a href="{{ route('vacancy.show', $v->id) }}" class="p-1.5 rounded-lg border border-c-border-glow text-c-text-3 hover:text-c-accent hover:border-c-accent/30 transition-all" title="Просмотр">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                </a>

                {{-- Delete button --}}
                <form method="POST" action="{{ route('employer.vacancy.destroy', $v->id) }}" onsubmit="return confirm('Удалить вакансию?')">
                    @csrf @method('DELETE')
                    <button type="submit" class="p-1.5 rounded-lg border border-c-border-glow text-c-text-3 hover:text-c-danger hover:border-c-danger/30 transition-all" title="Удалить">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                    </button>
                </form>
            </div>
        </div>
    @empty
        <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg">
            [EMPTY]: Вакансий нет. Создайте первую ↓
        </div>
    @endforelse
</section>

<section id="applications" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4">Отклики кандидатов</h2>
    @php $allApplications = $vacancies->flatMap(fn($v) => $v->applications->map(fn($a) => $a->setAttribute('vacancy_title', $v->title))); @endphp
    @forelse($allApplications as $app)
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-border-glow surface-card" 
             x-data="{ appStatus: '{{ $app->status }}', saving: false }">
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-c-primary/20 border border-c-primary/30 flex items-center justify-center font-mono text-xs font-bold text-c-text">
                    {{ strtoupper(substr($app->user->name ?? '?', 0, 1)) }}{{ strtoupper(substr($app->user->surname ?? '', 0, 1)) }}
                </div>
                <div>
                    <div class="text-sm font-semibold text-c-text">{{ $app->user->name ?? '' }} {{ $app->user->surname ?? '' }}</div>
                    <div class="text-xs text-c-text-3">{{ $app->vacancy_title }} · {{ $app->created_at->diffForHumans() }}</div>
                </div>
            </div>
            <div class="flex items-center gap-3">
                {{-- Rating badge --}}
                <div class="flex items-center gap-1 px-2 py-0.5 rounded-full border border-c-accent/20 bg-c-accent/5 font-mono text-xs">
                    <svg class="w-3 h-3 text-c-accent" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    <span class="text-c-accent">{{ $app->user->rating ?? 0 }}</span>
                </div>
                <select x-model="appStatus" @change="
                    saving = true;
                    fetch('{{ route('employer.application.status', $app->id) }}', {
                        method: 'PATCH',
                        headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json', 'Content-Type': 'application/json' },
                        body: JSON.stringify({ status: appStatus })
                    }).then(r => r.json()).then(d => { appStatus = d.status; saving = false; }).catch(() => saving = false);
                " :disabled="saving"
                    class="rounded-lg border border-c-border-glow bg-c-bg-2 px-2 py-1 text-xs text-c-text font-mono appearance-none cursor-pointer focus:border-c-accent transition-all">
                    @foreach(['pending'=>'Ожидание','review'=>'Рассмотрение','invited'=>'Приглашён','rejected'=>'Отказ','reserve'=>'Резерв'] as $val => $lbl)
                        <option value="{{ $val }}" {{ $app->status === $val ? 'selected' : '' }}>{{ $lbl }}</option>
                    @endforeach
                </select>
            </div>
        </div>
    @empty
        <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg">
            [EMPTY]: Ещё нет откликов
        </div>
    @endforelse
</section>

<section id="invite" class="mb-10 relative" style="z-index:10;">
    <h2 class="font-display text-lg font-bold mb-4">Пригласить студента</h2>
    <div class="rounded-xl border border-c-border-glow p-6 overflow-visible surface-card" >
        <form method="POST" action="{{ route('employer.invite') }}" class="space-y-4 overflow-visible">
            @csrf
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                {{-- Searchable Seeker Dropdown --}}
                <div x-data="seekerPicker()" class="relative">
                    <label class="block text-xs font-mono text-c-text-3 mb-1">STUDENT</label>
                    <input type="hidden" name="seeker_id" :value="selectedId">
                    <div @click="open = !open" class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text cursor-pointer flex items-center justify-between hover:border-c-accent/40 transition-all">
                        <span x-text="selectedLabel || 'Выберите студента...'" :class="selectedLabel ? 'text-c-text' : 'text-c-text-3'"></span>
                        <svg class="w-4 h-4 text-c-text-3 transition-transform" :class="open && 'rotate-180'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                    </div>
                    <div x-show="open" @click.outside="open = false" x-transition
                         class="absolute z-50 mt-1 w-full max-h-[240px] overflow-y-auto rounded-lg border border-c-border-glow bg-c-bg-2 shadow-xl custom-scrollbar"
                         style="overscroll-behavior: contain;">
                        <div class="sticky top-0 p-2 bg-c-bg-2 border-b border-c-border-glow">
                            <input x-model="search" @input.debounce.200ms="filter()" type="text" placeholder="Поиск по имени..."
                                   class="w-full rounded-md border border-c-border-glow bg-c-bg px-3 py-1.5 text-xs text-c-text placeholder:text-c-text-3 focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                        </div>
                        <template x-for="s in filtered" :key="s.id">
                            <div @click="select(s)" class="px-3 py-2 hover:bg-c-accent/10 cursor-pointer transition-colors flex items-center gap-3">
                                <div class="w-7 h-7 rounded-full bg-c-primary/20 border border-c-primary/30 flex items-center justify-center font-mono text-[10px] font-bold text-c-text flex-shrink-0"
                                     x-text="(s.name?.[0] || '') + (s.surname?.[0] || '')"></div>
                                <div class="min-w-0">
                                    <div class="text-sm text-c-text truncate" x-text="s.name + ' ' + (s.surname || '')"></div>
                                    <div class="text-[10px] text-c-text-3 font-mono" x-text="(s.university || '') + (s.graduation_year ? ' · ' + s.graduation_year : '')"></div>
                                </div>
                            </div>
                        </template>
                        <div x-show="filtered.length === 0" class="px-3 py-4 text-center text-xs text-c-text-3 font-mono">[EMPTY]: Не найдено</div>
                    </div>
                    @error('seeker_id')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">VACANCY</label>
                    <select name="opportunity_id" required
                            class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                        <option value="">Выберите вакансию</option>
                        @foreach($vacancies->where('status', 'active') as $v)
                            <option value="{{ $v->id }}">{{ $v->title }}</option>
                        @endforeach
                    </select>
                    @error('opportunity_id')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">MESSAGE</label>
                <textarea name="message" rows="2" class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all resize-none" placeholder="Текст приглашения..."></textarea>
            </div>
            <button type="submit"
                    class="px-6 py-2 rounded-lg bg-c-primary text-c-text text-sm font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,.4)] transition-all">
                Отправить приглашение
            </button>
        </form>
    </div>
</section>

<section id="new-vacancy" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4">Создать вакансию</h2>
    <div class="rounded-xl border border-c-border-glow p-6 surface-card" >
        <form method="POST" action="{{ route('employer.vacancy.store') }}" class="space-y-4">
            @csrf
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">TITLE</label>
                <input name="title" value="{{ old('title') }}" required
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                @error('title')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">DESCRIPTION</label>
                <textarea name="description" rows="4" required
                          class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all resize-none">{{ old('description') }}</textarea>
                @error('description')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">SALARY_MIN</label>
                    <input name="salary_min" type="number" min="0" value="{{ old('salary_min') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                    @error('salary_min')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">SALARY_MAX</label>
                    <input name="salary_max" type="number" min="0" value="{{ old('salary_max') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                    @error('salary_max')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">FORMAT</label>
                    <select name="work_format"
                            class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                        <option value="office" {{ old('work_format') === 'office' ? 'selected' : '' }}>Офис</option>
                        <option value="remote" {{ old('work_format') === 'remote' ? 'selected' : '' }}>Удалённо</option>
                        <option value="hybrid" {{ old('work_format') === 'hybrid' ? 'selected' : '' }}>Гибрид</option>
                    </select>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">CITY</label>
                    <input name="city" value="{{ old('city') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">EMPLOYMENT_TYPE</label>
                    <select name="employment_type"
                            class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                        <option value="internship" {{ old('employment_type') === 'internship' ? 'selected' : '' }}>Стажировка</option>
                        <option value="part-time" {{ old('employment_type') === 'part-time' ? 'selected' : '' }}>Частичная</option>
                        <option value="full-time" {{ old('employment_type') === 'full-time' ? 'selected' : '' }}>Полная</option>
                    </select>
                </div>
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">SKILLS (через запятую)</label>
                <input name="skills" value="{{ old('skills') }}"
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                       placeholder="React, Node.js, PostgreSQL...">
            </div>
            <button type="submit"
                    class="px-6 py-2 rounded-lg bg-c-accent text-c-bg text-sm font-bold hover:shadow-[0_0_20px_rgba(0,212,255,.4)] transition-all">
                Опубликовать
            </button>
        </form>
    </div>
</section>

<section id="company-profile" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        Профиль компании
    </h2>
    <div class="rounded-xl border border-c-border-glow p-6 surface-card" >
        <form method="POST" action="{{ route('employer.company.update') }}" class="space-y-4">
            @csrf @method('PATCH')
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">COMPANY_NAME</label>
                    <input name="name" value="{{ old('name', $company->name ?? '') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                    @error('name')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">CITY</label>
                    <input name="city" value="{{ old('city', $company->city ?? '') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                </div>
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">DESCRIPTION</label>
                <textarea name="description" rows="3"
                          class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all resize-none">{{ old('description', $company->description ?? '') }}</textarea>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">WEBSITE</label>
                    <input name="website" type="url" value="{{ old('website', $company->website ?? '') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">CONTACT_EMAIL</label>
                    <input name="contact_email" type="email" value="{{ old('contact_email', $company->contact_email ?? '') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                </div>
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">VIDEO_URL (презентация офиса)</label>
                <input name="video_url" type="url" value="{{ old('video_url', $company->video_url ?? '') }}"
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                       placeholder="https://youtube.com/watch?v=...">
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">VK</label>
                    <input name="social_vk" value="{{ old('social_vk', ($company->social_links ?? [])['vk'] ?? '') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                           placeholder="https://vk.com/...">
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">TELEGRAM</label>
                    <input name="social_tg" value="{{ old('social_tg', ($company->social_links ?? [])['tg'] ?? '') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                           placeholder="https://t.me/...">
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">HH.RU</label>
                    <input name="social_hh" value="{{ old('social_hh', ($company->social_links ?? [])['hh'] ?? '') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                           placeholder="https://hh.ru/employer/...">
                </div>
            </div>
            <button type="submit"
                    class="px-6 py-2 rounded-lg bg-c-primary text-c-text text-sm font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,.4)] transition-all">
                Сохранить профиль
            </button>
        </form>
    </div>
</section>

<section id="verification" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        Trust Center
    </h2>

    @php
        $trustScore = 0;
        if ($company->inn) $trustScore += 25;
        if ($company->domain) $trustScore += 15;
        if ($company->docs_submitted) $trustScore += 25;
        if (($company->status ?? '') === 'verified') $trustScore += 35;
        if ($company->website) $trustScore += 5;
        if ($company->contact_email) $trustScore += 5;
    @endphp
    <div class="rounded-xl border border-c-border-glow p-5 mb-4 surface-card" >
        <div class="flex items-center justify-between mb-3">
            <span class="font-mono text-xs text-c-text-3">[TRUST_SCORE]</span>
            <span class="font-mono text-sm font-bold {{ $trustScore >= 80 ? 'text-c-accent-green' : ($trustScore >= 40 ? 'text-c-warning' : 'text-c-danger') }}">{{ $trustScore }}%</span>
        </div>
        <div class="w-full h-2 rounded-full bg-c-bg-2 overflow-hidden">
            <div class="h-full rounded-full transition-all duration-500 {{ $trustScore >= 80 ? 'bg-c-accent-green' : ($trustScore >= 40 ? 'bg-c-warning' : 'bg-c-danger') }}" style="width:{{ $trustScore }}%"></div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 font-mono text-[10px]">
            <div class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full {{ $company->inn ? 'bg-c-accent-green' : 'bg-c-text-3/30' }}"></span>
                <span class="text-c-text-3">ИНН</span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full {{ $company->domain ? 'bg-c-accent-green' : 'bg-c-text-3/30' }}"></span>
                <span class="text-c-text-3">Домен</span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full {{ $company->docs_submitted ? 'bg-c-accent-green' : 'bg-c-text-3/30' }}"></span>
                <span class="text-c-text-3">Документы</span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full {{ ($company->status ?? '') === 'verified' ? 'bg-c-accent-green' : 'bg-c-text-3/30' }}"></span>
                <span class="text-c-text-3">Верификация</span>
            </div>
        </div>
    </div>

    <div class="rounded-xl border border-c-border-glow p-6 surface-card" >
        @if(($company->status ?? '') === 'verified')
            <div class="flex items-center gap-3 p-4 rounded-lg border border-c-accent-green/25 bg-c-accent-green/5">
                <svg class="w-6 h-6 text-c-accent-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                <div>
                    <div class="text-sm font-bold text-c-accent-green">Компания верифицирована</div>
                    <div class="text-xs text-c-text-3 font-mono mt-0.5">[INN]: {{ $company->inn }} · [DOMAIN]: {{ $company->domain ?? '—' }}</div>
                </div>
            </div>
        @elseif($company->docs_submitted ?? false)
            <div class="flex items-center gap-3 p-4 rounded-lg border border-c-warning/25 bg-c-warning/5 mb-4">
                <svg class="w-6 h-6 text-c-warning animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                <div>
                    <div class="text-sm font-bold text-c-warning">Заявка на проверке</div>
                    <div class="text-xs text-c-text-3 font-mono mt-0.5">Куратор рассмотрит документы в ближайшее время</div>
                </div>
            </div>
            @if($company->status === 'rejected')
                <div class="flex items-center gap-3 p-4 rounded-lg border border-c-danger/25 bg-c-danger/5">
                    <svg class="w-5 h-5 text-c-danger" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                    <div class="text-sm text-c-danger">Заявка отклонена. Проверьте данные и подайте повторно.</div>
                </div>
            @endif
        @else
            <div class="font-mono text-xs text-c-text-3 mb-5">[TRUST_CENTER]: Для публикации вакансий необходима верификация. Заполните все поля для максимального Trust Score.</div>
            <form method="POST" action="{{ route('employer.company.verify') }}" enctype="multipart/form-data" class="space-y-4">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-mono text-c-text-3 mb-1">INN (12 цифр)</label>
                        <input name="inn" value="{{ old('inn', $company->inn ?? '') }}" required maxlength="12" minlength="12" pattern="[0-9]{12}"
                               class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                               placeholder="123456789012">
                        @error('inn')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                    </div>
                    <div>
                        <label class="block text-xs font-mono text-c-text-3 mb-1">COMPANY_DOMAIN</label>
                        <input name="domain" value="{{ old('domain', $company->domain ?? '') }}" placeholder="example.com"
                               class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                        @error('domain')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">DOCUMENTS (PDF, JPG, PNG — макс 10MB)</label>
                    <input type="file" name="docs" accept=".pdf,.jpg,.jpeg,.png" required
                           class="text-sm text-c-text-2 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-c-border-glow file:bg-c-bg-2 file:text-c-text-2 file:text-xs file:font-mono file:cursor-pointer hover:file:border-c-accent/40 transition-all">
                    @error('docs')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <button type="submit"
                        class="px-6 py-2 rounded-lg bg-c-warning text-c-bg text-sm font-bold hover:shadow-[0_0_20px_rgba(255,165,2,.4)] transition-all">
                    Отправить на верификацию
                </button>
            </form>
        @endif
    </div>
</section>
@endsection

@push('scripts')
<script>
function seekerPicker() {
    return {
        open: false,
        search: '',
        selectedId: '',
        selectedLabel: '',
        all: @json($seekers),
        filtered: [],
        init() {
            this.filtered = this.all;
        },
        filter() {
            const q = this.search.toLowerCase();
            this.filtered = q
                ? this.all.filter(s =>
                    (s.name || '').toLowerCase().includes(q) ||
                    (s.surname || '').toLowerCase().includes(q) ||
                    (s.university || '').toLowerCase().includes(q))
                : this.all;
        },
        select(s) {
            this.selectedId = s.id;
            this.selectedLabel = `${s.name} ${s.surname || ''} — ${s.university || 'no uni'}`;
            this.open = false;
            this.search = '';
            this.filtered = this.all;
        }
    };
}
</script>
@endpush
