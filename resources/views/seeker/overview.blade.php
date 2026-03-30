@extends('layouts.dashboard')
@section('title', 'Личный кабинет — Студент')

@section('sidebar-nav')
    @include('seeker._sidebar')
@endsection

@section('dashboard-content')
{{-- SYS header --}}
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: SEEKER_DASHBOARD — [UID]: {{ $user->id }}
</div>
<h1 class="font-display text-2xl font-bold mb-8">Личный кабинет</h1>

{{-- Stats --}}
<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
    @php
        $stats = [
            ['label' => 'Отклики', 'value' => $applicationsCount, 'color' => 'c-primary'],
            ['label' => 'Приглашения', 'value' => $invitationsCount, 'color' => 'c-accent'],
            ['label' => 'Избранное', 'value' => $favouritesCount, 'color' => 'c-accent-green'],
            ['label' => 'Контакты', 'value' => $connectionsCount, 'color' => 'c-warning'],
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

@if($recommendations->count())
<section class="mb-10">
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

{{-- ══ Smart Recommendations ══════════════════════════════════════════════════ --}}
@if($smartOpps->count())
<section class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
        </svg>
        Рекомендуется для вас
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        @foreach($smartOpps as $item)
            @php $opp = $item['opp']; $score = $item['score']; @endphp
            <a href="{{ route('vacancy.show', $opp->id) }}"
               class="block rounded-xl border border-c-border-glow p-4 surface-card hover:border-c-primary/40 transition-all group">
                <div class="flex items-start justify-between gap-2 mb-2">
                    <div class="flex-1 min-w-0">
                        <div class="text-sm font-bold text-c-text group-hover:text-c-primary transition-colors truncate">{{ $opp->title }}</div>
                        <div class="text-xs text-c-text-3 mt-0.5">{{ $opp->company->name ?? '' }}</div>
                    </div>
                    <span class="flex-shrink-0 font-mono text-xs font-bold px-2 py-0.5 rounded-full border
                        {{ $score >= 80 ? 'text-c-accent-green border-c-accent-green/30 bg-c-accent-green/10' : ($score >= 50 ? 'text-c-warning border-c-warning/30 bg-c-warning/10' : 'text-c-primary border-c-primary/30 bg-c-primary/10') }}">
                        {{ $score }}%
                    </span>
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                    @php $typeColors = ['vacancy'=>'text-c-primary','internship'=>'text-c-accent-green','event'=>'text-c-warning']; $typeLabels = ['vacancy'=>'Вакансия','internship'=>'Стажировка','event'=>'Событие']; @endphp
                    <span class="text-[10px] font-mono {{ $typeColors[$opp->type] ?? 'text-c-text-3' }}">{{ $typeLabels[$opp->type] ?? $opp->type }}</span>
                    @if($opp->city_label)
                        <span class="text-[10px] font-mono text-c-text-3">· {{ $opp->city_label }}</span>
                    @endif
                    @if($opp->salary_min)
                        <span class="text-[10px] font-mono text-c-accent ml-auto">{{ number_format($opp->salary_min, 0, '', ' ') }} ₽</span>
                    @endif
                </div>
            </a>
        @endforeach
    </div>
</section>
@endif

{{-- ══ Event Calendar ══════════════════════════════════════════════════════════ --}}
@if($upcomingEvents->count())
<section class="mb-10">

    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        Ближайшие события
    </h2>
    <div class="space-y-4">
        @foreach($upcomingEvents as $event)
            <a href="{{ route('vacancy.show', $event->id) }}"
               class="flex items-center gap-4 px-4 py-3 rounded-xl border border-c-warning/20 hover:border-c-warning/40 transition-all group"
               style="background:rgba(255,184,77,.04);">
                <div class="flex-shrink-0 w-12 text-center">
                    <div class="font-mono text-lg font-bold text-c-warning leading-none">{{ $event->event_date->format('d') }}</div>
                    <div class="font-mono text-[10px] text-c-warning/60 uppercase">{{ $event->event_date->translatedFormat('M') }}</div>
                </div>
                <div class="w-px h-8 bg-c-warning/20 flex-shrink-0"></div>
                <div class="flex-1 min-w-0">
                    <div class="text-sm font-semibold text-c-text group-hover:text-c-warning transition-colors truncate">{{ $event->title }}</div>
                    <div class="text-xs text-c-text-3 mt-0.5">{{ $event->company->name ?? '' }}{{ $event->city_label ? ' · ' . $event->city_label : '' }}</div>
                </div>
                <div class="flex-shrink-0 font-mono text-xs text-c-warning/60">
                    {{ \Carbon\Carbon::parse($event->event_date)->diffForHumans() }}
                </div>
            </a>
        @endforeach
    </div>
</section>
@endif

<section class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
        Системный терминал
    </h2>
    <div class="rounded-xl border border-c-border-glow overflow-hidden surface-card-solid" >
        <div class="flex items-center gap-2 px-4 py-2 border-b border-c-border-glow bg-c-bg-2/50">
            <span class="w-2.5 h-2.5 rounded-full bg-c-danger"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-c-warning"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-c-accent-green"></span>
            <span class="font-mono text-[.65rem] text-c-text-3 ml-2">tramplin@sys ~ log --tail 20</span>
        </div>
        <div class="p-4 font-mono text-xs max-h-64 overflow-y-auto space-y-1 custom-scrollbar">
            @forelse($logs as $log)
                <div class="flex gap-3">
                    <span class="text-c-text-3 flex-shrink-0">{{ $log->created_at->format('H:i:s') }}</span>
                    <span class="@switch($log->level) @case('INFO') text-c-accent @break @case('WARN') text-c-warning @break @case('NET') text-c-primary @break @case('ERROR') text-c-danger @break @default text-c-text-2 @endswitch flex-shrink-0">[{{ $log->level }}]</span>
                    <span class="text-c-text-2">{{ $log->message }}</span>
                </div>
            @empty
                <div class="text-c-text-3">$ awaiting system events...</div>
            @endforelse
            <div class="text-c-accent-green animate-pulse mt-2">$ _</div>
        </div>
    </div>
</section>
@endsection
