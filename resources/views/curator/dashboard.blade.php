{{-- Curator Dashboard --}}
@extends('layouts.dashboard')
@section('title', 'Личный кабинет куратора')

@section('sidebar-nav')
    <a href="#verification" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent-green/5 hover:text-c-accent-green transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        Верификация
    </a>
    <a href="#moderation" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        Модерация
    </a>
    <a href="#companies" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
        Компании
    </a>
    <a href="#users" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        Пользователи
    </a>
    <a href="#appearance" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        Оформление
    </a>
    <a href="#tags" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3H4a1 1 0 0 0-1 1v5.59A2 2 0 0 0 3.83 11l9.58 9.59a2 2 0 0 0 2.83 0l4.35-4.35a2 2 0 0 0 0-2.83Z"/><circle cx="6.5" cy="6.5" r=".5" fill="currentColor"/></svg>
        Теги
    </a>
    @if(auth()->user()->isHeadCurator())
    <a href="#staff" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
        Добавить куратора
    </a>
    @endif
    <a href="{{ route('curator.logs') }}" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
        Системные логи
    </a>
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: CURATOR_DASHBOARD — ADMIN_PANEL
</div>
<h1 class="font-display text-2xl font-bold mb-8">Личный кабинет</h1>

{{-- Stats --}}
@php
    $pending = $pendingOpportunities->where('status', 'pending')->count();
    $pendingCompanies = $companies->where('status', 'pending')->count();
    $totalUsers = $users->count();
    $bannedUsers = $users->where('is_banned', true)->count();
@endphp
<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
    <div class="rounded-xl border border-c-border-glow p-4 surface-card" >
        <div class="font-mono text-2xl font-bold text-c-warning">{{ $pending }}</div>
        <div class="text-xs text-c-text-3 mt-1">На модерации</div>
    </div>
    <div class="rounded-xl border border-c-border-glow p-4 surface-card" >
        <div class="font-mono text-2xl font-bold text-c-primary">{{ $pendingCompanies }}</div>
        <div class="text-xs text-c-text-3 mt-1">Компании (ожид.)</div>
    </div>
    <div class="rounded-xl border border-c-border-glow p-4 surface-card" >
        <div class="font-mono text-2xl font-bold text-c-accent">{{ $totalUsers }}</div>
        <div class="text-xs text-c-text-3 mt-1">Пользователей</div>
    </div>
    <div class="rounded-xl border border-c-border-glow p-4 surface-card" >
        <div class="font-mono text-2xl font-bold text-c-danger">{{ $bannedUsers }}</div>
        <div class="text-xs text-c-text-3 mt-1">Заблокировано</div>
    </div>
</div>

@include('partials.theme-settings', ['themeSectionId' => 'appearance', 'themeWrapperClass' => 'space-y-4 mb-10'])

