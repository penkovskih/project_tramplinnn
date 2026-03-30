@extends('layouts.app')

@section('content')
<div class="min-h-[calc(100vh-4rem)]">
    {{-- Main content (full width, no sidebar) --}}
    <div id="dashboard-scroll" class="flex-1 overflow-y-auto overflow-x-hidden h-[calc(100vh-4rem)]">

        @if(auth()->user()->role === 'seeker')
        <div class="sticky top-0 z-20 border-b border-c-border-glow nav-bg">
            <div class="max-w-6xl mx-auto px-6">
                <div class="flex items-center h-14 gap-3 overflow-x-auto" style="scrollbar-width:none;">
                    <a href="{{ route('seeker.profile') }}" class="dash-nav__user shrink-0 group" title="{{ auth()->user()->name }}">
                        <div class="dash-nav__avatar">
                            {{ mb_substr(auth()->user()->name, 0, 1) }}{{ mb_substr(auth()->user()->surname ?? '', 0, 1) }}
                        </div>
                        <span class="hidden sm:block text-sm font-semibold text-c-text group-hover:text-c-accent transition-colors">{{ auth()->user()->name }}</span>
                    </a>

                    <div class="w-px h-6 shrink-0 opacity-60" style="background:linear-gradient(180deg,transparent,var(--c-border-glow),transparent);"></div>

                    <nav class="dash-nav flex items-center gap-1 min-w-max">
                        @php
                            $navItems = [
                                ['route' => 'seeker.dashboard', 'label' => 'Обзор', 'icon' => '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'],
                                ['route' => 'seeker.profile', 'label' => 'Профиль', 'icon' => '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>'],
                                ['route' => 'seeker.applications', 'label' => 'Отклики', 'icon' => '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>'],
                                ['route' => 'seeker.favourites', 'label' => 'Избранное', 'icon' => '<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/>'],
                                ['route' => 'seeker.networking', 'label' => 'Нетворкинг', 'icon' => '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>'],
                                ['route' => 'seeker.privacy', 'label' => 'Настройки', 'icon' => '<path d="M12.22 2h-.44a2 2 0 00-2 2v.18a2 2 0 01-1 1.73l-.43.25a2 2 0 01-2 0l-.15-.08a2 2 0 00-2.73.73l-.22.38a2 2 0 00.73 2.73l.15.1a2 2 0 011 1.72v.51a2 2 0 01-1 1.74l-.15.09a2 2 0 00-.73 2.73l.22.38a2 2 0 002.73.73l.15-.08a2 2 0 012 0l.43.25a2 2 0 011 1.73V20a2 2 0 002 2h.44a2 2 0 002-2v-.18a2 2 0 011-1.73l.43-.25a2 2 0 012 0l.15.08a2 2 0 002.73-.73l.22-.39a2 2 0 00-.73-2.73l-.15-.08a2 2 0 01-1-1.74v-.5a2 2 0 011-1.74l.15-.09a2 2 0 00.73-2.73l-.22-.38a2 2 0 00-2.73-.73l-.15.08a2 2 0 01-2 0l-.43-.25a2 2 0 01-1-1.73V4a2 2 0 00-2-2z"/><circle cx="12" cy="12" r="3"/>'],
                            ];
                        @endphp
                        @foreach($navItems as $item)
                            <a href="{{ route($item['route']) }}"
                               @class([
                                   'dash-nav__link',
                                   'dash-nav__link--active' => request()->routeIs($item['route']),
                               ])>
                                <svg class="w-[18px] h-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{!! $item['icon'] !!}</svg>
                                <span>{{ $item['label'] }}</span>
                            </a>
                        @endforeach
                    </nav>
                </div>
            </div>
        </div>
        @endif

        <div class="max-w-6xl mx-auto px-6 py-8">
            @yield('dashboard-content')
        </div>
    </div>
</div>
@endsection

@push('styles')
<style>
    .dash-nav__user {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 4px 12px 4px 4px;
        border-radius: 100px;
        transition: all .2s;
        text-decoration: none;
    }
    .dash-nav__user:hover {
        background: rgba(108,99,255,.08);
    }
    .dash-nav__avatar {
        width: 34px; height: 34px;
        border-radius: 50%;
        background: linear-gradient(135deg, rgba(108,99,255,.35), rgba(0,212,255,.25));
        border: 2px solid rgba(108,99,255,.4);
        display: flex; align-items: center; justify-content: center;
        font-family: 'JetBrains Mono', monospace;
        font-size: .7rem; font-weight: 700;
        color: #E0E0E0;
        transition: all .25s;
    }
    .dash-nav__user:hover .dash-nav__avatar {
        border-color: rgba(0,212,255,.6);
        box-shadow: 0 0 14px rgba(0,212,255,.2);
    }

    .dash-nav__link {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 7px 14px;
        border-radius: 10px;
        font-size: .85rem;
        font-weight: 500;
        white-space: nowrap;
        color: rgba(255,255,255,.4);
        transition: all .2s ease;
        position: relative;
        text-decoration: none;
    }
    .dash-nav__link:hover {
        color: rgba(0,212,255,.85);
        background: rgba(0,212,255,.05);
    }
    .dash-nav__link--active {
        color: #00d4ff;
        background: rgba(0,212,255,.08);
        font-weight: 600;
    }
    .dash-nav__link--active::after {
        content: '';
        position: absolute;
        bottom: -11px;
        left: 50%;
        transform: translateX(-50%);
        width: 24px;
        height: 2px;
        border-radius: 2px;
        background: linear-gradient(90deg, rgba(0,212,255,.8), rgba(108,99,255,.8));
        box-shadow: 0 0 8px rgba(0,212,255,.4);
    }
    .dash-nav__link svg {
        opacity: .5;
        transition: opacity .2s;
    }
    .dash-nav__link:hover svg,
    .dash-nav__link--active svg {
        opacity: 1;
    }

    .dash-nav::-webkit-scrollbar { display: none; }

    .custom-scrollbar::-webkit-scrollbar { width: 4px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,212,255,.15); border-radius: 999px; }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(0,212,255,.3); }

    /* Light theme overrides for dashboard nav */
    [data-theme="light"] .dash-nav__avatar {
        background: linear-gradient(135deg, rgba(91,82,224,.2), rgba(0,153,187,.15));
        border-color: rgba(91,82,224,.3);
        color: #1A1A2E;
    }
    [data-theme="light"] .dash-nav__user:hover {
        background: rgba(91,82,224,.06);
    }
    [data-theme="light"] .dash-nav__user:hover .dash-nav__avatar {
        border-color: rgba(91,82,224,.5);
        box-shadow: 0 0 8px rgba(91,82,224,.1);
    }
    [data-theme="light"] .dash-nav__link {
        color: rgba(0,0,0,.45);
    }
    [data-theme="light"] .dash-nav__link:hover {
        color: var(--c-primary);
        background: rgba(91,82,224,.05);
    }
    [data-theme="light"] .dash-nav__link--active {
        color: var(--c-primary);
        background: rgba(91,82,224,.08);
    }
    [data-theme="light"] .dash-nav__link--active::after {
        background: linear-gradient(90deg, var(--c-primary), var(--c-accent));
        box-shadow: none;
    }
    [data-theme="light"] .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,.1); }
    [data-theme="light"] .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,.2); }
</style>
@endpush
