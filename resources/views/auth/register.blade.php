@extends('layouts.guest')
@section('title', 'Регистрация')

@section('form')
    <div class="flex items-center gap-2 mb-6 font-mono text-xs text-c-accent/70">
        <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
        [SYS]: AUTH_MODULE — REGISTRATION
    </div>

    <h1 class="font-display text-2xl font-bold text-c-text mb-2">Создать аккаунт</h1>
    <p class="text-c-text-3 text-sm mb-8">Присоединяйся к платформе для IT-специалистов</p>

    <form method="POST" action="{{ route('register') }}" class="space-y-5" x-data="{ role: '{{ old('role', 'seeker') }}' }">
        @csrf

        <div>
            <label class="block text-xs font-mono text-c-text-3 mb-2">ROLE_SELECT</label>
            <div class="flex gap-2">
                <button type="button" @click="role = 'seeker'"
                        :class="role === 'seeker' ? 'bg-c-primary text-c-text border-c-primary shadow-[0_0_16px_rgba(108,99,255,.3)]' : 'border-c-border-glow text-c-text-3 hover:border-c-accent/30'"
                        class="flex-1 py-2 rounded-lg border text-sm font-mono transition-all">
                    <svg class="inline w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    Студент
                </button>
                <button type="button" @click="role = 'employer'"
                        :class="role === 'employer' ? 'bg-c-primary text-c-text border-c-primary shadow-[0_0_16px_rgba(108,99,255,.3)]' : 'border-c-border-glow text-c-text-3 hover:border-c-accent/30'"
                        class="flex-1 py-2 rounded-lg border text-sm font-mono transition-all">
                    <svg class="inline w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
                    Работодатель
                </button>
            </div>
            <input type="hidden" name="role" :value="role">
            @error('role')
                <p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label class="block text-xs font-mono text-c-text-3 mb-1.5" for="name">NAME</label>
            <input id="name" name="name" type="text" value="{{ old('name') }}" required autofocus
                   class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3
                          focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                   placeholder="Имя">
            @error('name')
                <p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label class="block text-xs font-mono text-c-text-3 mb-1.5" for="email">EMAIL</label>
            <input id="email" name="email" type="email" value="{{ old('email') }}" required
                   class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3
                          focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all font-mono"
                   placeholder="you@example.com">
            @error('email')
                <p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>
            @enderror
        </div>

        <div x-show="role === 'employer'" x-cloak x-transition.opacity.duration.200ms
             class="space-y-5 border-l-2 border-c-primary/30 pl-4">
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1.5">COMPANY_NAME</label>
                    <input name="company_name" type="text" value="{{ old('company_name') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3
                                  focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                           placeholder="Название компании">
                    @error('company_name')
                        <p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>
                    @enderror
                </div>
                <div>
                    <label class="block text-xs font-mono text-c-text-3 mb-1.5">INN</label>
                    <input name="inn" type="text" value="{{ old('inn') }}"
                           class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3
                                  focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all font-mono"
                           placeholder="ИНН компании">
                </div>
        </div>

        <div x-show="role === 'seeker'" x-cloak x-transition.opacity.duration.200ms>
                <label class="block text-xs font-mono text-c-text-3 mb-1.5">UNIVERSITY</label>
                <input name="university" type="text" value="{{ old('university') }}"
                       class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3
                              focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all"
                       placeholder="Учебное заведение">
        </div>

        <div>
            <label class="block text-xs font-mono text-c-text-3 mb-1.5" for="password">PASSWORD</label>
            <input id="password" name="password" type="password" required
                   class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3
                          focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all font-mono"
                   placeholder="Минимум 8 символов">
            @error('password')
                <p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label class="block text-xs font-mono text-c-text-3 mb-1.5" for="password_confirmation">CONFIRM_PASSWORD</label>
            <input id="password_confirmation" name="password_confirmation" type="password" required
                   class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3
                          focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all font-mono"
                   placeholder="Повторите пароль">
        </div>

        <div class="flex items-start gap-2.5 mt-1" x-data="{ agreed: false }">
            <input type="checkbox" id="terms" name="terms" x-model="agreed" required
                   class="mt-0.5 w-4 h-4 rounded border-c-border-glow bg-c-bg-2 text-c-primary focus:ring-c-primary/30 focus:ring-offset-0 cursor-pointer">
            <label for="terms" class="text-xs text-c-text-3 leading-relaxed cursor-pointer select-none">
                Я принимаю условия <a href="{{ route('terms') }}" target="_blank" class="text-c-accent hover:text-c-accent/80 underline underline-offset-2 transition-colors">Пользовательского соглашения</a>
            </label>
        </div>
        @error('terms')
            <p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>
        @enderror

        <button type="submit"
                class="w-full py-2.5 rounded-lg bg-c-primary text-c-text font-semibold text-sm
                       hover:shadow-[0_0_24px_rgba(108,99,255,.4)] transition-all">
            Зарегистрироваться
        </button>
    </form>

    <p class="mt-6 text-center text-sm text-c-text-3">
        Уже есть аккаунт?
        <a href="{{ route('login') }}" class="text-c-accent hover:text-c-accent/80 transition-colors">Войти</a>
    </p>
@endsection
