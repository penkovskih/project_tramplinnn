@extends('layouts.app')
@section('title', 'Главная')

@push('styles')
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css" />
<link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css" />
<style>
    .hero-grid { position: absolute; inset: 0; overflow: hidden; }
    .hero-grid canvas { width: 100%; height: 100%; }
    @keyframes blink { 0%,100%{opacity:1}50%{opacity:.3} }
    .live-blink { animation: blink 1.2s ease-in-out infinite; }
    .leaflet-container {
        background: var(--c-surface-panel);
    }
    .leaflet-popup-content-wrapper,
    .leaflet-popup-tip {
        background: var(--c-surface-panel);
        color: var(--c-text);
        box-shadow: 0 12px 28px rgba(0,0,0,.18);
    }
    .leaflet-popup-content {
        margin: 12px 14px;
    }
    .leaflet-popup-close-button {
        color: var(--c-text-3) !important;
    }
    .leaflet-popup-close-button:hover {
        color: var(--c-accent) !important;
    }
    [data-theme="light"] .leaflet-control-zoom a,
    [data-theme="light"] .leaflet-bar a {
        background: #fff;
        color: var(--c-text);
        border-bottom-color: rgba(0,0,0,.08);
    }
    [data-theme="light"] .leaflet-control-zoom a:hover,
    [data-theme="light"] .leaflet-bar a:hover {
        background: #f3f5f9;
        color: var(--c-primary);
    }
    .marker-cluster {
        background: rgba(108,99,255,.25) !important;
        border: 2px solid rgba(108,99,255,.6) !important;
        border-radius: 50% !important;
        box-shadow: 0 0 12px rgba(108,99,255,.35);
    }
    .marker-cluster div {
        background: rgba(108,99,255,.75) !important;
        color: #F5F5F5 !important;
        font-family: 'JetBrains Mono', monospace !important;
        font-size: 12px !important;
        font-weight: 700 !important;
        border-radius: 50% !important;
    }
    .marker-cluster-small { background: rgba(0,212,255,.2) !important; border-color: rgba(0,212,255,.5) !important; box-shadow: 0 0 10px rgba(0,212,255,.3); }
    .marker-cluster-small div { background: rgba(0,212,255,.7) !important; }
    .marker-cluster-medium { background: rgba(108,99,255,.25) !important; border-color: rgba(108,99,255,.6) !important; }
    .marker-cluster-medium div { background: rgba(108,99,255,.75) !important; }
    .marker-cluster-large { background: rgba(46,213,115,.2) !important; border-color: rgba(46,213,115,.5) !important; box-shadow: 0 0 14px rgba(46,213,115,.3); }
    .marker-cluster-large div { background: rgba(46,213,115,.7) !important; }
</style>
@endpush

@section('content')
<section class="relative overflow-hidden py-20 lg:py-28" x-data>
    <div class="hero-grid pointer-events-none" id="heroCanvas"></div>
    <div class="max-w-7xl mx-auto px-6 text-center relative z-10">
        <div class="font-mono text-xs text-c-accent/60 mb-4 flex items-center justify-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
            [SYS_INIT]: PLATFORM_ONLINE — v2.0
        </div>
        <h1 class="font-display text-4xl md:text-6xl font-black mb-6 glitch-text" data-text="Трамплин">
            Трамплин
        </h1>
        <p class="text-lg text-c-text-2 max-w-2xl mx-auto mb-10">
            IT-платформа для студентов и работодателей. Стажировки, вакансии, хакатоны — всё в одном месте.
        </p>
        <div class="flex items-center justify-center gap-4">
            @guest
                <a href="{{ route('register') }}"
                   class="px-8 py-3 rounded-xl bg-c-primary text-white font-bold text-sm hover:shadow-[0_0_30px_rgba(108,99,255,.5)] transition-all">
                    Начать
                </a>
                <a href="{{ route('login') }}"
                   class="px-8 py-3 rounded-xl border border-c-border-glow text-c-text-2 text-sm hover:text-c-accent hover:border-c-accent/40 transition-all">
                    Войти
                </a>
            @else
                <a href="{{ route('dashboard') }}"
                   class="px-8 py-3 rounded-xl bg-c-primary text-white font-bold text-sm hover:shadow-[0_0_30px_rgba(108,99,255,.5)] transition-all">
                    Перейти в кабинет
                </a>
            @endguest
        </div>
    </div>
