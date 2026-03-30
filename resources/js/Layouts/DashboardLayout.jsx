import { Link, usePage } from '@inertiajs/react';

export default function DashboardLayout({ sidebar, children }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    return (
        <div className="min-h-screen" style={{ background: '#050810' }}>
            <style>{`
                .cyber-sidebar-btn { transition: all 0.2s; border-left: 2px solid transparent; }
                .cyber-sidebar-btn:hover { border-left-color: rgba(0,245,255,0.5); background: rgba(0,245,255,0.05); color: #00f5ff; }
                .cyber-sidebar-btn.active { border-left-color: #00f5ff; background: rgba(0,245,255,0.08); color: #00f5ff; }
                .cyber-logo-flicker { animation: text-flicker 8s infinite; }
                @keyframes text-flicker {
                    0%,19.9%,22%,62.9%,64%,64.9%,70%,100%{opacity:1}
                    20%,21.9%,63%,63.9%,65%,69.9%{opacity:0.7}
                }
            `}</style>

            <header className="sticky top-0 z-50 h-16 border-b"
                style={{ background: 'rgba(5,8,16,0.95)', backdropFilter: 'blur(20px)', borderColor: 'rgba(0,245,255,0.1)' }}>
                <div className="max-w-[1600px] mx-auto px-6 h-full flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-2.5 shrink-0">
                        <span className="text-2xl">🚀</span>
                        <span className="font-black text-xl tracking-tight cyber-logo-flicker"
                            style={{ color: '#00f5ff', textShadow: '0 0 20px rgba(0,245,255,0.8)' }}>ТРАМПЛИН</span>
                    </Link>
                    <nav className="hidden md:flex gap-1 flex-1">
                        <Link href="/" className="px-3 py-1.5 rounded text-sm font-medium text-gray-500 transition hover:text-[#00f5ff]">
                            Карта возможностей
                        </Link>
                        <span className="px-3 py-1.5 rounded text-sm font-medium text-gray-600 cursor-default">Мероприятия</span>
                        <span className="px-3 py-1.5 rounded text-sm font-medium text-gray-600 cursor-default">Компании</span>
                    </nav>
                    <div className="flex gap-2 items-center">
                        <Link href={route('dashboard')}
                            className="px-4 py-2 rounded-lg text-sm font-bold border transition"
                            style={{ borderColor: 'rgba(0,245,255,0.3)', color: '#00f5ff' }}>
                            Личный кабинет
                        </Link>
                        <Link href={route('logout')} method="post" as="button"
                            className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-500 hover:text-[#ff00aa] transition">
                            Выйти
                        </Link>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-[260px_1fr] min-h-[calc(100vh-64px)]">
                <aside className="border-r p-5 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto flex flex-col gap-0.5"
                    style={{ background: 'rgba(8,14,28,0.95)', borderColor: 'rgba(0,245,255,0.08)' }}>
                    {sidebar}

                    {user && (
                        <Link href={route('seeker.profile')} className="mt-auto pt-4 border-t flex items-center gap-3"
                            style={{ borderColor: 'rgba(0,245,255,0.08)' }}>
                            <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
                                style={{ background: 'rgba(0,245,255,0.1)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.3)', boxShadow: '0 0 12px rgba(0,245,255,0.2)' }}>
                                {user.name?.[0] || '?'}
                            </div>
                            <div className="min-w-0">
                                <div className="text-sm font-semibold text-white truncate">{user.name}</div>
                                <div className="text-xs font-mono" style={{ color: '#00f5ff', opacity: 0.6 }}>{user.role}</div>
                            </div>
                        </Link>
                    )}
                </aside>

                <main className="p-8 min-w-0" style={{ background: '#070d1c', color: 'rgba(220,235,255,0.88)' }}>
                    {children}
                </main>
            </div>
        </div>
    );
}
