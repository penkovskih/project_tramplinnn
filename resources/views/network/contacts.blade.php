{{-- Network Contacts --}}
@extends('layouts.dashboard')
@section('title', 'Контакты')

@section('sidebar-nav')
    <a href="#contacts" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        Контакты
    </a>
    <a href="#incoming" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/></svg>
        Входящие
    </a>
    <a href="#recommendations" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        Рекомендации
    </a>
    <a href="{{ route('network.directory') }}" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        Каталог студентов
    </a>
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: NETWORK_MODULE — [UID]: {{ $user->id }}
</div>
<h1 class="font-display text-2xl font-bold mb-8">Нетворкинг</h1>

<div class="grid grid-cols-3 gap-4 mb-10">
    <div class="rounded-xl border border-c-border-glow p-4 surface-card" >
        <div class="font-mono text-2xl font-bold text-c-primary">{{ $contacts->count() }}</div>
        <div class="text-xs text-c-text-3 mt-1">Контактов</div>
    </div>
    <div class="rounded-xl border border-c-border-glow p-4 surface-card" >
        <div class="font-mono text-2xl font-bold text-c-warning">{{ $incoming->count() }}</div>
        <div class="text-xs text-c-text-3 mt-1">Входящих</div>
    </div>
    <div class="rounded-xl border border-c-border-glow p-4 surface-card" >
        <div class="font-mono text-2xl font-bold text-c-accent">{{ $recommendations->count() }}</div>
        <div class="text-xs text-c-text-3 mt-1">Рекомендаций</div>
    </div>
</div>

<section id="contacts" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4">Мои контакты</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        @forelse($contacts as $contact)
            <div class="flex items-center justify-between px-4 py-3 rounded-lg border border-c-border-glow surface-card" >
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full bg-c-primary/25 border border-c-primary/40 flex items-center justify-center font-mono text-xs font-bold text-c-text">
                        {{ mb_substr($contact->name, 0, 1) }}{{ mb_substr($contact->surname ?? '', 0, 1) }}
                    </div>
                    <div>
                        <div class="text-sm font-semibold text-c-text">{{ $contact->name }} {{ $contact->surname }}</div>
                        <div class="text-xs text-c-text-3">{{ $contact->university ?? $contact->role }}</div>
                    </div>
                </div>
                @if($contact->skills)
                    <div class="flex flex-wrap gap-1">
                        @foreach(array_slice($contact->skills, 0, 3) as $skill)
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono border border-c-accent/15 text-c-accent/70">{{ $skill }}</span>
                        @endforeach
                    </div>
                @endif
            </div>
        @empty
            <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg col-span-2">
                [EMPTY]: Контактов пока нет. Найдите студентов в <a href="{{ route('network.directory') }}" class="text-c-accent hover:underline">каталоге</a>
            </div>
        @endforelse
    </div>
</section>

<section id="incoming" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4">Входящие запросы</h2>
    @forelse($incoming as $conn)
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-warning/20" style="background:rgba(255,165,2,.04);">
            <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-c-warning/20 border border-c-warning/30 flex items-center justify-center font-mono text-xs font-bold text-c-text">
                    {{ mb_substr($conn->sender->name, 0, 1) }}{{ mb_substr($conn->sender->surname ?? '', 0, 1) }}
                </div>
                <div>
                    <div class="text-sm font-semibold text-c-text">{{ $conn->sender->name }} {{ $conn->sender->surname }}</div>
                    <div class="text-xs text-c-text-3">{{ $conn->sender->university ?? '' }} · {{ $conn->created_at->diffForHumans() }}</div>
                </div>
            </div>
            <div class="flex gap-2">
                <form method="POST" action="{{ route('network.connection.respond', $conn->id) }}">
                    @csrf @method('PATCH')
                    <input type="hidden" name="status" value="accepted">
                    <button type="submit" class="px-3 py-1 text-xs font-mono rounded-lg border border-c-accent-green/40 text-c-accent-green hover:bg-c-accent-green/10 transition-all">Принять</button>
                </form>
                <form method="POST" action="{{ route('network.connection.respond', $conn->id) }}">
                    @csrf @method('PATCH')
                    <input type="hidden" name="status" value="declined">
                    <button type="submit" class="px-3 py-1 text-xs font-mono rounded-lg border border-c-danger/40 text-c-danger hover:bg-c-danger/10 transition-all">Отклонить</button>
                </form>
            </div>
        </div>
    @empty
        <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg">
            [EMPTY]: Нет входящих запросов
        </div>
    @endforelse
</section>

@if($outgoing->count())
<section class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4">Исходящие запросы</h2>
    @foreach($outgoing as $conn)
        <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-border-glow surface-card" >
            <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-c-primary/20 border border-c-primary/30 flex items-center justify-center font-mono text-xs font-bold text-c-text">
                    {{ mb_substr($conn->receiver->name, 0, 1) }}{{ mb_substr($conn->receiver->surname ?? '', 0, 1) }}
                </div>
                <div>
                    <div class="text-sm font-semibold text-c-text">{{ $conn->receiver->name }} {{ $conn->receiver->surname }}</div>
                    <div class="text-xs text-c-text-3">{{ $conn->created_at->diffForHumans() }}</div>
                </div>
            </div>
            <span class="font-mono text-xs text-c-warning">[PENDING]</span>
        </div>
    @endforeach
</section>
@endif

<section id="recommendations" class="mb-10">
    <h2 class="font-display text-lg font-bold mb-4">Рекомендации для вас</h2>
    @forelse($recommendations as $rec)
        <div class="flex items-start gap-3 px-4 py-3 mb-2 rounded-lg border border-c-accent/20" style="background:rgba(0,212,255,.03);">
            <div class="w-9 h-9 rounded-full bg-c-accent/20 border border-c-accent/30 flex items-center justify-center font-mono text-xs font-bold text-c-text flex-shrink-0">
                {{ mb_substr($rec->recommender->name, 0, 1) }}
            </div>
            <div class="flex-1">
                <div class="text-sm text-c-text">
                    <span class="font-semibold">{{ $rec->recommender->name }}</span>
                    рекомендует вас на
                    <a href="{{ route('vacancy.show', $rec->opportunity_id) }}" class="text-c-accent hover:underline">{{ $rec->opportunity->title }}</a>
                </div>
                @if($rec->message)
                    <p class="text-xs text-c-text-2 mt-1">{{ $rec->message }}</p>
                @endif
                <div class="text-xs text-c-text-3 mt-1">{{ $rec->created_at->diffForHumans() }}</div>
            </div>
        </div>
    @empty
        <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg">
            [EMPTY]: Нет рекомендаций
        </div>
    @endforelse
</section>
@endsection