</section>

<div class="border-y border-c-border-glow bg-c-bg">
    <div class="max-w-7xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
        @php
            $total = $opportunities->count();
            $vacancies = $opportunities->where('type', 'vacancy')->count();
            $internships = $opportunities->where('type', 'internship')->count();
            $events = $opportunities->where('type', 'event')->count();
        @endphp
        <div class="text-center">
            <div class="font-mono text-2xl font-bold text-c-accent">{{ $total }}</div>
            <div class="text-xs text-c-text-3">Предложений</div>
        </div>
        <div class="text-center">
            <div class="font-mono text-2xl font-bold text-c-primary">{{ $vacancies }}</div>
            <div class="text-xs text-c-text-3">Вакансий</div>
        </div>
        <div class="text-center">
            <div class="font-mono text-2xl font-bold text-c-accent-green">{{ $internships }}</div>
            <div class="text-xs text-c-text-3">Стажировок</div>
        </div>
        <div class="text-center">
            <div class="font-mono text-2xl font-bold text-c-warning">{{ $events }}</div>
            <div class="text-xs text-c-text-3">Мероприятий</div>
        </div>
    </div>
</div>

<section class="max-w-7xl mx-auto px-6 py-10" x-data="liveTicker()" x-init="start()">
    <div class="rounded-xl border border-c-border-glow overflow-hidden surface-card-solid" >
        <div class="flex items-center gap-2 px-4 py-2 border-b border-c-border-glow surface-panel" >
            <span class="w-2 h-2 rounded-full bg-c-danger"></span>
            <span class="w-2 h-2 rounded-full bg-c-warning"></span>
            <span class="w-2 h-2 rounded-full bg-c-accent-green"></span>
            <span class="font-mono text-[10px] text-c-text-3 ml-2">tramplin@live:~$ tail -f activity.log</span>
            <span class="ml-auto w-1.5 h-1.5 rounded-full bg-c-accent-green live-blink"></span>
        </div>
        <div class="p-4 h-32 overflow-hidden font-mono text-xs leading-relaxed">
            <template x-for="(line, i) in lines" :key="i">
                <div class="flex gap-2" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 -translate-y-2" x-transition:enter-end="opacity-100 translate-y-0">
                    <span class="text-c-text-3 flex-shrink-0" x-text="line.time"></span>
                    <span :class="line.color" class="flex-shrink-0" x-text="'[' + line.tag + ']'"></span>
                    <span class="text-c-text-2" x-text="line.msg"></span>
                </div>
            </template>
        </div>
    </div>
</section>

