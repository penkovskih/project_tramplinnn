{{-- Student Directory --}}
@extends('layouts.app')
@section('title', 'Каталог студентов')

@section('content')
<div class="max-w-7xl mx-auto px-6 py-10">
    <div class="font-mono text-xs text-c-accent/60 mb-4 flex items-center gap-2">
        <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
        [SYS]: STUDENT_DIRECTORY
    </div>
    <h1 class="font-display text-2xl font-bold mb-6">Каталог студентов</h1>

    <form method="GET" action="{{ route('network.directory') }}" class="mb-8">
        <div class="flex items-center gap-3 max-w-xl">
            <div class="flex-1">
                <input type="text" name="q" value="{{ $searchQuery ?? '' }}" placeholder="Имя, университет, навыки..."
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3 focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
            </div>
            <button type="submit" class="px-5 py-2.5 rounded-lg bg-c-primary text-c-text text-sm font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,.4)] transition-all">
                Поиск
            </button>
            @if(!empty($searchQuery))
                <a href="{{ route('network.directory') }}" class="px-3 py-2.5 rounded-lg border border-c-border-glow text-c-text-3 text-sm hover:text-c-accent hover:border-c-accent/30 transition-all">
                    Сброс
                </a>
            @endif
        </div>
    </form>

    @if(!empty($searchQuery))
        <div class="mb-4 font-mono text-xs text-c-text-3">[SEARCH]: "{{ $searchQuery }}" — {{ $users->count() }} результатов</div>
    @endif

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        @forelse($users as $student)
            <div class="rounded-xl border border-c-border-glow p-5 hover:border-c-accent/30 transition-all surface-card" >
                <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 rounded-full bg-c-primary/25 border border-c-primary/40 flex items-center justify-center font-mono text-sm font-bold text-c-text">
                        {{ mb_substr($student->name, 0, 1) }}{{ mb_substr($student->surname ?? '', 0, 1) }}
                    </div>
                    <div>
                        <div class="text-sm font-semibold text-c-text">{{ $student->name }} {{ $student->surname }}</div>
                        @if($student->university)
                            <div class="text-xs text-c-text-3">{{ $student->university }}{{ $student->graduation_year ? ' · ' . $student->graduation_year : '' }}</div>
                        @endif
                    </div>
                </div>

                @if($student->bio)
                    <p class="text-xs text-c-text-2 mb-3 line-clamp-2">{{ $student->bio }}</p>
                @endif

                @if($student->skills)
                    <div class="flex flex-wrap gap-1 mb-3">
                        @foreach(array_slice($student->skills, 0, 5) as $skill)
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono border border-c-accent/15 text-c-accent/70">{{ $skill }}</span>
                        @endforeach
                        @if(count($student->skills) > 5)
                            <span class="text-[10px] font-mono text-c-text-3">+{{ count($student->skills) - 5 }}</span>
                        @endif
                    </div>
                @endif

                <div class="flex items-center justify-between mt-3">
                    <div class="flex items-center gap-1 font-mono text-xs">
                        <svg class="w-3 h-3 text-c-accent" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <span class="text-c-accent">{{ $student->rating }}/10</span>
                    </div>
                    @auth
                        <form method="POST" action="{{ route('network.connect') }}">
                            @csrf
                            <input type="hidden" name="receiver_id" value="{{ $student->id }}">
                            <button type="submit" class="px-3 py-1 rounded-lg text-xs font-mono border border-c-primary/40 text-c-primary hover:bg-c-primary/10 transition-all">
                                <svg class="w-3 h-3 inline mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
                                Связаться
                            </button>
                        </form>
                    @endauth
                </div>

                @if($student->github_url)
                    <a href="{{ $student->github_url }}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-xs font-mono text-c-text-3 hover:text-c-accent mt-2 transition-colors">
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        GitHub
                    </a>
                @endif
            </div>
        @empty
            <div class="text-sm text-c-text-3 font-mono px-4 py-6 text-center border border-dashed border-c-border-glow rounded-lg col-span-3">
                [EMPTY]: Нет публичных профилей
            </div>
        @endforelse
    </div>
</div>
@endsection