<section id="verification" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-accent-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        Очередь верификации
        @php $verQueue = $companies->where('docs_submitted', true)->where('status', 'pending'); @endphp
        @if($verQueue->count())
            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono border border-c-warning/30 bg-c-warning/10 text-c-warning">{{ $verQueue->count() }}</span>
        @endif
    </h2>
    @forelse($verQueue as $vc)
        @php
            $trustScore = 0;
            $trustItems = [];
            if ($vc->inn) { $trustScore += 20; $trustItems[] = ['ИНН заполнен', true]; } else { $trustItems[] = ['ИНН заполнен', false]; }
            if ($vc->domain) { $trustScore += 15; $trustItems[] = ['Домен указан', true]; } else { $trustItems[] = ['Домен указан', false]; }
            if ($vc->docs_submitted) { $trustScore += 20; $trustItems[] = ['Документы загружены', true]; } else { $trustItems[] = ['Документы загружены', false]; }
            if ($vc->website) { $trustScore += 15; $trustItems[] = ['Сайт компании', true]; } else { $trustItems[] = ['Сайт компании', false]; }
            if ($vc->contact_email) { $trustScore += 15; $trustItems[] = ['Контактный email', true]; } else { $trustItems[] = ['Контактный email', false]; }
            if ($vc->description) { $trustScore += 15; $trustItems[] = ['Описание заполнено', true]; } else { $trustItems[] = ['Описание заполнено', false]; }
            $barColor = $trustScore >= 80 ? 'bg-c-accent-green' : ($trustScore >= 40 ? 'bg-c-warning' : 'bg-c-danger');
        @endphp
        <div class="rounded-xl border border-c-border-glow p-5 mb-3 surface-card" >
            <div class="flex items-start justify-between gap-4">
                {{-- Company info --}}
                <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-3 mb-3">
                        <span class="w-9 h-9 rounded-lg bg-c-primary/20 border border-c-primary/30 flex items-center justify-center font-mono text-xs font-bold text-c-text">
                            {{ $vc->logo_letter }}
                        </span>
                        <div>
                            <div class="text-sm font-semibold text-c-text">{{ $vc->name }}</div>
                            <div class="text-xs text-c-text-3">{{ $vc->city ?? '—' }} · Создана {{ $vc->created_at->diffForHumans() }}</div>
                        </div>
                    </div>

                    {{-- Details grid --}}
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3 font-mono text-xs">
                        <div>
                            <span class="text-c-text-3">INN:</span>
                            <span class="text-c-text ml-1">{{ $vc->inn ?? '—' }}</span>
                        </div>
                        <div>
                            <span class="text-c-text-3">Domain:</span>
                            <span class="text-c-accent ml-1">{{ $vc->domain ?? '—' }}</span>
                        </div>
                        <div>
                            <span class="text-c-text-3">Email:</span>
                            <span class="text-c-text-2 ml-1">{{ $vc->contact_email ?? '—' }}</span>
                        </div>
                        <div>
                            <span class="text-c-text-3">Website:</span>
                            @if($vc->website)
                                <a href="{{ $vc->website }}" target="_blank" rel="noopener" class="text-c-accent ml-1 hover:underline">{{ parse_url($vc->website, PHP_URL_HOST) }}</a>
                            @else
                                <span class="text-c-text-3 ml-1">—</span>
                            @endif
                        </div>
                    </div>

                    <div class="flex items-center gap-3">
                        <span class="text-[10px] font-mono text-c-text-3 w-20">TRUST: {{ $trustScore }}%</span>
                        <div class="flex-1 h-2 rounded-full bg-c-bg-2 overflow-hidden">
                            <div class="{{ $barColor }} h-full rounded-full transition-all" style="width:{{ $trustScore }}%"></div>
                        </div>
                        <div class="flex gap-1">
                            @foreach($trustItems as $ti)
                                <span class="w-2 h-2 rounded-full {{ $ti[1] ? 'bg-c-accent-green' : 'bg-c-text-3/30' }}" title="{{ $ti[0] }}"></span>
                            @endforeach
                        </div>
                    </div>

                    @if($vc->verification_docs_path)
                        <a href="{{ asset('storage/' . $vc->verification_docs_path) }}" target="_blank" class="inline-flex items-center gap-1.5 mt-3 text-xs font-mono text-c-accent hover:underline">
                            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                            Просмотреть документы
                        </a>
                    @endif
                </div>

                <div class="flex flex-col gap-2 flex-shrink-0" x-data="{ done: false, result: '' }">
                    <template x-if="!done">
                        <div class="flex flex-col gap-2">
                            <button @click="
                                fetch('{{ route('curator.company.verify', $vc->id) }}', {
                                    method: 'PATCH', headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json' }
                                }).then(r => r.json()).then(d => { done = true; result = 'verified'; })
                            " class="w-full px-4 py-2 text-xs font-mono rounded-lg border border-c-accent-green/40 text-c-accent-green hover:bg-c-accent-green/10 transition-all flex items-center gap-1.5">
                                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                                Верифицировать
                            </button>
                            <button @click="
                                fetch('{{ route('curator.company.reject', $vc->id) }}', {
                                    method: 'PATCH', headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json' }
                                }).then(r => r.json()).then(d => { done = true; result = 'rejected'; })
                            " class="w-full px-4 py-2 text-xs font-mono rounded-lg border border-c-danger/40 text-c-danger hover:bg-c-danger/10 transition-all flex items-center gap-1.5">
                                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                Отклонить
                            </button>
                        </div>
                    </template>
                    <template x-if="done">
                        <span class="px-3 py-1.5 text-xs font-mono rounded-lg border"
                              :class="result === 'verified' ? 'border-c-accent-green/30 text-c-accent-green bg-c-accent-green/10' : 'border-c-danger/30 text-c-danger bg-c-danger/10'"
                              x-text="result === 'verified' ? 'VERIFIED' : 'REJECTED'"></span>
                    </template>
                </div>
            </div>
        </div>
    @empty
        <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg">
            [EMPTY]: Нет компаний на верификации
        </div>
    @endforelse
</section>

