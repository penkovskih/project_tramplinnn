@extends('layouts.dashboard')
@section('title', 'Нетворкинг — Студент')

@section('sidebar-nav')
    @include('seeker._sidebar')
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: NETWORKING — CONTACTS: {{ $contacts->count() }}
</div>
<h1 class="font-display text-2xl font-bold mb-8">Нетворкинг</h1>

@if($incoming->count())
<section class="mb-8">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
        Входящие запросы
        <span class="px-2 py-0.5 rounded-full text-xs font-mono bg-c-warning/10 border border-c-warning/30 text-c-warning">{{ $incoming->count() }}</span>
    </h2>
    @foreach($incoming as $conn)
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-warning/20" style="background:rgba(255,165,2,.04);">
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-c-primary/25 border border-c-primary/40 flex items-center justify-center font-mono text-xs font-bold text-c-text">
                    {{ mb_substr($conn->sender->name ?? '', 0, 1) }}{{ mb_substr($conn->sender->surname ?? '', 0, 1) }}
                </div>
                <div>
                    <div class="text-sm font-semibold text-c-text">{{ $conn->sender->name ?? '' }} {{ $conn->sender->surname ?? '' }}</div>
                    <div class="text-xs text-c-text-3">{{ $conn->sender->university ?? '' }} · {{ $conn->created_at->diffForHumans() }}</div>
                </div>
            </div>
            <div class="flex gap-2">
                <form method="POST" action="{{ route('network.connection.respond', $conn->id) }}">
                    @csrf @method('PATCH')
                    <input type="hidden" name="status" value="accepted">
                    <button class="px-3 py-1 text-xs font-mono rounded-lg border border-c-accent-green/40 text-c-accent-green hover:bg-c-accent-green/10 transition-all">Принять</button>
                </form>
                <form method="POST" action="{{ route('network.connection.respond', $conn->id) }}">
                    @csrf @method('PATCH')
                    <input type="hidden" name="status" value="declined">
                    <button class="px-3 py-1 text-xs font-mono rounded-lg border border-c-danger/40 text-c-danger hover:bg-c-danger/10 transition-all">Отклонить</button>
                </form>
            </div>
        </div>
    @endforeach
</section>
@endif

@if($outgoing->count())
<section class="mb-8">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        Отправленные запросы
    </h2>
    @foreach($outgoing as $conn)
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-primary/20" style="background:rgba(108,99,255,.04);">
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-c-primary/25 border border-c-primary/40 flex items-center justify-center font-mono text-xs font-bold text-c-text">
                    {{ mb_substr($conn->receiver->name ?? '', 0, 1) }}{{ mb_substr($conn->receiver->surname ?? '', 0, 1) }}
                </div>
                <div>
                    <div class="text-sm font-semibold text-c-text">{{ $conn->receiver->name ?? '' }} {{ $conn->receiver->surname ?? '' }}</div>
                    <div class="text-xs text-c-text-3">{{ $conn->created_at->diffForHumans() }}</div>
                </div>
            </div>
            <span class="text-xs font-mono text-c-warning">Ожидание</span>
        </div>
    @endforeach
</section>
@endif

<section class="mb-8">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-accent-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        Мои контакты
        <span class="px-2 py-0.5 rounded-full text-xs font-mono bg-c-accent-green/10 border border-c-accent-green/30 text-c-accent-green">{{ $contacts->count() }}</span>
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        @forelse($contacts as $contact)
            <div class="flex items-center gap-3 px-4 py-3 rounded-lg border border-c-border-glow surface-card" >
                <div class="w-9 h-9 rounded-full bg-c-primary/25 border border-c-primary/40 flex items-center justify-center font-mono text-xs font-bold text-c-text">
                    {{ mb_substr($contact->name, 0, 1) }}{{ mb_substr($contact->surname ?? '', 0, 1) }}
                </div>
                <div class="flex-1 min-w-0">
                    <div class="text-sm font-semibold text-c-text">{{ $contact->name }} {{ $contact->surname }}</div>
                    <div class="text-xs text-c-text-3">{{ $contact->university ?? '' }}</div>
                </div>
                @if($contact->github_url)
                    <a href="{{ $contact->github_url }}" target="_blank" rel="noopener noreferrer" class="text-c-text-3 hover:text-c-accent transition-colors">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    </a>
                @endif
            </div>
        @empty
            <div class="text-sm text-c-text-3 font-mono px-4 py-8 text-center border border-dashed border-c-border-glow rounded-lg col-span-2">
                [EMPTY]: Контактов пока нет
            </div>
        @endforelse
    </div>
</section>

@if($recommendations->count())
<section class="mb-8">
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        Рекомендации для вас
    </h2>
    @foreach($recommendations as $rec)
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-accent/20" style="background:rgba(0,212,255,.04);">
            <div>
                <span class="text-sm font-semibold text-c-text">{{ $rec->recommender->name ?? '' }} {{ $rec->recommender->surname ?? '' }}</span>
                <span class="text-xs text-c-text-3 mx-1">рекомендовал(а) на</span>
                <a href="{{ route('vacancy.show', $rec->opportunity_id) }}" class="text-sm text-c-accent hover:underline">{{ $rec->opportunity->title ?? '—' }}</a>
                @if($rec->message)<div class="text-xs text-c-text-2 mt-1">{{ $rec->message }}</div>@endif
            </div>
            <span class="text-xs font-mono text-c-text-3">{{ $rec->created_at->diffForHumans() }}</span>
        </div>
    @endforeach
</section>
@endif

<section>
    <h2 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-c-text-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        Найти студентов
    </h2>
    <form method="GET" action="{{ route('network.directory') }}" class="flex items-center gap-3">
        <input type="text" name="q" placeholder="Имя, университет, навыки..."
               class="flex-1 rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
        <button type="submit" class="px-4 py-2 rounded-lg bg-c-primary text-c-text text-sm font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,.4)] transition-all">
            Поиск
        </button>
    </form>
</section>
@endsection
