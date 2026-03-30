{{-- System Logs --}}
@extends('layouts.dashboard')
@section('title', 'Системные логи')

@section('sidebar-nav')
    <a href="{{ route('curator.dashboard') }}" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent transition-all">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
        Личный кабинет
    </a>
    <a href="#logs" class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-c-accent bg-c-accent/5">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
        Логи
    </a>
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: SYSTEM_LOGS — CONSOLE_OUTPUT
</div>
<h1 class="font-display text-2xl font-bold mb-8">Системные логи</h1>

<div class="rounded-xl border border-c-border-glow overflow-hidden surface-card-solid" >
    <div class="px-4 py-2 border-b border-c-border-glow flex items-center gap-2">
        <span class="w-2.5 h-2.5 rounded-full bg-c-danger"></span>
        <span class="w-2.5 h-2.5 rounded-full bg-c-warning"></span>
        <span class="w-2.5 h-2.5 rounded-full bg-c-accent-green"></span>
        <span class="font-mono text-xs text-c-text-3 ml-2">tramplin@console — system_logs</span>
    </div>
    <div class="p-4 max-h-[600px] overflow-y-auto font-mono text-xs leading-relaxed">
        @forelse($logs as $log)
            @php
                $typeColors = ['SYS' => 'text-c-accent', 'NET' => 'text-c-primary', 'AUTH' => 'text-c-accent-green', 'MOD' => 'text-c-warning'];
            @endphp
            <div class="flex gap-2 py-0.5 hover:bg-c-accent/3 rounded px-1 transition-colors">
                <span class="text-c-text-3 flex-shrink-0">{{ $log->created_at->format('Y-m-d H:i:s') }}</span>
                <span class="{{ $typeColors[$log->type] ?? 'text-c-text-3' }} flex-shrink-0">[{{ $log->type }}]:</span>
                <span class="text-c-text-2">{{ $log->message }}</span>
                @if($log->user)
                    <span class="text-c-text-3 flex-shrink-0">— {{ $log->user->name }}</span>
                @endif
            </div>
        @empty
            <div class="text-c-text-3 py-4 text-center">[SYS]: Логов пока нет</div>
        @endforelse
    </div>
</div>

<div class="mt-4">
    {{ $logs->links() }}
</div>
@endsection
