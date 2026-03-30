<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="dark">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Авторизация') — Трамплин</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@700;800;900&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @stack('styles')
</head>
<body class="min-h-screen bg-c-bg text-c-text font-sans antialiased" x-data>
    <div class="fixed inset-0 pointer-events-none z-0"
         style="background-image: linear-gradient(rgba(0,212,255,.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,212,255,.04) 1px, transparent 1px);
                background-size: 60px 60px;"></div>

    <div class="fixed inset-0 pointer-events-none z-[9998]"
         style="background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.03) 2px, rgba(0,0,0,.03) 4px);"></div>

    <div class="relative z-10 min-h-screen grid grid-cols-1 lg:grid-cols-2">
        <div class="flex items-center justify-center px-6 py-12 order-1 overflow-y-auto max-h-screen">
            <div class="w-full max-w-md">
                <a href="{{ url('/') }}" class="flex items-center gap-2 mb-8 group">
                    <span class="text-c-text">
                        <svg width="22" height="22" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="30" cy="9" r="2.5"/><path d="M22 4C24 1 28 4 27 9 26 5 23 3 22 4Z"/><path d="M29 13C34 18 30 28 22 30 16 32 15 26 17 22 19 18 24 17 27 16 29 15.5 30 14 29 13Z"/><path d="M16 31C13 35 16 40 22 40 17 40 12 36 16 31Z"/><path d="M5 42Q24 36 43 42" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M7 45Q24 39 41 45" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                    </span>
                    <span class="font-display text-lg font-bold text-c-text">Трамплин</span>
                </a>
                @yield('form')
            </div>
        </div>

        <div class="hidden lg:flex items-center justify-center order-2 sticky top-0 h-screen overflow-hidden"
             style="background: linear-gradient(135deg, rgba(108,99,255,.18) 0%, rgba(0,212,255,.12) 100%);">
            <div class="absolute inset-0"
                 style="background-image: linear-gradient(rgba(0,212,255,.08) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0,212,255,.08) 1px, transparent 1px);
                        background-size: 40px 40px;"></div>
            <svg class="relative w-80 h-80 opacity-90" viewBox="0 0 400 400" fill="none">
                <circle cx="200" cy="200" r="100" stroke="rgba(0,212,255,.35)" stroke-width="1.5"/>
                <circle cx="200" cy="200" r="150" stroke="rgba(108,99,255,.25)" stroke-width="1.5"/>
                <circle cx="200" cy="200" r="50" stroke="rgba(0,212,255,.45)" stroke-width="1.5"/>
                @foreach(range(0, 7) as $i)
                    @php $a = $i * 45; $x = 200 + 100 * cos(deg2rad($a)); $y = 200 + 100 * sin(deg2rad($a)); @endphp
                    <circle cx="{{ $x }}" cy="{{ $y }}" r="5" fill="rgba(0,212,255,.85)">
                        <animate attributeName="r" values="5;8;5" dur="{{ 2 + $i * 0.3 }}s" repeatCount="indefinite"/>
                    </circle>
                    <line x1="200" y1="200" x2="{{ $x }}" y2="{{ $y }}" stroke="rgba(0,212,255,.2)" stroke-width="1.5"/>
                @endforeach
                @foreach(range(0, 5) as $i)
                    @php $a = $i * 60 + 30; $x = 200 + 150 * cos(deg2rad($a)); $y = 200 + 150 * sin(deg2rad($a)); @endphp
                    <circle cx="{{ $x }}" cy="{{ $y }}" r="4" fill="rgba(108,99,255,.8)">
                        <animate attributeName="opacity" values="1;0.4;1" dur="{{ 3 + $i * 0.5 }}s" repeatCount="indefinite"/>
                    </circle>
                @endforeach
                <text x="200" y="205" text-anchor="middle" fill="rgba(0,212,255,.7)" font-family="JetBrains Mono" font-size="12" font-weight="700">TRAMPLIN_NET</text>
            </svg>
            <div class="absolute bottom-8 left-8 font-mono text-xs text-c-accent/60">
                [SYS]: NETWORK_GRAPH — ACTIVE<br>
                nodes: 14 &middot; connections: 21
            </div>
        </div>
    </div>

    @stack('scripts')
</body>
</html>