<section class="max-w-7xl mx-auto px-6 pb-12">
    <div class="font-mono text-xs text-c-text-3 mb-6">[MODULE]: PLATFORM_FEATURES</div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[180px]">
        <div class="md:col-span-2 rounded-xl border border-c-border-glow p-6 flex flex-col justify-between relative overflow-hidden group hover:border-c-primary/40 hover:shadow-[0_0_28px_rgba(108,99,255,.18)] transition-all" style="background:linear-gradient(135deg,rgba(108,99,255,.1),var(--c-bg));">
            <div>
                <div class="flex items-center gap-2 mb-3">
                    <div class="w-8 h-8 rounded-lg bg-c-primary/20 flex items-center justify-center">
                        <svg class="w-4 h-4 text-c-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    </div>
                    <span class="font-mono text-xs text-c-primary">SMART MATCH</span>
                </div>
                <h3 class="text-lg font-bold text-c-text mb-1">Умный подбор</h3>
                <p class="text-sm text-c-text-3 max-w-md">Алгоритм анализирует ваши навыки и подбирает релевантные вакансии, стажировки и мероприятия автоматически.</p>
            </div>
            <div class="absolute -bottom-4 -right-4 w-32 h-32 rounded-full opacity-10 group-hover:opacity-20 transition-opacity" style="background:radial-gradient(circle,#6C63FF,transparent 70%);"></div>
        </div>

        <div class="rounded-xl border border-c-border-glow p-6 flex flex-col justify-between relative overflow-hidden group hover:border-c-accent/40 hover:shadow-[0_0_28px_rgba(0,212,255,.18)] transition-all" style="background:linear-gradient(135deg,rgba(0,212,255,.08),var(--c-bg));">
            <div>
                <div class="flex items-center gap-2 mb-3">
                    <div class="w-8 h-8 rounded-lg bg-c-accent/20 flex items-center justify-center">
                        <svg class="w-4 h-4 text-c-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    </div>
                    <span class="font-mono text-xs text-c-accent">GEO MAP</span>
                </div>
                <h3 class="text-base font-bold text-c-text mb-1">Карта</h3>
                <p class="text-xs text-c-text-3">Все возможности на интерактивной карте города.</p>
            </div>
        </div>

        <div class="rounded-xl border border-c-border-glow p-6 flex flex-col justify-between relative overflow-hidden group hover:border-c-accent-green/40 hover:shadow-[0_0_28px_rgba(46,213,115,.18)] transition-all" style="background:linear-gradient(135deg,rgba(46,213,115,.08),var(--c-bg));">
            <div>
                <div class="flex items-center gap-2 mb-3">
                    <div class="w-8 h-8 rounded-lg bg-c-accent-green/20 flex items-center justify-center">
                        <svg class="w-4 h-4 text-c-accent-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
                    </div>
                    <span class="font-mono text-xs text-c-accent-green">NETWORKING</span>
                </div>
                <h3 class="text-base font-bold text-c-text mb-1">Нетворкинг</h3>
                <p class="text-xs text-c-text-3">Каталог студентов. Находите единомышленников и коллег.</p>
            </div>
        </div>

        <div class="md:col-span-2 rounded-xl border border-c-border-glow p-6 flex flex-col justify-between relative overflow-hidden group hover:border-c-warning/40 hover:shadow-[0_0_28px_rgba(255,165,2,.18)] transition-all" style="background:linear-gradient(135deg,rgba(255,165,2,.08),var(--c-bg));">
            <div>
                <div class="flex items-center gap-2 mb-3">
                    <div class="w-8 h-8 rounded-lg bg-c-warning/20 flex items-center justify-center">
                        <svg class="w-4 h-4 text-c-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
                    </div>
                    <span class="font-mono text-xs text-c-warning">EMPLOYER HUB</span>
                </div>
                <h3 class="text-lg font-bold text-c-text mb-1">Для работодателей</h3>
                <p class="text-sm text-c-text-3 max-w-md">Публикуйте вакансии, просматривайте отклики, приглашайте лучших студентов напрямую.</p>
            </div>
            <div class="absolute -bottom-4 -right-4 w-32 h-32 rounded-full opacity-10 group-hover:opacity-20 transition-opacity" style="background:radial-gradient(circle,#FFA502,transparent 70%);"></div>
        </div>
    </div>
</section>

<div x-data="homePage()" x-init="init()">

