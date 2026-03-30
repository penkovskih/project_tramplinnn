@extends('layouts.guest')
@section('title', 'Вход')

@section('form')
    <div class="flex items-center gap-2 mb-6 font-mono text-xs text-c-accent/70">
        <span class="w-1.5 h-1.5 rounded-full bg-c-accent animate-pulse"></span>
        [SYS]: AUTH_MODULE — LOGIN
    </div>

    <h1 class="font-display text-2xl font-bold text-c-text mb-2">Войти в систему</h1>
    <p class="text-c-text-3 text-sm mb-8">Введите данные для входа в платформу</p>

    @if(session('status'))
        <div class="mb-4 text-sm font-mono text-c-accent-green">{{ session('status') }}</div>
    @endif

    <form method="POST" action="{{ route('login') }}" class="space-y-5">
        @csrf
        <div>
            <label class="block text-xs font-mono text-c-text-3 mb-1.5" for="email">EMAIL</label>
            <input id="email" name="email" type="email" value="{{ old('email') }}" required autofocus
                   class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3
                          focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all font-mono">
            @error('email')
                <p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label class="block text-xs font-mono text-c-text-3 mb-1.5" for="password">PASSWORD</label>
            <input id="password" name="password" type="password" required
                   class="w-full rounded-lg border border-c-border-glow bg-c-bg-2 px-4 py-2.5 text-sm text-c-text placeholder:text-c-text-3
                          focus:border-c-accent focus:ring-1 focus:ring-c-accent/30 transition-all font-mono">
            @error('password')
                <p class="mt-1 text-xs text-c-danger font-mono">{{ $message }}</p>
            @enderror
        </div>

        <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 text-sm text-c-text-2 cursor-pointer">
                <input type="checkbox" name="remember" class="rounded border-c-border-glow bg-c-bg-2 text-c-primary focus:ring-c-primary/30">
                Запомнить
            </label>
            @if (Route::has('password.request'))
                <a href="{{ route('password.request') }}" class="text-xs text-c-accent hover:text-c-accent/80 transition-colors">
                    Забыли пароль?
                </a>
            @endif
        </div>

        <button type="submit"
                class="w-full py-2.5 rounded-lg bg-c-primary text-c-text font-semibold text-sm
                       hover:shadow-[0_0_24px_rgba(108,99,255,.4)] transition-all">
            Войти
        </button>
    </form>

    <p class="mt-6 text-center text-sm text-c-text-3">
        Нет аккаунта?
        <a href="{{ route('register') }}" class="text-c-accent hover:text-c-accent/80 transition-colors">Зарегистрироваться</a>
    </p>
@endsection
