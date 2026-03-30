@extends('layouts.app')
@section('title', $opportunity->title)

@section('content')
<div class="max-w-5xl mx-auto px-6 py-10">
    {{-- Breadcrumb --}}
    <div class="font-mono text-xs text-c-text-3 mb-6 flex items-center gap-2">
        <a href="{{ route('home') }}" class="hover:text-c-accent transition-colors">Главная</a>
        <span>/</span>
        <span class="text-c-accent">{{ $opportunity->title }}</span>
    </div>

    <div class="rounded-xl p-6 mb-6 surface-card" style="border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 4px 24px rgba(0,0,0,0.35);">
        <div class="flex items-start gap-4 mb-4">
            <div class="w-14 h-14 rounded-xl flex items-center justify-center font-mono text-lg font-bold text-c-text flex-shrink-0" style="background: rgba(108,99,255,0.15);">
                {{ mb_substr($opportunity->company->name ?? $opportunity->title, 0, 1) }}
            </div>
            <div class="flex-1 min-w-0">
                <h1 class="font-display text-2xl font-bold text-c-text mb-1">{{ $opportunity->title }}</h1>
                <div class="text-sm text-c-text-2">{{ $opportunity->company->name ?? '' }}</div>
            </div>
            @if($opportunity->is_featured)
                <span class="px-3 py-1 rounded-full text-xs font-mono bg-c-warning/10 border border-c-warning/30 text-c-warning flex-shrink-0">
                    <svg class="w-3 h-3 inline mr-1" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    FEATURED
                </span>
            @endif
        </div>

        <div class="font-mono text-xs text-c-text-3 flex flex-wrap gap-x-6 gap-y-1 mb-4">
            <span>[ID]: {{ $opportunity->id }}</span>
            <span>[TYPE]: {{ strtoupper($opportunity->type) }}</span>
            <span>[VIEWS]: {{ $opportunity->views_count ?? 0 }}</span>
            @if($opportunity->published_at)
                <span>[PUBLISHED]: {{ $opportunity->published_at->format('Y-m-d') }}</span>
            @endif
            @if($opportunity->deadline)
                <span>[DEADLINE]: {{ $opportunity->deadline->format('Y-m-d') }}</span>
            @endif
        </div>

        <div class="flex flex-wrap gap-2 mb-4">
            @php
                $typeBg = ['vacancy' => 'rgba(108,99,255,0.12)', 'internship' => 'rgba(46,213,115,0.1)', 'event' => 'rgba(255,165,2,0.1)'];
                $typeText = ['vacancy' => 'var(--c-primary)', 'internship' => 'var(--c-success)', 'event' => 'var(--c-warning)'];
                $typeLabels = ['vacancy' => 'Вакансия', 'internship' => 'Стажировка', 'event' => 'Событие'];
                $formatLabels = ['office' => 'Офис', 'remote' => 'Удалённо', 'hybrid' => 'Гибрид'];
                $gradeLabels = ['intern' => 'Intern', 'junior' => 'Junior', 'middle' => 'Middle'];
            @endphp
            <span class="px-2.5 py-0.5 rounded-full text-xs font-mono"
                  style="background: {{ $typeBg[$opportunity->type] ?? 'rgba(255,255,255,0.07)' }}; color: {{ $typeText[$opportunity->type] ?? 'var(--c-text-2)' }};">
                {{ $typeLabels[$opportunity->type] ?? $opportunity->type }}
            </span>
            @if($opportunity->grade)
                <span class="px-2.5 py-0.5 rounded-full text-xs font-mono" style="background: rgba(0,212,255,0.08); color: var(--c-accent);">
                    {{ $gradeLabels[$opportunity->grade] ?? $opportunity->grade }}
                </span>
            @endif
            @if($opportunity->format)
                <span class="px-2.5 py-0.5 rounded-full text-xs font-mono text-c-text-3" style="background: rgba(255,255,255,0.06);">
                    {{ $formatLabels[$opportunity->format] ?? $opportunity->format }}
                </span>
            @endif
            @if($opportunity->city_label)
                <span class="px-2.5 py-0.5 rounded-full text-xs font-mono text-c-text-3" style="background: rgba(255,255,255,0.06);">
                    <svg class="w-3 h-3 inline mr-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {{ $opportunity->city_label }}
                </span>
            @endif
        </div>

        @if($opportunity->salary_min || $opportunity->salary_max)
            <div class="font-mono text-lg font-bold text-c-accent mb-4">
                {{ number_format($opportunity->salary_min ?? 0, 0, '', ' ') }}–{{ number_format($opportunity->salary_max ?? 0, 0, '', ' ') }} ₽
            </div>
        @elseif($opportunity->prize)
            <div class="font-mono text-lg font-bold text-c-warning mb-4">
                <svg class="w-4 h-4 inline mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/></svg>
                Приз: {{ $opportunity->prize }}
            </div>
        @endif

        <div class="flex items-center gap-3">
            @auth
                @if(!$hasApplied && $opportunity->type !== 'event')
                    <form method="POST" action="{{ route('apply') }}" x-data="{ open: false }">
                        @csrf
                        <input type="hidden" name="opportunity_id" value="{{ $opportunity->id }}">
                        <button type="submit"
                                class="px-6 py-2.5 rounded-xl bg-c-primary text-c-text text-sm font-bold hover:shadow-[0_0_24px_rgba(108,99,255,.4)] transition-all">
                            Откликнуться
                        </button>
                    </form>
                @elseif($hasApplied)
                    <span class="px-6 py-2.5 rounded-xl border border-c-accent-green/30 text-c-accent-green text-sm font-mono">
                        [STATUS]: APPLIED
                    </span>
                @endif

                @if($opportunity->application_type === 'external' && $opportunity->application_url)
                    <a href="{{ $opportunity->application_url }}" target="_blank" rel="noopener noreferrer"
                       class="px-6 py-2.5 rounded-xl bg-c-accent text-c-bg text-sm font-bold hover:shadow-[0_0_24px_rgba(0,212,255,.4)] transition-all">
                        Перейти
                        <svg class="w-4 h-4 inline ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    </a>
                @endif

                <form method="POST" action="{{ route('favourite.toggle', $opportunity->id) }}">
                    @csrf
                    <button type="submit"
                            class="p-2.5 rounded-xl transition-all {{ $isFavourited ? 'text-c-danger' : 'text-c-text-3 hover:text-c-danger' }}"
                            style="{{ $isFavourited ? 'background:rgba(255,94,115,0.1);' : 'background:rgba(255,255,255,0.04);' }}"
                            title="{{ $isFavourited ? 'Убрать из избранного' : 'В избранное' }}">
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="{{ $isFavourited ? 'currentColor' : 'none' }}" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/>
                        </svg>
                    </button>
                </form>

                @if(auth()->user()->role === 'seeker' && $connections->count() > 0)
                    {{-- ── Peer Referral Button ── --}}
                    <div x-data="{ open: false, sent: false, peer: '', message: '' }" class="relative">
                        <button @click="open = true" type="button"
                                class="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-c-primary/30 text-c-primary text-sm font-semibold hover:bg-c-primary/10 transition-all">
                            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                            </svg>
                            Рекомендовать другу
                        </button>

                        {{-- Modal --}}
                        <div x-show="open" x-cloak
                             class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                             style="background:rgba(0,0,0,.7);">
                            <div @click.outside="open = false"
                                 class="w-full max-w-md rounded-2xl p-6"
                                 style="background:#09111e; border: 1px solid rgba(255,255,255,0.06); box-shadow: 0 24px 64px rgba(0,0,0,0.7);">
                                <div class="flex items-center justify-between mb-4">
                                    <h3 class="font-display text-base font-bold">Рекомендовать вакансию</h3>
                                    <button @click="open = false" type="button" class="text-c-text-3 hover:text-c-danger transition-colors">
                                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                    </button>
                                </div>

                                <template x-if="sent">
                                    <div class="text-center py-6">
                                        <div class="w-12 h-12 rounded-full bg-c-accent-green/20 border border-c-accent-green/40 flex items-center justify-center mx-auto mb-3">
                                            <svg class="w-6 h-6 text-c-accent-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                                        </div>
                                        <p class="font-mono text-sm text-c-accent-green">[OK]: Рекомендация отправлена!</p>
                                    </div>
                                </template>

                                <template x-if="!sent">
                                    <form @submit.prevent="
                                        if (!peer) return;
                                        fetch('{{ route('network.recommend') }}', {
                                            method: 'POST',
                                            headers: {
                                                'Content-Type': 'application/json',
                                                'X-CSRF-TOKEN': document.querySelector('[name=csrf-token]').content,
                                                'X-Requested-With': 'XMLHttpRequest'
                                            },
                                            body: JSON.stringify({ recommended_user_id: peer, opportunity_id: {{ $opportunity->id }}, message: message })
                                        }).then(r => r.ok ? (sent = true) : null);
                                    ">
                                        <div class="mb-4">
                                            <label class="block font-mono text-xs text-c-accent/80 mb-2 tracking-wider">[ВЫБЕРИТЕ КОНТАКТ]</label>
                                            <select x-model="peer"
                                                    class="w-full rounded-lg px-3 py-2.5 text-sm text-c-text focus:outline-none transition-colors"
                                                    style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.07); color: var(--c-text);">
                                                <option value="">— выберите друга —</option>
                                                @foreach($connections as $contact)
                                                    <option value="{{ $contact->id }}">{{ $contact->name }} {{ $contact->surname }}</option>
                                                @endforeach
                                            </select>
                                        </div>
                                        <div class="mb-5">
                                            <label class="block font-mono text-xs text-c-accent/80 mb-2 tracking-wider">[СООБЩЕНИЕ] <span class="text-c-text-3">(необязательно)</span></label>
                                            <textarea x-model="message" rows="2"
                                                      class="w-full rounded-lg px-3 py-2.5 text-sm text-c-text focus:outline-none transition-colors resize-none"
                                                      style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.07);"
                                                      placeholder="Почему ты советуешь эту вакансию?"></textarea>
                                        </div>
                                        <button type="submit"
                                                :disabled="!peer"
                                                :class="peer ? 'bg-c-primary hover:shadow-[0_0_20px_rgba(108,99,255,.4)]' : 'bg-c-bg-2 text-c-text-3 cursor-not-allowed'"
                                                class="w-full py-2.5 rounded-xl text-sm font-bold text-c-text transition-all">
                                            Отправить рекомендацию
                                        </button>
                                    </form>
                                </template>
                            </div>
                        </div>
                    </div>
                @endif
            @else
                <a href="{{ route('login') }}"
                   class="px-6 py-2.5 rounded-xl bg-c-primary text-c-text text-sm font-bold hover:shadow-[0_0_24px_rgba(108,99,255,.4)] transition-all">
                    Войти, чтобы откликнуться
                </a>
            @endauth
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-6">
            {{-- Description --}}
            <div class="rounded-xl p-6 surface-card" style="border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 2px 16px rgba(0,0,0,0.25);">
                <h2 class="font-display text-lg font-bold mb-4">Описание</h2>
                <div class="text-sm text-c-text-2 leading-relaxed whitespace-pre-line">{{ $opportunity->full_description ?? $opportunity->description }}</div>
            </div>

            @if($opportunity->tags)
                <div class="rounded-xl p-6 surface-card" style="border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 2px 16px rgba(0,0,0,0.25);">
                    <h2 class="font-display text-lg font-bold mb-4">Технологии</h2>
                    <div class="flex flex-wrap gap-2">
                        @foreach($opportunity->tags as $tag)
                            <span class="px-3 py-1 rounded-full text-xs font-mono" style="background: rgba(0,212,255,0.08); color: var(--c-accent);">{{ $tag }}</span>
                        @endforeach
                    </div>
                </div>
            @endif

            @if($opportunity->required_skills || $opportunity->preferred_skills)
                <div class="rounded-xl p-6 surface-card" style="border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 2px 16px rgba(0,0,0,0.25);">
                    <h2 class="font-display text-lg font-bold mb-4">Навыки</h2>
                    @auth
                        @php
                            $matchPercent = auth()->user()->skillMatchPercent($opportunity->required_skills ?? []);
                        @endphp
                        @if(!empty($opportunity->required_skills))
                        <div class="mb-4 flex items-center gap-3">
                            <div class="flex-1 h-2 rounded-full bg-c-bg-2 overflow-hidden">
                                <div class="h-full rounded-full transition-all {{ $matchPercent >= 80 ? 'bg-c-accent-green' : ($matchPercent >= 50 ? 'bg-c-warning' : 'bg-c-danger') }}"
                                     style="width: {{ $matchPercent }}%"></div>
                            </div>
                            <span class="font-mono text-xs {{ $matchPercent >= 80 ? 'text-c-accent-green' : ($matchPercent >= 50 ? 'text-c-warning' : 'text-c-danger') }}">
                                [MATCH]: {{ $matchPercent }}%
                            </span>
                            @if($matchPercent >= 80)
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-mono text-c-accent-green animate-pulse" style="background: rgba(46,213,115,0.1);">
                                    STRONG MATCH
                                </span>
                            @endif
                        </div>
                        @endif
                    @endauth
                    @if($opportunity->required_skills)
                        <div class="mb-3">
                            <span class="font-mono text-xs text-c-text-3">[REQUIRED]:</span>
                            <div class="flex flex-wrap gap-2 mt-2">
                                @foreach($opportunity->required_skills as $skill)
                                    @php
                                        $userHas = auth()->check() && in_array(mb_strtolower($skill), array_map('mb_strtolower', auth()->user()->skills ?? []));
                                    @endphp
                                    <span class="px-3 py-1 rounded-full text-xs font-mono {{ $userHas ? 'text-c-accent-green' : 'text-c-primary' }}"
                                          style="background: {{ $userHas ? 'rgba(46,213,115,0.1)' : 'rgba(108,99,255,0.1)' }};">
                                        {{ $skill }}
                                        @if($userHas)
                                            <svg class="w-3 h-3 inline ml-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                                        @endif
                                    </span>
                                @endforeach
                            </div>
                        </div>
                    @endif
                    @if($opportunity->preferred_skills)
                        <div>
                            <span class="font-mono text-xs text-c-text-3">[PREFERRED]:</span>
                            <div class="flex flex-wrap gap-2 mt-2">
                                @foreach($opportunity->preferred_skills as $skill)
                                    @php
                                        $userHas = auth()->check() && in_array(mb_strtolower($skill), array_map('mb_strtolower', auth()->user()->skills ?? []));
                                    @endphp
                                    <span class="px-3 py-1 rounded-full text-xs font-mono {{ $userHas ? 'text-c-accent-green' : 'text-c-text-3' }}"
                                          style="background: {{ $userHas ? 'rgba(46,213,115,0.08)' : 'rgba(255,255,255,0.05)' }};">
                                        {{ $skill }}
                                        @if($userHas)
                                            <svg class="w-3 h-3 inline ml-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                                        @endif
                                    </span>
                                @endforeach
                            </div>
                        </div>
                    @endif
                </div>
            @endif

            @if($opportunity->test_task)
                <div class="rounded-xl border border-c-warning/20 p-6" style="background:rgba(255,165,2,.04);">
                    <h2 class="font-display text-lg font-bold mb-2 text-c-warning flex items-center gap-2">
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                        Тестовое задание
                    </h2>
                    <p class="text-sm text-c-text-2">{{ $opportunity->test_task_desc ?? 'Предусмотрено тестовое задание' }}</p>
                </div>
            @endif
        </div>

        <div class="space-y-6">
            {{-- Company card --}}
            @if($opportunity->company)
                <div class="rounded-xl p-5 surface-card" style="border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 2px 16px rgba(0,0,0,0.25);">
                    <div class="font-mono text-xs text-c-text-3 mb-3">[COMPANY]</div>
                    <div class="flex items-center gap-3 mb-3">
                        <div class="w-10 h-10 rounded-lg flex items-center justify-center font-mono text-sm font-bold text-c-text" style="background: rgba(108,99,255,0.15);">
                            {{ $opportunity->company->logo_letter }}
                        </div>
                        <div>
                            <div class="text-sm font-semibold text-c-text">{{ $opportunity->company->name }}</div>
                            @if($opportunity->company->city)
                                <div class="text-xs text-c-text-3">{{ $opportunity->company->city }}</div>
                            @endif
                        </div>
                    </div>
                    @if($opportunity->company->website)
                        <a href="{{ $opportunity->company->website }}" target="_blank" rel="noopener noreferrer"
                           class="text-xs font-mono text-c-accent hover:text-c-accent/80 transition-colors">
                            {{ $opportunity->company->website }}
                        </a>
                    @endif
                    @if($opportunity->company->status === 'verified')
                        <div class="mt-3 font-mono text-xs text-c-accent-green flex items-center gap-1">
                            <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                            VERIFIED
                        </div>
                    @endif
                </div>
            @endif

            <div class="rounded-xl p-5 surface-card" style="border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 2px 16px rgba(0,0,0,0.25);">
                <div class="font-mono text-xs text-c-text-3 mb-3">[DETAILS]</div>
                <dl class="space-y-3 text-sm">
                    @if($opportunity->experience)
                        <div>
                            <dt class="text-xs font-mono text-c-text-3">EXPERIENCE</dt>
                            <dd class="text-c-text-2">{{ $opportunity->experience }}</dd>
                        </div>
                    @endif
                    @if($opportunity->education)
                        <div>
                            <dt class="text-xs font-mono text-c-text-3">EDUCATION</dt>
                            <dd class="text-c-text-2">{{ $opportunity->education }}</dd>
                        </div>
                    @endif
                    @if($opportunity->address)
                        <div>
                            <dt class="text-xs font-mono text-c-text-3">ADDRESS</dt>
                            <dd class="text-c-text-2">{{ $opportunity->address }}</dd>
                        </div>
                    @endif
                    @if($opportunity->team_size)
                        <div>
                            <dt class="text-xs font-mono text-c-text-3">TEAM_SIZE</dt>
                            <dd class="text-c-text-2">{{ $opportunity->team_size }}</dd>
                        </div>
                    @endif
                    @if($opportunity->event_date)
                        <div>
                            <dt class="text-xs font-mono text-c-text-3">EVENT_DATE</dt>
                            <dd class="text-c-text-2">
                                {{ $opportunity->event_date->format('d.m.Y') }}
                                @if($opportunity->event_date_end) — {{ $opportunity->event_date_end->format('d.m.Y') }} @endif
                            </dd>
                        </div>
                    @endif
                </dl>
            </div>
        </div>
    </div>

    @if($related->isNotEmpty())
        <section class="mt-12">
            <h2 class="font-display text-lg font-bold mb-6 flex items-center gap-2">
                <svg class="w-5 h-5 text-c-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                Похожие предложения
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                @foreach($related as $rel)
                    <a href="{{ route('vacancy.show', $rel->id) }}" class="group rounded-xl p-4 transition-all surface-card"
                       style="border: 1px solid rgba(255,255,255,0.04); box-shadow: 0 2px 12px rgba(0,0,0,0.2);"
                       onmouseenter="this.style.borderColor='rgba(108,99,255,0.3)';this.style.boxShadow='0 4px 20px rgba(0,0,0,0.35)';"
                       onmouseleave="this.style.borderColor='rgba(255,255,255,0.04)';this.style.boxShadow='0 2px 12px rgba(0,0,0,0.2)';">
                        <div class="flex items-center gap-3 mb-2">
                            <div class="w-9 h-9 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-c-text" style="background: rgba(108,99,255,0.15);">
                                {{ $rel->company->logo_letter ?? '?' }}
                            </div>
                            <div class="min-w-0">
                                <div class="text-sm font-semibold text-c-text group-hover:text-c-accent truncate transition-colors">{{ $rel->title }}</div>
                                <div class="text-xs text-c-text-3">{{ $rel->company->name ?? '' }}</div>
                            </div>
                        </div>
                        @if($rel->salary_min || $rel->salary_max)
                            <div class="font-mono text-xs text-c-accent">{{ number_format($rel->salary_min ?? 0, 0, '', ' ') }}–{{ number_format($rel->salary_max ?? 0, 0, '', ' ') }} ₽</div>
                        @endif
                    </a>
                @endforeach
            </div>
        </section>
    @endif
</div>
@endsection