<section class="max-w-7xl mx-auto px-6 py-8">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <div class="font-mono text-xs text-c-text-3">[FILTER]: TAGS</div>
        <div class="flex items-center gap-2">
            <button @click="viewMode = 'list'"
                    :class="viewMode === 'list' ? 'bg-c-primary text-c-text border-c-primary' : 'border-c-border-glow text-c-text-3 hover:text-c-accent'"
                    class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                Список
            </button>
            <button @click="viewMode = 'map'; $nextTick(() => initMap())"
                    :class="viewMode === 'map' ? 'bg-c-primary text-c-text border-c-primary' : 'border-c-border-glow text-c-text-3 hover:text-c-accent'"
                    class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
                Карта
            </button>
        </div>
    </div>
    <div class="flex flex-wrap gap-2">
        <button @click="activeTag = null"
                :class="activeTag === null ? 'bg-c-accent text-c-bg border-c-accent' : 'border-c-border-glow text-c-text-3 hover:text-c-accent hover:border-c-accent/30'"
                class="px-3 py-1 rounded-full text-xs font-mono border transition-all">
            Все
        </button>
        @foreach($tags as $category => $catTags)
            @foreach($catTags as $tag)
                <button @click="activeTag = activeTag === '{{ $tag->name }}' ? null : '{{ $tag->name }}'"
                        :class="activeTag === '{{ $tag->name }}' ? 'bg-c-primary text-c-text border-c-primary' : 'border-c-border-glow text-c-text-3 hover:text-c-accent hover:border-c-accent/30'"
                        class="px-3 py-1 rounded-full text-xs font-mono border transition-all">
                    {{ $tag->name }}
                </button>
            @endforeach
        @endforeach
    </div>
</section>

<section x-show="viewMode === 'map'" x-cloak class="max-w-7xl mx-auto px-6 pb-10">
    <div id="map" class="w-full h-[500px] rounded-xl border border-c-border-glow overflow-hidden surface-panel"></div>
</section>

<section x-show="viewMode === 'list'" class="max-w-7xl mx-auto px-6 pb-16">
    <div class="flex items-center justify-between mb-6">
        <h2 class="font-display text-xl font-bold">Возможности</h2>
        <span class="font-mono text-xs text-c-text-3">[COUNT]: {{ $opportunities->count() }}</span>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        @foreach($opportunities as $opp)
            @php $matchPct = ($matchData[$opp->id] ?? 0); @endphp
            <div x-show="!activeTag || ({{ json_encode($opp->tags ?? []) }}).includes(activeTag)"
                class="group rounded-xl border p-5 transition-all relative {{ $matchPct > 80 ? 'shadow-[0_0_8px_rgba(0,0,0,.08)]' : '' }} surface-card"
                style="border-color: var(--c-border-light);"
                 >

                {{-- Favourite button top-right --}}
                <div class="absolute top-3 right-3 z-10">
                    @guest
                    <button @click.prevent="toggleGuestFav({{ $opp->id }})"
                            :class="guestFavs.includes({{ $opp->id }}) ? 'text-c-danger' : 'text-c-text-3 hover:text-c-danger'"
                            class="p-1 transition-colors" title="В избранное">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" :fill="guestFavs.includes({{ $opp->id }}) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/>
                        </svg>
                    </button>
                    @endguest
                    @auth
                    <button @click.prevent="toggleAuthFav({{ $opp->id }})"
                            :class="authFavs.includes({{ $opp->id }}) ? 'text-c-danger' : 'text-c-text-3 hover:text-c-danger'"
                            class="p-1 transition-colors" title="В избранное">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" :fill="authFavs.includes({{ $opp->id }}) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/>
                        </svg>
                    </button>
                    @endauth
                </div>

                <a href="{{ route('vacancy.show', $opp->id) }}">
                {{-- Header --}}
                <div class="flex items-start gap-3 mb-3 pr-8">
                    <div class="w-10 h-10 rounded-lg bg-c-primary/20 border border-c-primary/30 flex items-center justify-center font-mono text-sm font-bold text-c-text flex-shrink-0">
                        {{ $opp->company->logo_letter ?? '?' }}
                    </div>
                    <div class="min-w-0">
                        <h3 class="text-sm font-semibold text-c-text group-hover:text-c-accent transition-colors truncate">
                            {{ $opp->title }}
                        </h3>
                        <div class="text-xs text-c-text-3">{{ $opp->company->name ?? '' }}</div>
                    </div>
                </div>

                {{-- Tags --}}
                @if($opp->tags)
                    <div class="flex flex-wrap gap-1 mb-3">
                        @foreach(array_slice($opp->tags, 0, 4) as $tag)
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono border text-c-text-3" style="border-color: var(--c-border-light);">{{ $tag }}</span>
                        @endforeach
                        @if(count($opp->tags) > 4)
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono text-c-text-3">+{{ count($opp->tags) - 4 }}</span>
                        @endif
                    </div>
                @endif

                <div class="flex items-center justify-between mt-auto">
                    <div class="flex items-center gap-2 text-xs text-c-text-3">
                        @php
                            $typeColors = ['vacancy' => 'text-c-primary', 'internship' => 'text-c-accent-green', 'event' => 'text-c-warning'];
                            $typeLabels = ['vacancy' => 'Вакансия', 'internship' => 'Стажировка', 'event' => 'Событие'];
                        @endphp
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-mono border {{ $typeColors[$opp->type] ?? '' }}" style="border-color: var(--c-border-light);">
                            {{ $typeLabels[$opp->type] ?? $opp->type }}
                        </span>
                        @if($opp->city_label)
                            <span>{{ $opp->city_label }}</span>
                        @endif
                        @if($matchPct > 0)
                            <span class="font-mono text-[10px] px-2 py-0.5 rounded-full border {{ $matchPct > 80 ? 'text-c-accent-green bg-c-accent-green/10' : ($matchPct > 50 ? 'text-c-accent bg-c-accent/10' : 'text-c-text-3 bg-c-text-3/5') }}" style="border-color: var(--c-border-light);">
                                {{ $matchPct }}%
                            </span>
                        @endif
                    </div>
                    @if($opp->salary_min || $opp->salary_max)
                        <div class="font-mono text-xs text-c-accent font-semibold">
                            {{ number_format($opp->salary_min ?? 0, 0, '', ' ') }}–{{ number_format($opp->salary_max ?? 0, 0, '', ' ') }} ₽
                        </div>
                    @endif
                </div>

                @if($opp->is_featured)
                    <div class="mt-2 flex items-center gap-1 text-[10px] font-mono text-c-warning">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        FEATURED
                    </div>
                @endif
                </a>
            </div>
        @endforeach
    </div>

    @guest
    <div x-show="guestFavs.length > 0" class="mt-10">
        <h3 class="font-display text-lg font-bold mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-c-danger" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/></svg>
            Избранное <span class="font-mono text-xs text-c-text-3 font-normal">(localStorage)</span>
        </h3>
        <div class="font-mono text-xs text-c-text-3 mb-3">[SYS]: Авторизуйтесь, чтобы сохранить избранное в профиле</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            @foreach($opportunities as $opp)
                <a x-show="guestFavs.includes({{ $opp->id }})" href="{{ route('vacancy.show', $opp->id) }}"
                   class="rounded-xl border border-c-danger/20 p-4 hover:border-c-danger/40 transition-all" style="background:rgba(255,94,115,.04);">
                    <div class="text-sm font-semibold text-c-text mb-1">{{ $opp->title }}</div>
                    <div class="text-xs text-c-text-3">{{ $opp->company->name ?? '' }}</div>
                </a>
            @endforeach
        </div>
    </div>
    @endguest