<section id="moderation" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        Очередь модерации
    </h2>
    @forelse($pendingOpportunities as $opp)
        <div class="flex items-start justify-between px-4 py-4 mb-2 rounded-lg border {{ $opp->status === 'pending' ? 'border-c-warning/25' : 'border-c-border-glow' }} surface-card"
             
             x-data="{ oppStatus: '{{ $opp->status }}', removed: false }" x-show="!removed" x-transition>
            <div class="flex-1 min-w-0 mr-4">
                <div class="flex items-center gap-2 mb-1">
                    <a href="{{ route('vacancy.show', $opp->id) }}" class="text-sm font-semibold text-c-text hover:text-c-accent transition-colors">
                        {{ $opp->title }}
                    </a>
                    @php
                        $statusMap = [
                            'pending'  => ['text-c-warning border-c-warning/30 bg-c-warning/10', 'PENDING'],
                            'active'   => ['text-c-accent-green border-c-accent-green/30 bg-c-accent-green/10', 'ACTIVE'],
                            'rejected' => ['text-c-danger border-c-danger/30 bg-c-danger/10', 'REJECTED'],
                            'draft'    => ['text-c-text-3 border-c-text-3/30 bg-c-text-3/10', 'DRAFT'],
                        ];
                    @endphp
                    <template x-if="oppStatus === 'pending'"><span class="px-2 py-0.5 rounded-full text-[10px] font-mono border text-c-warning border-c-warning/30 bg-c-warning/10">PENDING</span></template>
                    <template x-if="oppStatus === 'active'"><span class="px-2 py-0.5 rounded-full text-[10px] font-mono border text-c-accent-green border-c-accent-green/30 bg-c-accent-green/10">ACTIVE</span></template>
                    <template x-if="oppStatus === 'rejected'"><span class="px-2 py-0.5 rounded-full text-[10px] font-mono border text-c-danger border-c-danger/30 bg-c-danger/10">REJECTED</span></template>
                    <template x-if="oppStatus === 'draft'"><span class="px-2 py-0.5 rounded-full text-[10px] font-mono border text-c-text-3 border-c-text-3/30 bg-c-text-3/10">DRAFT</span></template>
                </div>
                <div class="text-xs text-c-text-3">
                    {{ $opp->company->name ?? '—' }} · {{ $opp->type }} · {{ $opp->created_at->diffForHumans() }}
                </div>
                @if($opp->description)
                    <p class="text-xs text-c-text-2 mt-1 line-clamp-2">{{ $opp->description }}</p>
                @endif
            </div>
            <div class="flex gap-2 flex-shrink-0">
                <template x-if="oppStatus === 'pending'">
                    <div class="flex gap-2">
                        <button @click="
                            fetch('{{ route('curator.opportunity.approve', $opp->id) }}', {
                                method: 'PATCH', headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json' }
                            }).then(r => r.json()).then(d => { oppStatus = d.status; })
                        " class="px-3 py-1.5 text-xs font-mono rounded-lg border border-c-accent-green/40 text-c-accent-green hover:bg-c-accent-green/10 transition-all">
                            <svg class="w-3 h-3 inline mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                            Одобрить
                        </button>
                        <button @click="
                            fetch('{{ route('curator.opportunity.reject', $opp->id) }}', {
                                method: 'PATCH', headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json' }
                            }).then(r => r.json()).then(d => { oppStatus = d.status; })
                        " class="px-3 py-1.5 text-xs font-mono rounded-lg border border-c-danger/40 text-c-danger hover:bg-c-danger/10 transition-all">
                            <svg class="w-3 h-3 inline mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                            Отклонить
                        </button>
                    </div>
                </template>
                <button @click="if(confirm('Удалить вакансию навсегда?')) fetch('{{ route('curator.opportunity.destroy', $opp->id) }}', {
                    method: 'DELETE', headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json' }
                }).then(r => r.json()).then(() => { removed = true; })"
                    class="px-3 py-1.5 text-xs font-mono rounded-lg border border-c-text-3/30 text-c-text-3 hover:border-c-danger/40 hover:text-c-danger hover:bg-c-danger/10 transition-all">
                    <svg class="w-3 h-3 inline mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                    Удалить
                </button>
            </div>
        </div>
    @empty
        <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg">
            [EMPTY]: Нет вакансий на модерации
        </div>
    @endforelse
</section>

