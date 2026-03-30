@php
    $themeSectionId = $themeSectionId ?? 'appearance';
    $themeWrapperClass = $themeWrapperClass ?? 'space-y-4 max-w-2xl mb-8';
    $themeUser = auth()->user();
@endphp

<div id="{{ $themeSectionId }}" class="{{ $themeWrapperClass }}"
     x-data="{
        theme: '{{ $themeUser?->theme ?? 'dark' }}',
        loading: false,
        setTheme(t) {
            this.theme = t;
            document.documentElement.setAttribute('data-theme', t);
            this.loading = true;
            fetch('{{ route('theme.update') }}', {
                method: 'PATCH',
                headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content, 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify({ theme: t })
            }).finally(() => { this.loading = false; });
        }
     }">
    <h2 class="font-mono text-xs text-c-accent/80 tracking-wider uppercase">[APPEARANCE]</h2>
    <div class="rounded-xl border border-c-border-glow p-5 surface-card">
        <div class="flex items-center justify-between mb-4 gap-3">
            <div>
                <div class="text-sm font-semibold text-c-text">Тема интерфейса</div>
                <div class="text-xs text-c-text-3 mt-0.5">Выберите тёмную или светлую тему</div>
            </div>
            <span x-show="loading" class="font-mono text-xs text-c-text-3 animate-pulse">сохранение...</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button type="button" @click="setTheme('dark')"
                    :class="theme === 'dark' ? 'border-c-primary ring-1 ring-c-primary/40' : 'border-c-border-glow hover:border-c-primary/40'"
                    class="rounded-xl border-2 overflow-hidden transition-all focus:outline-none text-left">
                <div class="h-20 w-full flex flex-col gap-1.5 p-3" style="background:#040810;">
                    <div class="flex gap-1.5 items-center">
                        <div class="w-2 h-2 rounded-full" style="background:#FF5E73;"></div>
                        <div class="w-12 h-1.5 rounded-full" style="background:rgba(0,212,255,.3);"></div>
                    </div>
                    <div class="w-full h-1.5 rounded-full" style="background:rgba(11,21,37,.8);"></div>
                    <div class="w-3/4 h-1.5 rounded-full" style="background:rgba(11,21,37,.8);"></div>
                    <div class="w-1/2 h-1.5 rounded-full" style="background:rgba(108,99,255,.4);"></div>
                </div>
                <div class="flex items-center justify-between px-3 py-2 border-t border-c-border-glow">
                    <span class="font-mono text-xs text-c-text">DARK</span>
                    <svg x-show="theme === 'dark'" class="w-4 h-4 text-c-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
            </button>
            <button type="button" @click="setTheme('light')"
                    :class="theme === 'light' ? 'border-c-primary ring-1 ring-c-primary/40' : 'border-c-border-glow hover:border-c-primary/40'"
                    class="rounded-xl border-2 overflow-hidden transition-all focus:outline-none text-left">
                <div class="h-20 w-full flex flex-col gap-1.5 p-3" style="background:#F5F7FA;">
                    <div class="flex gap-1.5 items-center">
                        <div class="w-2 h-2 rounded-full" style="background:#DC3545;"></div>
                        <div class="w-12 h-1.5 rounded-full" style="background:rgba(91,82,224,.25);"></div>
                    </div>
                    <div class="w-full h-1.5 rounded-full" style="background:rgba(91,82,224,.1);"></div>
                    <div class="w-3/4 h-1.5 rounded-full" style="background:rgba(91,82,224,.1);"></div>
                    <div class="w-1/2 h-1.5 rounded-full" style="background:rgba(91,82,224,.2);"></div>
                </div>
                <div class="flex items-center justify-between px-3 py-2 border-t border-c-border-glow">
                    <span class="font-mono text-xs text-c-text">LIGHT</span>
                    <svg x-show="theme === 'light'" class="w-4 h-4 text-c-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
            </button>
        </div>
    </div>
</div>