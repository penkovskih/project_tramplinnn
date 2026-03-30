@extends('layouts.dashboard')
@section('title', 'Отклики — Студент')

@section('sidebar-nav')
    @include('seeker._sidebar')
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: APPLICATIONS — COUNT: {{ $applications->count() }}
</div>
<h1 class="font-display text-2xl font-bold mb-8">Мои отклики</h1>

@forelse($applications as $app)
    <div class="flex items-center justify-between px-4 py-3 mb-2 rounded-lg border border-c-border-glow surface-card"
         >
        <div class="flex-1 min-w-0">
            <a href="{{ route('vacancy.show', $app->opportunity_id) }}" class="text-sm font-semibold text-c-text hover:text-c-accent transition-colors">
                {{ $app->opportunity->title ?? '—' }}
            </a>
            <div class="text-xs text-c-text-3 mt-0.5">
                {{ $app->opportunity->company->name ?? '' }} · {{ $app->created_at->diffForHumans() }}
            </div>
            @if($app->cover_letter)
                <div class="text-xs text-c-text-2 mt-1 truncate max-w-md">{{ $app->cover_letter }}</div>
            @endif
        </div>
        <div class="flex items-center gap-3 flex-shrink-0 ml-4">
            @php
                $statusColors = [
                    'pending' => 'text-c-warning border-c-warning/30 bg-c-warning/10',
                    'review' => 'text-c-accent border-c-accent/30 bg-c-accent/10',
                    'invited' => 'text-c-accent-green border-c-accent-green/30 bg-c-accent-green/10',
                    'rejected' => 'text-c-danger border-c-danger/30 bg-c-danger/10',
                    'reserve' => 'text-c-primary border-c-primary/30 bg-c-primary/10',
                ];
                $statusLabels = ['pending'=>'Ожидание', 'review'=>'Рассмотрение', 'invited'=>'Приглашён', 'rejected'=>'Отказ', 'reserve'=>'Резерв'];
            @endphp
            <span class="px-2.5 py-0.5 rounded-full text-xs font-mono border {{ $statusColors[$app->status] ?? 'text-c-text-3' }}">
                {{ $statusLabels[$app->status] ?? $app->status }}
            </span>
            @if($app->status === 'pending')
                <form method="POST" action="{{ route('seeker.application.withdraw', $app->id) }}">
                    @csrf @method('DELETE')
                    <button type="submit" class="px-2.5 py-1 rounded-lg text-xs font-mono border border-c-danger/30 text-c-danger/70 hover:text-c-danger hover:bg-c-danger/10 transition-all"
                            onclick="return confirm('Отозвать отклик?')">
                        Отозвать
                    </button>
                </form>
            @endif
        </div>
    </div>
@empty
    <div class="text-sm text-c-text-3 font-mono px-4 py-12 text-center border border-dashed border-c-border-glow rounded-lg">
        [EMPTY]: Откликов пока нет<br>
        <a href="{{ route('home') }}" class="text-c-accent hover:underline mt-2 inline-block">Перейти к вакансиям</a>
    </div>
@endforelse
@endsection
