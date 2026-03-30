<a href="{{ route('seeker.dashboard') }}"
   @class([
       'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all',
       'bg-c-accent/10 text-c-accent shadow-[0_0_0_2px_rgba(0,212,255,0.18)]' => request()->routeIs('seeker.dashboard'),
       'text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent' => !request()->routeIs('seeker.dashboard'),
   ])>
    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
    Личный кабинет
</a>
<a href="{{ route('seeker.profile') }}"
   @class([
       'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all',
       'bg-c-accent/10 text-c-accent shadow-[0_0_0_2px_rgba(0,212,255,0.18)]' => request()->routeIs('seeker.profile'),
       'text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent' => !request()->routeIs('seeker.profile'),
   ])>
    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    Профиль
</a>
<a href="{{ route('seeker.applications') }}"
   @class([
       'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all',
       'bg-c-accent/10 text-c-accent shadow-[0_0_0_2px_rgba(0,212,255,0.18)]' => request()->routeIs('seeker.applications'),
       'text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent' => !request()->routeIs('seeker.applications'),
   ])>
    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
    Отклики
</a>
<a href="{{ route('seeker.favourites') }}"
   @class([
       'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all',
       'bg-c-accent/10 text-c-accent shadow-[0_0_0_2px_rgba(0,212,255,0.18)]' => request()->routeIs('seeker.favourites'),
       'text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent' => !request()->routeIs('seeker.favourites'),
   ])>
    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/></svg>
    Избранное
</a>
<a href="{{ route('seeker.networking') }}"
   @class([
       'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all',
       'bg-c-accent/10 text-c-accent shadow-[0_0_0_2px_rgba(0,212,255,0.18)]' => request()->routeIs('seeker.networking'),
       'text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent' => !request()->routeIs('seeker.networking'),
   ])>
    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
    Нетворкинг
</a>
<a href="{{ route('seeker.privacy') }}"
   @class([
       'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all',
       'bg-c-accent/10 text-c-accent shadow-[0_0_0_2px_rgba(0,212,255,0.18)]' => request()->routeIs('seeker.privacy'),
       'text-c-text-2 hover:bg-c-accent/5 hover:text-c-accent' => !request()->routeIs('seeker.privacy'),
   ])>
    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
    Приватность
</a>
