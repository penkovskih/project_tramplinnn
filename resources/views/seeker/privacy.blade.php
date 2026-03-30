@extends('layouts.dashboard')
@section('title', 'Настройки — Студент')

@section('sidebar-nav')
    @include('seeker._sidebar')
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: USER_SETTINGS
</div>
<h1 class="font-display text-2xl font-bold mb-8">Настройки</h1>

@include('partials.theme-settings')

{{-- ═══ Privacy section ═══ --}}
<div class="space-y-4 max-w-2xl" x-data="{ on: {{ $user->privacy_mode ? 'true' : 'false' }}, loading: false, msg: '' }">
    <h2 class="font-mono text-xs text-c-accent/80 tracking-wider uppercase">[PRIVACY]</h2>
    <div class="rounded-xl border border-c-border-glow p-5 surface-card">
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div>
                    <div class="text-sm font-semibold text-c-text">Приватный режим</div>
                    <div class="text-xs text-c-text-3 mt-0.5">Скрыть профиль из каталога студентов и поиска работодателей</div>
                </div>
            </div>
            <button @click="
                on = !on;
                loading = true; msg = '';
                fetch('{{ route('seeker.privacy.toggle') }}', {
                    method: 'PATCH',
                    headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json', 'Content-Type': 'application/json' },
                }).then(r => r.json()).then(d => { on = d.privacy_mode; msg = on ? 'Профиль скрыт' : 'Профиль виден'; loading = false; setTimeout(() => msg = '', 3000); }).catch(() => { on = !on; loading = false; })
            " :disabled="loading" type="button"
              class="relative inline-flex items-center w-14 h-8 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-c-accent/30"
              :class="on ? 'bg-c-accent-green' : 'bg-c-bg-2 border-2 border-c-border-glow'">
                <span class="absolute w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300"
                      :style="{ transform: on ? 'translateX(28px)' : 'translateX(4px)' }"></span>
            </button>
        </div>
        <div x-show="msg" x-transition class="mt-3 text-xs font-mono text-c-accent-green" x-text="msg"></div>
    </div>

    <div class="rounded-xl border border-c-border-glow p-5 surface-card">
        <h3 class="font-mono text-xs text-c-accent mb-4">[CURRENT_STATUS]</h3>
        <div class="space-y-3 font-mono text-xs">
            <div class="flex justify-between">
                <span class="text-c-text-3">Профиль в каталоге</span>
                <span :class="on ? 'text-c-accent-green' : 'text-c-warning'" x-text="on ? 'HIDDEN' : 'VISIBLE'"></span>
            </div>
            <div class="flex justify-between">
                <span class="text-c-text-3">Виден работодателям</span>
                <span :class="on ? 'text-c-accent-green' : 'text-c-warning'" x-text="on ? 'NO' : 'YES'"></span>
            </div>
            <div class="flex justify-between">
                <span class="text-c-text-3">Приглашения от работодателей</span>
                <span class="text-c-accent-green">ENABLED</span>
            </div>
            <div class="flex justify-between">
                <span class="text-c-text-3">Контакты / нетворкинг</span>
                <span class="text-c-accent-green">ENABLED</span>
            </div>
        </div>
    </div>

    <div class="rounded-xl border border-c-accent/15 p-4 flex gap-3" style="background:rgba(0,212,255,.03);">
        <svg class="w-5 h-5 text-c-accent flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        <div class="text-xs text-c-text-2 leading-relaxed">
            В приватном режиме ваш профиль скрыт из общго каталога студентов. Работодатели не смогут найти вас через поиск.
            Однако вы по-прежнему сможете откликаться на вакансии, принимать приглашения и общаться с контактами.
        </div>
    </div>
</div>
@endsection