</section>
</div>
@endsection

@push('scripts')
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js"></script>
<script>
(function() {
    const container = document.getElementById('heroCanvas');
    if (!container) return;
    const canvas = document.createElement('canvas');
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let w, h, mx = 0, my = 0, nodes = [];

    function resize() {
        w = canvas.width = container.offsetWidth;
        h = canvas.height = container.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const TOTAL = 60, LINK_DIST = 140, MOUSE_DIST = 180;
    for (let i = 0; i < TOTAL; i++) {
        nodes.push({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
            r: Math.random() * 1.5 + .8,
        });
    }

    container.closest('section').addEventListener('mousemove', e => {
        const rect = container.getBoundingClientRect();
        mx = e.clientX - rect.left;
        my = e.clientY - rect.top;
    });

    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            a.x += a.vx; a.y += a.vy;
            if (a.x < 0 || a.x > w) a.vx *= -1;
            if (a.y < 0 || a.y > h) a.vy *= -1;

            const dmx = a.x - mx, dmy = a.y - my;
            const dm = Math.sqrt(dmx*dmx + dmy*dmy);
            if (dm < MOUSE_DIST && dm > 0) {
                const force = (MOUSE_DIST - dm) / MOUSE_DIST * .6;
                a.x += dmx / dm * force;
                a.y += dmy / dm * force;
            }

            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dx = a.x - b.x, dy = a.y - b.y;
                const d = Math.sqrt(dx*dx + dy*dy);
                if (d < LINK_DIST) {
                    const alpha = (1 - d / LINK_DIST) * .15;
                    ctx.strokeStyle = `rgba(108,99,255,${alpha})`;
                    ctx.lineWidth = .6;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0,212,255,.45)';
            ctx.fill();
        }
        requestAnimationFrame(draw);
    }
    draw();
})();

