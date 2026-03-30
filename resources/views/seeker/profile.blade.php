@extends('layouts.dashboard')
@section('title', 'Профиль — Студент')

@section('sidebar-nav')
    @include('seeker._sidebar')
@endsection

@section('dashboard-content')
<div class="flex items-center gap-2 mb-2 font-mono text-xs text-c-accent/60">
    <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
    [SYS]: PROFILE_EDITOR — [UID]: {{ $user->id }}
</div>
<h1 class="font-display text-2xl font-bold mb-8">Профиль</h1>

<div class="rounded-xl border border-c-border-glow p-6 mb-8 surface-card" >
    <form method="POST" action="{{ route('seeker.profile.update') }}" class="space-y-6">
        @csrf @method('PATCH')

        <div>
            <h3 class="font-mono text-xs text-c-accent mb-4 flex items-center gap-2">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                [PERSONAL_INFO]
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">NAME</label>
                    <input name="name" value="{{ old('name', $user->name) }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                    @error('name')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">SURNAME</label>
                    <input name="surname" value="{{ old('surname', $user->surname) }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                </div>
            </div>
        </div>

        <div>
            <h3 class="font-mono text-xs text-c-accent mb-4 flex items-center gap-2">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/></svg>
                [EDUCATION]
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">UNIVERSITY</label>
                    <input name="university" value="{{ old('university', $user->university) }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1">GRADUATION_YEAR</label>
                    <input name="graduation_year" type="number" min="2020" max="2035" value="{{ old('graduation_year', $user->graduation_year) }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                           placeholder="2026">
                    @error('graduation_year')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
                </div>
            </div>
        </div>

        <div>
            <h3 class="font-mono text-xs text-c-accent mb-4 flex items-center gap-2">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                [SKILLS]
            </h3>
            <input name="skills" value="{{ old('skills', implode(', ', $user->skills ?? [])) }}"
                   class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                   placeholder="React, Python, Docker...">
            <p class="text-[.65rem] text-c-text-3 mt-1 font-mono">Через запятую. Будут отображены как теги.</p>
            @if(!empty($user->skills))
                <div class="flex flex-wrap gap-2 mt-3">
                    @foreach($user->skills as $skill)
                        <span class="px-2.5 py-1 rounded-full text-xs font-mono border border-c-primary/30 bg-c-primary/10 text-c-primary">{{ $skill }}</span>
                    @endforeach
                </div>
            @endif
        </div>

        <div>
            <h3 class="font-mono text-xs text-c-accent mb-4 flex items-center gap-2">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
                [EXPERIENCE / BIO]
            </h3>
            <textarea name="bio" rows="4"
                      class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all resize-none"
                      placeholder="Расскажите о своём опыте, проектах, стажировках...">{{ old('bio', $user->bio) }}</textarea>
        </div>

        <div>
            <h3 class="font-mono text-xs text-c-accent mb-4 flex items-center gap-2">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
                [PORTFOLIO_LINKS]
            </h3>
            <div>
                <label class="block text-xs font-mono text-c-text-3 mb-1">GITHUB_URL</label>
                <input name="github_url" value="{{ old('github_url', $user->github_url) }}" type="url"
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all">
                @error('github_url')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
            </div>
            <div class="mt-4">
                <label class="block text-xs font-mono text-c-text-3 mb-1">OTHER_LINKS (по одной на строку)</label>
                <textarea name="portfolio_links" rows="3"
                          class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-3 py-2 text-sm text-c-text font-mono focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all resize-none"
                          placeholder="https://portfolio.dev&#10;https://behance.net/me">{{ old('portfolio_links', implode("\n", $user->portfolio_links ?? [])) }}</textarea>
                @error('portfolio_links')<p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
            </div>
        </div>

        <button type="submit"
                class="px-6 py-2 rounded-lg bg-c-primary text-c-text text-sm font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,.4)] transition-all">
            Сохранить профиль
        </button>
    </form>
</div>

<div class="rounded-xl border border-c-border-glow p-6 surface-card" >
    <h3 class="font-mono text-xs text-c-accent mb-4 flex items-center gap-2">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        [RESUME_MODULE]
    </h3>
    @if($user->resume_path)
        <div class="flex items-center gap-3 p-3 rounded-lg border border-c-accent-green/25 bg-c-accent-green/5 mb-4">
            <svg class="w-5 h-5 text-c-accent-green flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span class="text-sm text-c-accent-green font-mono">{{ basename($user->resume_path) }}</span>
            <form method="POST" action="{{ route('seeker.resume.delete') }}" class="ml-auto">
                @csrf @method('DELETE')
                <button type="submit" class="text-xs text-c-danger/70 hover:text-c-danger font-mono transition-colors">Удалить</button>
            </form>
        </div>
    @endif
    <form method="POST" action="{{ route('seeker.resume.upload') }}" enctype="multipart/form-data" class="flex items-center gap-3">
        @csrf
        <input type="file" name="resume" accept=".pdf,.doc,.docx"
               class="text-sm text-c-text-2 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-c-border-glow file:bg-c-bg-2 file:text-c-text-2 file:text-xs file:font-mono file:cursor-pointer hover:file:border-c-accent/40 transition-all">
        <button type="submit" class="px-4 py-1.5 rounded-lg border border-c-accent/30 text-c-accent text-xs font-mono hover:bg-c-accent/10 transition-all">
            Загрузить
        </button>
    </form>
    @error('resume')<p class="mt-2 text-xs text-c-danger font-mono">{{ $message }}</p>@enderror
    <p class="text-[.65rem] text-c-text-3 mt-2 font-mono">PDF, DOC, DOCX. Max: 5MB</p>
</div>
@endsection
