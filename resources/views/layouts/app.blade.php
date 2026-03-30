<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" data-theme="{{ auth()->check() ? auth()->user()->theme : 'dark' }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Трамплин') — Трамплин</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@700;800;900&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @stack('styles')
</head>
<body class="min-h-screen bg-c-bg text-c-text font-sans antialiased" x-data>
    <div class="fixed inset-0 pointer-events-none z-0 crt-overlay"
         style="background-image: linear-gradient(var(--grid-color) 1px, transparent 1px),
                linear-gradient(90deg, var(--grid-color) 1px, transparent 1px);
                background-size: 60px 60px;
                animation: gridDrift 20s linear infinite;"></div>

    <div class="fixed inset-0 pointer-events-none z-[9998] crt-overlay"
         style="background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.03) 2px, rgba(0,0,0,.03) 4px);"></div>
    <div class="fixed left-0 right-0 h-[2px] pointer-events-none z-[9998] opacity-40 crt-overlay"
         style="background: linear-gradient(90deg, transparent, rgba(0,212,255,.6), transparent);
                animation: scanBeam 4s linear infinite;"></div>

    <div class="relative z-10">
        <header class="sticky top-0 z-50 border-b border-c-border-glow header-bg">
            <div class="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
                <a href="{{ url('/') }}" class="flex items-center gap-2 group">
                    <span class="text-c-text">
                        <svg width="22" height="22" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <circle cx="30" cy="9" r="2.5"/>
                            <path d="M22 4C24 1 28 4 27 9 26 5 23 3 22 4Z"/>
                            <path d="M29 13C34 18 30 28 22 30 16 32 15 26 17 22 19 18 24 17 27 16 29 15.5 30 14 29 13Z"/>
                            <path d="M16 31C13 35 16 40 22 40 17 40 12 36 16 31Z"/>
                            <path d="M5 42Q24 36 43 42" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                            <path d="M7 45Q24 39 41 45" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                    </span>
                    <span class="font-display text-lg font-bold text-c-text group-hover:text-c-accent transition-colors">Трамплин</span>
                </a>

                <nav class="flex items-center gap-4">
                    @auth
                        {{-- ── Notification Bell ───────────────────────────────── --}}
                        <div class="relative"
                             x-data="{
                                open: false,
                                unread: 0,
                                items: [],
                                loading: false,
                                async load() {
                                    if (this.loading) return;
                                    this.loading = true;
                                    try {
                                        const r = await fetch('{{ route('notifications.index') }}', {
                                            headers: { 'X-Requested-With': 'XMLHttpRequest' }
                                        });
                                        const d = await r.json();
                                        this.items = d.notifications;
                                        this.unread = d.unread;
                                    } finally { this.loading = false; }
                                },
                                async markAll() {
                                    await fetch('{{ route('notifications.readAll') }}', {
                                        method: 'PATCH',
                                        headers: { 'X-CSRF-TOKEN': document.querySelector('[name=csrf-token]').content }
                                    });
                                    this.items = this.items.map(n => ({ ...n, read_at: new Date().toISOString() }));
                                    this.unread = 0;
                                },
                                toggle() {
                                    this.open = !this.open;
                                    if (this.open) this.load();
                                },
                                timeAgo(ts) {
                                    const d = Math.floor((Date.now() - new Date(ts)) / 1000);
                                    if (d < 60) return d + 'с';
                                    if (d < 3600) return Math.floor(d/60) + 'м';
                                    if (d < 86400) return Math.floor(d/3600) + 'ч';
                                    return Math.floor(d/86400) + 'д';
                                }
                             }"
                             x-init="load()"
                             @click.outside="open = false">
                            <button @click="toggle()" type="button"
                                    class="flex items-center gap-1.5 h-9 px-3 rounded-lg border border-c-border-glow text-c-text-3 hover:text-c-accent hover:border-c-accent/40 transition-all surface-card">
                                <svg class="w-[18px] h-[18px] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                                    <path d="M13.73 21a2 2 0 01-3.46 0"/>
                                </svg>
                                <span x-show="unread > 0" x-text="unread > 9 ? '9+' : unread"
                                      class="font-mono font-bold text-xs text-c-danger leading-none"
                                      style="display:none"></span>
                            </button>

                            {{-- Dropdown --}}
                            <div x-show="open"
                                 x-transition:enter="transition ease-out duration-150"
                                 x-transition:enter-start="opacity-0 translate-y-1"
                                 x-transition:enter-end="opacity-100 translate-y-0"
                                 x-transition:leave="transition ease-in duration-100"
                                 x-transition:leave-start="opacity-100"
                                 x-transition:leave-end="opacity-0"
                                 class="absolute right-0 top-12 w-80 rounded-xl border border-c-border-glow shadow-2xl z-[9999] overflow-hidden surface-panel"
                                 style="display:none;">

                                <div class="flex items-center justify-between px-4 py-3 border-b border-c-border-glow">
                                    <span class="font-mono text-xs text-c-accent/80 tracking-wider">[УВЕДОМЛЕНИЯ]</span>
                                    <button @click="markAll()" type="button"
                                            class="text-[11px] font-mono text-c-text-3 hover:text-c-accent transition-colors"
                                            x-show="unread > 0">Прочитать все</button>
                                </div>

                                <div class="max-h-80 overflow-y-auto">
                                    <template x-if="loading">
                                        <div class="flex items-center justify-center py-8 text-c-text-3 font-mono text-xs">
                                            загрузка...
                                        </div>
                                    </template>
                                    <template x-if="!loading && items.length === 0">
                                        <div class="flex flex-col items-center justify-center py-8 gap-2 text-c-text-3">
                                            <svg class="w-8 h-8 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                                                <path d="M13.73 21a2 2 0 01-3.46 0"/>
                                            </svg>
                                            <span class="text-xs font-mono">Уведомлений нет</span>
                                        </div>
                                    </template>
                                    <template x-for="n in items" :key="n.id">
                                        <div class="flex gap-3 px-4 py-3 border-b border-c-border-glow/40 transition-colors hover:bg-white/[.03]"
                                             :class="{ 'bg-c-accent/[.04]': !n.read_at }">
                                            {{-- type icon --}}
                                            <div class="flex-shrink-0 mt-0.5 w-7 h-7 rounded-full flex items-center justify-center text-[11px]"
                                                 :class="{
                                                    'bg-c-primary/20 text-c-primary': n.type === 'new_connection' || n.type === 'recommendation',
                                                    'bg-c-accent-green/20 text-c-accent-green': n.type === 'new_application' || n.type === 'application_status',
                                                    'bg-c-warning/20 text-c-warning': n.type === 'invitation',
                                                    'bg-c-accent/20 text-c-accent': n.type === 'system',
                                                 }">
                                                <template x-if="n.type === 'new_connection'">
                                                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
                                                </template>
                                                <template x-if="n.type === 'recommendation'">
                                                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                                                </template>
                                                <template x-if="n.type === 'new_application' || n.type === 'application_status'">
                                                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                                                </template>
                                                <template x-if="n.type === 'invitation'">
                                                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><polyline points="3 9 12 15 21 9"/></svg>
                                                </template>
                                                <template x-if="n.type === 'system'">
                                                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                                                </template>
                                            </div>
                                            <div class="flex-1 min-w-0">
                                                <div class="flex items-start justify-between gap-1">
                                                    <p class="text-xs font-semibold text-c-text leading-snug" x-text="n.title"></p>
                                                    <span class="text-[10px] font-mono text-c-text-3 flex-shrink-0 mt-0.5" x-text="timeAgo(n.created_at)"></span>
                                                </div>
                                                <p x-show="n.body" class="text-[11px] text-c-text-3 mt-0.5 leading-snug truncate" x-text="n.body"></p>
                                            </div>
                                        </div>
                                    </template>
                                </div>
                            </div>
                        </div>
                        {{-- ── /Notification Bell ──────────────────────────────── --}}
                        <span class="inline-flex items-center h-9 px-2 font-mono text-xs text-c-text-3">
                            [{{ strtoupper(auth()->user()->role) }}]
                        </span>
                        <a href="{{ route('dashboard') }}" class="inline-flex items-center h-9 px-3 rounded-lg border border-c-border-glow text-sm text-c-text-2 hover:text-c-accent hover:border-c-accent/40 transition-all surface-card">
                            Личный кабинет
                        </a>
                        <div class="flex items-center gap-2">
                            <a href="{{ route('seeker.profile') }}" class="w-8 h-8 rounded-full bg-c-primary/30 border border-c-primary/40 flex items-center justify-center text-xs font-mono font-bold text-c-text hover:border-c-accent/60 transition-all">
                                {{ mb_substr(auth()->user()->name, 0, 1) }}{{ mb_substr(auth()->user()->surname ?? '', 0, 1) }}
                            </a>
                            <form method="POST" action="{{ route('logout') }}">
                                @csrf
                                <button type="submit" class="text-sm text-c-text-3 hover:text-c-danger transition-colors">
                                    Выйти
                                </button>
                            </form>
                        </div>
                    @else
                        <a href="{{ route('login') }}"
                           class="px-4 py-1.5 text-sm rounded-lg border border-c-border-glow text-c-text-2 hover:text-c-accent hover:border-c-accent/40 transition-all">
                            Войти
                        </a>
                        <a href="{{ route('register') }}"
                           class="px-4 py-1.5 text-sm rounded-lg bg-c-primary text-c-text font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,.4)] transition-all">
                            Регистрация
                        </a>
                    @endauth
                </nav>
            </div>
        </header>

        @if(session('success') || session('error') || session('status'))
            <div class="fixed bottom-7 left-1/2 -translate-x-1/2 z-[9999] font-mono text-sm px-5 py-2.5 rounded-full border
                {{ session('error') ? 'bg-c-danger/10 border-c-danger/50 text-c-danger' : 'bg-c-accent-green/10 border-c-accent-green/50 text-c-accent-green' }}"
                x-data="{ show: true }" x-show="show" x-init="setTimeout(() => show = false, 4000)"
                x-transition>
                {{ session('success') ?? session('error') ?? session('status') }}
            </div>
        @endif

        <main>
            @yield('content')
        </main>

        <footer class="border-t border-c-border-glow mt-20 py-10">
            <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <span class="font-mono text-xs text-c-text-3">[SYS]: TRAMPLIN_PLATFORM v2.0 — {{ now()->year }}</span>

            </div>
        </footer>
    </div>

    @stack('scripts')

    {{-- Scroll position preservation across redirects --}}
    <script>
    (function(){
        var KEY='_scrollY';
        var el=document.getElementById('dashboard-scroll');
        var saved=sessionStorage.getItem(KEY);
        if(saved&&el){requestAnimationFrame(function(){el.scrollTop=parseInt(saved,10);});}
        else if(saved){requestAnimationFrame(function(){window.scrollTo(0,parseInt(saved,10));});}
        sessionStorage.removeItem(KEY);
        document.addEventListener('submit',function(){
            if(el){sessionStorage.setItem(KEY,el.scrollTop);}
            else{sessionStorage.setItem(KEY,window.pageYOffset||document.documentElement.scrollTop);}
        });
    })();
    </script>

    <style>
        @keyframes scanBeam {
            0% { top: -2px; }
            100% { top: 100vh; }
        }
        @keyframes gridDrift {
            0% { background-position: 0 0, 0 0; }
            100% { background-position: 60px 60px, 60px 60px; }
        }
    </style>

</body>
</html>