<section id="companies" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
        Компании
    </h2>
    <div class="overflow-x-auto">
        <table class="w-full text-sm">
            <thead>
                <tr class="font-mono text-xs text-c-text-3 border-b border-c-border-glow">
                    <th class="text-left py-2 px-3">ID</th>
                    <th class="text-left py-2 px-3">Название</th>
                    <th class="text-left py-2 px-3">ИНН</th>
                    <th class="text-left py-2 px-3">Город</th>
                    <th class="text-left py-2 px-3">Статус</th>
                    <th class="text-right py-2 px-3">Действия</th>
                </tr>
            </thead>
            <tbody>
                @foreach($companies as $c)
                    <tr class="border-b border-c-border-glow/50 hover:bg-c-accent/3 transition-colors">
                        <td class="py-2.5 px-3 font-mono text-c-text-3">{{ $c->id }}</td>
                        <td class="py-2.5 px-3">
                            <div class="flex items-center gap-2">
                                <span class="w-7 h-7 rounded-lg bg-c-primary/20 border border-c-primary/30 flex items-center justify-center font-mono text-[10px] font-bold text-c-text">
                                    {{ $c->logo_letter }}
                                </span>
                                {{ $c->name }}
                            </div>
                        </td>
                        <td class="py-2.5 px-3 font-mono text-c-text-3">{{ $c->inn ?? '—' }}</td>
                        <td class="py-2.5 px-3 text-c-text-2">{{ $c->city ?? '—' }}</td>
                        <td class="py-2.5 px-3">
                            @php
                                $csMap = [
                                    'verified' => 'text-c-accent-green border-c-accent-green/30 bg-c-accent-green/10',
                                    'pending'  => 'text-c-warning border-c-warning/30 bg-c-warning/10',
                                    'rejected' => 'text-c-danger border-c-danger/30 bg-c-danger/10',
                                ];
                            @endphp
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono border {{ $csMap[$c->status] ?? 'text-c-text-3' }}">
                                {{ strtoupper($c->status ?? 'unknown') }}
                            </span>
                        </td>
                        <td class="py-2.5 px-3 text-right" x-data="{ cStatus: '{{ $c->status }}' }">
                            @if($c->verification_docs_path)
                                <a href="{{ asset('storage/' . $c->verification_docs_path) }}" target="_blank" class="text-xs font-mono text-c-accent hover:underline mr-2" title="Документы">
                                    <svg class="w-3.5 h-3.5 inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                                    Docs
                                </a>
                            @endif
                            <template x-if="cStatus !== 'verified'">
                                <button @click="fetch('{{ route('curator.company.verify', $c->id) }}', {
                                    method: 'PATCH', headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json' }
                                }).then(r=>r.json()).then(d=>{cStatus=d.status})" class="text-xs font-mono text-c-accent-green hover:text-c-accent-green/80 transition-colors mr-2">Верифицировать</button>
                            </template>
                            <template x-if="cStatus !== 'rejected'">
                                <button @click="fetch('{{ route('curator.company.reject', $c->id) }}', {
                                    method: 'PATCH', headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json' }
                                }).then(r=>r.json()).then(d=>{cStatus=d.status})" class="text-xs font-mono text-c-danger/70 hover:text-c-danger transition-colors">Отклонить</button>
                            </template>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>
</section>