function liveTicker() {
    const colorMap = { SYS:'text-c-text-3', MOD:'text-c-warning', NET:'text-c-primary', AUTH:'text-c-accent-green', APP:'text-c-accent', EVT:'text-c-warning', MAP:'text-c-accent', NEW:'text-c-accent-green' };
    const fallback = [
        { tag: 'SYS', msg: 'Платформа онлайн — Smart Match v2.1' },
        { tag: 'NET', msg: '3 новых соединения в нетворкинге' },
        { tag: 'APP', msg: 'Студент откликнулся на стажировку' },
        { tag: 'MOD', msg: 'Новая вакансия ожидает модерации' },
        { tag: 'MAP', msg: '12 маркеров обновлены на карте' },
    ];
    function pad(n) { return String(n).padStart(2, '0'); }
    function ts() { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
    return {
        lines: [],
        realLogs: [],
        idx: 0,
        async start() {
            try {
                const res = await fetch('/api/pulse');
                if (res.ok) this.realLogs = await res.json();
            } catch {}
            const src = this.realLogs.length ? this.realLogs : fallback;
            for (let i = 0; i < Math.min(4, src.length); i++) this.pushFrom(src, i);
            setInterval(() => { this.idx++; this.pushFrom(src, this.idx); }, 3500);
        },
        pushFrom(src, i) {
            const m = src[i % src.length];
            this.lines.push({ time: m.time || ts(), tag: m.tag, color: colorMap[m.tag] || 'text-c-text-3', msg: m.msg });
            if (this.lines.length > 5) this.lines.shift();
        }
    };
}

function homePage() {
    return {
        viewMode: 'list',
        activeTag: null,
        guestFavs: [],
        authFavs: @json($authFavIds ?? []),
        mapInited: false,
        map: null,
        tileLayer: null,

        init() {
            try {
                this.guestFavs = JSON.parse(localStorage.getItem('tramplin_favs') || '[]');
            } catch (e) { this.guestFavs = []; }
        },

        toggleGuestFav(id) {
            const idx = this.guestFavs.indexOf(id);
            if (idx > -1) {
                this.guestFavs.splice(idx, 1);
            } else {
                this.guestFavs.push(id);
            }
            localStorage.setItem('tramplin_favs', JSON.stringify(this.guestFavs));
        },

        toggleAuthFav(id) {
            const idx = this.authFavs.indexOf(id);
            const wasFav = idx > -1;
            if (wasFav) { this.authFavs.splice(idx, 1); } else { this.authFavs.push(id); }
            fetch('/favourite/' + id, {
                method: 'POST',
                headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json' },
            }).then(r => r.json()).then(d => {
                if (d.favourited && !this.authFavs.includes(id)) this.authFavs.push(id);
                if (!d.favourited) { const i = this.authFavs.indexOf(id); if (i > -1) this.authFavs.splice(i, 1); }
            }).catch(() => {
                if (wasFav) { this.authFavs.push(id); } else { const i = this.authFavs.indexOf(id); if (i > -1) this.authFavs.splice(i, 1); }
            });
        },

        getTileUrl() {
            return document.documentElement.getAttribute('data-theme') === 'light'
                ? 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'
                : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
        },

        applyMapTheme() {
            if (!this.map || !this.tileLayer) return;
            this.tileLayer.setUrl(this.getTileUrl());
        },

        initMap() {
            if (this.mapInited) return;
            this.mapInited = true;

            this.map = L.map('map', {
                zoomControl: true,
                attributionControl: false,
            }).setView([55.75, 37.62], 10);

            this.tileLayer = L.tileLayer(this.getTileUrl(), {
                maxZoom: 19,
            }).addTo(this.map);

            const themeObserver = new MutationObserver(() => this.applyMapTheme());
            themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

            const opportunities = @json($mapData);
            const typeColors = { vacancy: '#6C63FF', internship: '#2ED573', event: '#FFA502' };
            const typeLabels = { vacancy: 'Вакансия', internship: 'Стажировка', event: 'Событие' };

            const typeIcons = {
                vacancy: '<rect x="4" y="8" width="16" height="11" rx="2" fill="none" stroke="white" stroke-width="1.5"/><path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" fill="none" stroke="white" stroke-width="1.5"/>',
                internship: '<path d="M12 3L3 9l9 4 9-4-9-6z" fill="none" stroke="white" stroke-width="1.5"/><path d="M3 15l9 4 9-4" fill="none" stroke="white" stroke-width="1.5"/>',
                event: '<rect x="4" y="5" width="16" height="16" rx="2" fill="none" stroke="white" stroke-width="1.5"/><line x1="16" y1="3" x2="16" y2="7" stroke="white" stroke-width="1.5"/><line x1="8" y1="3" x2="8" y2="7" stroke="white" stroke-width="1.5"/><line x1="4" y1="11" x2="20" y2="11" stroke="white" stroke-width="1.5"/>',
            };

            const isFav = (id) => this.guestFavs.includes(id);

            const clusterGroup = L.markerClusterGroup({
                maxClusterRadius: 50,
                spiderfyOnMaxZoom: true,
                showCoverageOnHover: false,
                zoomToBoundsOnClick: true,
                disableClusteringAtZoom: 15,
            });

            opportunities.forEach(o => {
                if (!o.lat || !o.lng) return;

                const color = isFav(o.id) ? '#FF5E73' : (typeColors[o.type] || '#6C63FF');
                const svgInner = typeIcons[o.type] || typeIcons.vacancy;
                const icon = L.divIcon({
                    className: '',
                    html: `<svg width="36" height="44" viewBox="0 0 36 44" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 26 18 26s18-12.5 18-26C36 8.06 27.94 0 18 0z" fill="${color}" fill-opacity=".85"/>
                        <circle cx="18" cy="17" r="11" fill="rgba(0,0,0,.25)"/>
                        <g transform="translate(6,5)">${svgInner}</g>
                    </svg>`,
                    iconSize: [36, 44],
                    iconAnchor: [18, 44],
                    popupAnchor: [0, -44],
                });

                const salary = o.salary_min || o.salary_max
                    ? `<div style="color:var(--c-accent);font-family:monospace;font-size:12px;margin-top:4px;">${(o.salary_min||0).toLocaleString()}–${(o.salary_max||0).toLocaleString()} ₽</div>`
                    : '';

                const marker = L.marker([o.lat, o.lng], { icon })
                    .bindPopup(`
                        <div style="font-family:Manrope,sans-serif;min-width:180px;">
                            <div style="font-size:13px;font-weight:700;margin-bottom:3px;color:var(--c-text);">${o.title}</div>
                            <div style="font-size:11px;color:var(--c-text-2);">${o.company}</div>
                            <span style="display:inline-block;margin-top:4px;padding:1px 6px;border-radius:999px;font-size:10px;font-family:monospace;border:1px solid ${color};color:${color};">${typeLabels[o.type] || o.type}</span>
                            ${salary}
                            <div style="margin-top:6px;"><a href="/vacancy/${o.id}" style="color:var(--c-primary);font-size:11px;text-decoration:none;">Подробнее &rarr;</a></div>
                        </div>
                    `);
                clusterGroup.addLayer(marker);
            });

            this.map.addLayer(clusterGroup);

            if (clusterGroup.getLayers().length > 0) {
                this.map.fitBounds(clusterGroup.getBounds().pad(0.1));
            }
        }
    };
}
</script>
@endpush
