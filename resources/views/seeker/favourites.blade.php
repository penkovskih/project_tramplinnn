@extends('layouts.dashboard')
@section('title', 'Избранное — Студент')

@section('sidebar-nav')
    @include('seeker._sidebar')
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: FAVOURITES — COUNT: {{ $favourites->count() }}
</div>
<h1 class="font-display text-2xl font-bold mb-8">Избранное</h1>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    @forelse($favourites as $fav)
        <div class="rounded-xl p-4 transition-all group surface-card"
             style="border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 2px 16px rgba(0,0,0,0.28);"
             onmouseenter="this.style.borderColor='rgba(108,99,255,0.25)';this.style.boxShadow='0 4px 24px rgba(0,0,0,0.38)';"
             onmouseleave="this.style.borderColor='rgba(255,255,255,0.05)';this.style.boxShadow='0 2px 16px rgba(0,0,0,0.28)';">
            <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-c-text" style="background: rgba(108,99,255,0.15);">
                    {{ $fav->company->logo_letter ?? '?' }}
                </div>
                <div class="flex-1 min-w-0">
                    <a href="{{ route('vacancy.show', $fav->id) }}" class="text-sm font-semibold text-c-text hover:text-c-accent transition-colors block truncate">{{ $fav->title }}</a>
                    <div class="text-xs text-c-text-3">{{ $fav->company->name ?? '' }}</div>
                </div>
                {{-- Gold heart icon for favourited --}}
                <svg class="w-5 h-5 text-[#FFD700] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/></svg>
            </div>

            @if($fav->salary_min || $fav->salary_max)
                <div class="font-mono text-sm text-c-accent mb-2">
                    {{ number_format($fav->salary_min ?? 0, 0, '', ' ') }}–{{ number_format($fav->salary_max ?? 0, 0, '', ' ') }} {{ $fav->salary_currency }}
                </div>
            @endif

            @if($fav->work_format)
                <div class="text-xs text-c-text-3 mb-2">{{ $fav->work_format }}</div>
            @endif

            @if(!empty($fav->tags))
                <div class="flex flex-wrap gap-1 mb-3">
                    @foreach(array_slice($fav->tags ?? [], 0, 4) as $tag)
                        <span class="px-2 py-0.5 rounded-full text-[.65rem] font-mono text-c-text-3" style="background: rgba(255,255,255,0.06);">{{ $tag }}</span>
                    @endforeach
                </div>
            @endif

            <form method="POST" action="{{ route('favourite.toggle', $fav->id) }}">
                @csrf
                <button type="submit" class="text-xs font-mono text-c-danger/60 hover:text-c-danger transition-colors flex items-center gap-1">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    Убрать из избранного
                </button>
            </form>
        </div>
    @empty
        <div class="text-sm text-c-text-3 font-mono px-4 py-12 text-center rounded-lg col-span-2" style="border: 1px dashed rgba(255,255,255,0.08);">
            [EMPTY]: Ничего не сохранено<br>
            <a href="{{ route('home') }}" class="text-c-accent hover:underline mt-2 inline-block">Найти вакансии на карте</a>
        </div>
    @endforelse
</div>
@endsection