<section id="users" class="mb-10" x-data="userTable()">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
        Пользователи
    </h2>
    {{-- Search + Sort --}}
    <div class="flex flex-col sm:flex-row gap-3 mb-4">
        <div class="relative flex-1">
            <input x-model="search" type="text" placeholder="Поиск по имени, email, ID..."
                   class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text placeholder:text-c-text-3 font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
        </div>
        <select x-model="sortBy" class="rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-xs text-c-text font-mono focus:border-c-accent transition-all">
            <option value="id-desc">ID ↓ (новые)</option>
            <option value="id-asc">ID ↑ (старые)</option>
            <option value="name-asc">Имя А→Я</option>
            <option value="name-desc">Имя Я→А</option>
        </select>
        <select x-model="filterRole" class="rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-xs text-c-text font-mono focus:border-c-accent transition-all">
            <option value="">Все роли</option>
            <option value="seeker">Студенты</option>
            <option value="employer">Работодатели</option>
            <option value="curator">Кураторы</option>
        </select>
    </div>
    <div class="overflow-x-auto">
        <table class="w-full text-sm">
            <thead>
                <tr class="font-mono text-xs text-c-text-3 border-b border-c-border-glow">
                    <th class="text-left py-2 px-3">ID</th>
                    <th class="text-left py-2 px-3">Имя</th>
                    <th class="text-left py-2 px-3">Email</th>
                    <th class="text-left py-2 px-3">Роль</th>
                    <th class="text-left py-2 px-3">Статус</th>
                    <th class="text-right py-2 px-3">Действия</th>
                </tr>
            </thead>
            <tbody>
                <template x-for="u in filteredUsers" :key="u.id">
                    <tr class="border-b border-c-border-glow/50 hover:bg-c-accent/3 transition-colors">
                        <td class="py-2.5 px-3 font-mono text-c-text-3" x-text="u.id"></td>
                        <td class="py-2.5 px-3" x-text="u.name + ' ' + (u.surname || '')"></td>
                        <td class="py-2.5 px-3 font-mono text-xs text-c-text-2" x-text="u.email"></td>
                        <td class="py-2.5 px-3">
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono border"
                                  :class="u.role === 'seeker' ? 'text-c-accent border-c-accent/30 bg-c-accent/10' : u.role === 'employer' ? 'text-c-primary border-c-primary/30 bg-c-primary/10' : 'text-c-warning border-c-warning/30 bg-c-warning/10'"
                                  x-text="u.role.toUpperCase()"></span>
                        </td>
                        <td class="py-2.5 px-3">
                            <span class="font-mono text-xs" :class="u.is_banned ? 'text-c-danger' : 'text-c-accent-green'" x-text="u.is_banned ? '[BANNED]' : '[ACTIVE]'"></span>
                        </td>
                        <td class="py-2.5 px-3 text-right">
                            <template x-if="u.id !== {{ auth()->id() }}">
                                <button @click="toggleBan(u)" class="text-xs font-mono transition-colors"
                                        :class="u.is_banned ? 'text-c-accent-green hover:text-c-accent-green/80' : 'text-c-danger/70 hover:text-c-danger'"
                                        x-text="u.is_banned ? 'Разбанить' : 'Заблокировать'"></button>
                            </template>
                        </td>
                    </tr>
                </template>
            </tbody>
        </table>
    </div>
    <div x-show="filteredUsers.length === 0" class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg mt-2">
        [EMPTY]: Не найдено
    </div>
</section>

<section id="tags" class="mb-10">
    <div class="flex items-center justify-between mb-4 gap-4">
        <h2 class="font-display text-lg font-bold flex items-center gap-2">
            <svg class="w-5 h-5 text-c-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3H4a1 1 0 0 0-1 1v5.59A2 2 0 0 0 3.83 11l9.58 9.59a2 2 0 0 0 2.83 0l4.35-4.35a2 2 0 0 0 0-2.83Z"/><circle cx="6.5" cy="6.5" r=".5" fill="currentColor"/></svg>
            Глобальные теги
        </h2>
        <span class="text-xs font-mono text-c-text-3">Общие теги для фильтров, навыков и вакансий</span>
    </div>

    <div class="rounded-xl border border-c-border-glow p-6 surface-card mb-4">
        <form method="POST" action="{{ route('curator.tags.store') }}" class="grid grid-cols-1 md:grid-cols-[1fr_220px_auto] gap-4 items-end">
            @csrf
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">NAME</label>
                <input name="name" value="{{ old('name') }}" required
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                @error('name')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
            </div>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">CATEGORY</label>
                <input name="category" value="{{ old('category') }}" list="tag-categories" required
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                <datalist id="tag-categories">
                    @foreach($tags->keys() as $category)
                        <option value="{{ $category }}"></option>
                    @endforeach
                </datalist>
                @error('category')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
            </div>
            <button type="submit" class="px-5 py-2.5 rounded-lg bg-c-primary text-white text-sm font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,.4)] transition-all">
                Добавить тег
            </button>
        </form>
    </div>

    <div class="space-y-4">
        @forelse($tags as $category => $catTags)
            <div class="rounded-xl border border-c-border-glow p-5 surface-card">
                <div class="font-mono text-xs text-c-accent mb-3">[{{ strtoupper($category) }}]</div>
                <div class="flex flex-wrap gap-2">
                    @foreach($catTags as $tag)
                        <form method="POST" action="{{ route('curator.tags.destroy', $tag->id) }}" onsubmit="return confirm('Удалить тег «{{ $tag->name }}»? Он будет убран из вакансий и навыков пользователей.');">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-c-border-glow text-xs font-mono text-c-text-2 hover:text-c-danger hover:border-c-danger/40 hover:bg-c-danger/10 transition-all">
                                <span>{{ $tag->name }}</span>
                                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                            </button>
                        </form>
                    @endforeach
                </div>
            </div>
        @empty
            <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg">
                [EMPTY]: Тегов пока нет
            </div>
        @endforelse
    </div>
</section>

@if(auth()->user()->isHeadCurator())
<section id="staff" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-accent-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
        Создать куратора
    </h2>
    <div class="rounded-xl border border-c-border-glow p-6 surface-card" >
        <form method="POST" action="{{ route('curator.staff.store') }}" class="space-y-4">
            @csrf
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">NAME</label>
                    <input name="name" value="{{ old('name') }}" required
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                    @error('name')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">EMAIL</label>
                    <input name="email" type="email" value="{{ old('email') }}" required
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                    @error('email')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">PASSWORD</label>
                    <input name="password" type="password" required
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                    @error('password')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
            </div>
            <button type="submit" class="px-6 py-2 rounded-lg bg-c-primary text-c-text text-sm font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,.4)] transition-all">
                Создать
            </button>
        </form>
    </div>
</section>
@endif

<section id="logs" class="mb-10">
    <div class="flex items-center justify-between mb-4">
        <h2 class="font-display text-lg font-bold flex items-center gap-2">
            <svg class="w-5 h-5 text-c-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
            Системные логи
        </h2>
        <a href="{{ route('curator.logs') }}" class="text-xs font-mono text-c-accent hover:underline">Все логи →</a>
    </div>
    <div class="rounded-xl border border-c-border-glow overflow-hidden surface-card-solid" >
        <div class="flex items-center gap-1.5 px-4 py-2 border-b border-c-border-glow">
            <span class="w-2.5 h-2.5 rounded-full bg-c-danger"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-c-warning"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-c-accent-green"></span>
            <span class="text-[10px] font-mono text-c-text-3 ml-2">system.log</span>
        </div>
        <div class="p-4 max-h-64 overflow-y-auto font-mono text-xs space-y-1">
            @forelse($recentLogs as $log)
                <div class="flex items-start gap-2">
                    <span class="text-c-text-3 flex-shrink-0">{{ $log->created_at->format('H:i:s') }}</span>
                    @php
                        $typeColors = ['SYS'=>'text-c-accent','MOD'=>'text-c-warning','NET'=>'text-c-accent-green','AUTH'=>'text-c-primary'];
                    @endphp
                    <span class="{{ $typeColors[$log->type] ?? 'text-c-text-3' }} flex-shrink-0">[{{ $log->type }}]:</span>
                    <span class="text-c-text-2">{{ $log->message }}</span>
                    @if($log->user)
                        <span class="text-c-text-3 ml-auto flex-shrink-0">— {{ $log->user->name }}</span>
                    @endif
                </div>
            @empty
                <div class="text-c-text-3">[EMPTY]: Нет записей</div>
            @endforelse
        </div>
    </div>
</section>
@endsection

@php
$userDataList = $users->map(fn($u) => [
    'id' => $u->id,
    'name' => $u->name,
    'surname' => $u->surname ?? '',
    'email' => $u->email,
    'role' => $u->role,
    'is_banned' => (bool)$u->is_banned
])->toArray();
@endphp

@push('scripts')
<script>
function userTable() {
    const userData = @json($userDataList);
    return {
        search: '',
        sortBy: 'id-desc',
        filterRole: '',
        users: userData,
        get filteredUsers() {
            let list = [...this.users];
            if (this.filterRole) list = list.filter(u => u.role === this.filterRole);
            if (this.search.trim()) {
                const q = this.search.trim().toLowerCase();
                list = list.filter(u => String(u.id).includes(q) || u.name.toLowerCase().includes(q) || (u.surname||'').toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
            }
            const [key, dir] = this.sortBy.split('-');
            list.sort((a, b) => {
                let va = key === 'id' ? a.id : (a.name + ' ' + (a.surname||'')).toLowerCase();
                let vb = key === 'id' ? b.id : (b.name + ' ' + (b.surname||'')).toLowerCase();
                if (va < vb) return dir === 'asc' ? -1 : 1;
                if (va > vb) return dir === 'asc' ? 1 : -1;
                return 0;
            });
            return list;
        },
        async toggleBan(u) {
            const r = await fetch('/curator/user/' + u.id + '/ban', {
                method: 'PATCH',
                headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json' }
            });
            if (r.ok) { const d = await r.json(); u.is_banned = d.is_banned; }
        }
    };
}
</script>
@endpush
