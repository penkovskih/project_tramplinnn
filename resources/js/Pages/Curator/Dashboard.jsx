import { useState, useEffect, useRef } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';

function BackgroundGrid() {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let raf, t = 0;
        const resize = () => { canvas.width = canvas.offsetWidth * 2; canvas.height = canvas.offsetHeight * 2; ctx.scale(2, 2); };
        resize();
        window.addEventListener('resize', resize);
        const W = () => canvas.offsetWidth, H = () => canvas.offsetHeight;
        const nodes = [
            { x: 0.08, y: 0.15, r: 2.5, c: '#3b7a8a' }, { x: 0.92, y: 0.1, r: 2, c: '#5b4f8a' },
            { x: 0.45, y: 0.45, r: 3, c: '#3a7a6a' }, { x: 0.15, y: 0.75, r: 2.5, c: '#4a6a5a' },
            { x: 0.82, y: 0.55, r: 2, c: '#6a4a7a' }, { x: 0.35, y: 0.88, r: 2, c: '#3b7a8a' },
            { x: 0.7, y: 0.25, r: 2.5, c: '#5b4f8a' }, { x: 0.55, y: 0.7, r: 2, c: '#3a7a6a' },
        ];
        const edges = [[0,2],[1,6],[2,3],[2,4],[3,5],[4,7],[5,7],[1,4],[0,3]];
        function draw() {
            t += 0.004;
            const w = W(), h = H();
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = 'rgba(0,245,255,0.012)';
            ctx.lineWidth = 0.5;
            const gs = 80;
            for (let x = 0; x < w; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
            for (let y = 0; y < h; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
            edges.forEach(([a, b]) => {
                ctx.strokeStyle = nodes[a].c + '0c';
                ctx.beginPath(); ctx.moveTo(nodes[a].x * w, nodes[a].y * h); ctx.lineTo(nodes[b].x * w, nodes[b].y * h); ctx.stroke();
            });
            nodes.forEach((n, i) => {
                const nx = n.x * w, ny = n.y * h, pulse = 1 + Math.sin(t * 2 + i) * 0.25;
                const grd = ctx.createRadialGradient(nx, ny, 0, nx, ny, n.r * 5 * pulse);
                grd.addColorStop(0, n.c + '0f'); grd.addColorStop(1, n.c + '00');
                ctx.fillStyle = grd;
                ctx.beginPath(); ctx.arc(nx, ny, n.r * 5 * pulse, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = n.c + '50';
                ctx.beginPath(); ctx.arc(nx, ny, n.r * pulse, 0, Math.PI * 2); ctx.fill();
            });
            raf = requestAnimationFrame(draw);
        }
        draw();
        return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
    }, []);
    return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
}

function NavItem({ active, icon, label, badge, badgeColor, onClick }) {
    return (
        <button onClick={onClick}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left"
            style={{
                background: active ? 'rgba(0,200,220,0.08)' : 'transparent',
                color: active ? '#00dce8' : 'rgba(255,255,255,0.5)',
                border: active ? '1px solid rgba(0,200,220,0.2)' : '1px solid transparent',
                boxShadow: active ? '0 0 16px rgba(0,200,220,0.06)' : 'none',
            }}>
            <span className="text-base w-5 text-center">{icon}</span>
            <span className="flex-1">{label}</span>
            {badge > 0 && (
                <span className="ml-auto text-[10px] font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5"
                    style={{ background: `${badgeColor || 'rgba(220,38,38,0.2)'}`, color: badgeColor ? badgeColor.replace('0.2', '1') : '#f87171', border: `1px solid ${badgeColor || 'rgba(220,38,38,0.3)'}` }}>
                    {badge}
                </span>
            )}
        </button>
    );
}

const OPP_STATUS = {
    pending:  { label: 'На модерации', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', glow: '0 0 10px rgba(245,158,11,0.15)' },
    active:   { label: 'Опубликовано', color: '#00ff9d', bg: 'rgba(0,255,157,0.08)', border: 'rgba(0,255,157,0.25)', glow: '0 0 10px rgba(0,255,157,0.15)' },
    rejected: { label: 'Отклонена',    color: '#f87171', bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.25)', glow: '0 0 10px rgba(248,113,113,0.15)' },
    draft:    { label: 'Черновик',     color: '#94a3b8', bg: 'rgba(148,163,184,0.08)', border: 'rgba(148,163,184,0.15)', glow: 'none' },
    closed:   { label: 'Закрыта',     color: '#94a3b8', bg: 'rgba(148,163,184,0.08)', border: 'rgba(148,163,184,0.15)', glow: 'none' },
};

const COMP_STATUS = {
    pending:  { label: 'На проверке',    color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)' },
    verified: { label: 'Верифицирована', color: '#00ff9d', bg: 'rgba(0,255,157,0.08)', border: 'rgba(0,255,157,0.25)' },
    rejected: { label: 'Отклонена',      color: '#f87171', bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.25)' },
};

const ROLE_MAP = {
    seeker:   { label: 'Студент',      color: '#00dce8', bg: 'rgba(0,200,220,0.08)' },
    employer: { label: 'Работодатель', color: '#a78bfa', bg: 'rgba(120,80,200,0.08)' },
    curator:  { label: 'Модератор',    color: '#f59e0b', bg: 'rgba(245,158,11,0.08)' },
};

const TYPE_L = { vacancy: 'Вакансия', internship: 'Стажировка', event: 'Мероприятие' };

function formatDate(d) {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });
}
function formatDateShort(d) {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' });
}

export default function Dashboard({ pendingOpportunities = [], companies = [], users = [], tags = {} }) {
    const [tab, setTab] = useState('overview');
    const [modFilter, setModFilter] = useState('all');
    const [compFilter, setCompFilter] = useState('all');
    const [userSearch, setUserSearch] = useState('');
    const [rejectModal, setRejectModal] = useState(null);
    const [rejectReason, setRejectReason] = useState('');

    const pendingCount = pendingOpportunities.filter(o => o.status === 'pending').length;
    const pendingCompCount = companies.filter(c => c.status === 'pending').length;
    const totalUsers = users.length;

    const filteredMod = modFilter === 'all'
        ? pendingOpportunities
        : modFilter === 'pending'
            ? pendingOpportunities.filter(o => o.status === 'pending')
            : pendingOpportunities.filter(o => o.type === modFilter);
    const filteredComp = compFilter === 'all' ? companies : companies.filter(c => c.status === compFilter);
    const filteredUsers = userSearch
        ? users.filter(u =>
            (u.name || '').toLowerCase().includes(userSearch.toLowerCase()) ||
            (u.email || '').toLowerCase().includes(userSearch.toLowerCase()) ||
            String(u.id).includes(userSearch))
        : users;

    const handleApprove = (id) => {
        router.patch(route('curator.opportunity.approve', id), {}, { preserveScroll: true });
    };
    const handleReject = (id) => {
        router.patch(route('curator.opportunity.reject', id), { reason: rejectReason }, { preserveScroll: true });
        setRejectModal(null);
        setRejectReason('');
    };
    const handleCompanyVerify = (id) => {
        router.patch(route('curator.company.verify', id), {}, { preserveScroll: true });
    };
    const handleCompanyReject = (id) => {
        router.patch(route('curator.company.reject', id), {}, { preserveScroll: true });
    };
    const handleBan = (id) => {
        router.patch(route('curator.user.ban', id), {}, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Панель куратора — Трамплин" />
            <style>{`
                select option { background: #0a1628; color: #fff; }
            `}</style>

            {rejectModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center" onClick={() => setRejectModal(null)}>
                    <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />
                    <div className="relative z-10 w-full max-w-md rounded-2xl p-7" onClick={e => e.stopPropagation()} style={{
                        background: 'rgba(8,14,32,0.95)',
                        border: '1px solid rgba(248,113,113,0.2)',
                        boxShadow: '0 8px 48px rgba(0,0,0,0.5), 0 0 30px rgba(248,113,113,0.08)',
                    }}>
                        <h3 className="text-lg font-bold text-white mb-1">Отклонить вакансию</h3>
                        <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>Укажите причину отклонения</p>
                        <textarea value={rejectReason} onChange={e => setRejectReason(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none h-28 resize-none"
                            style={{ background: 'rgba(5,10,30,0.8)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff' }}
                            placeholder="Причина отклонения..." autoFocus />
                        <div className="flex gap-3 mt-4">
                            <button onClick={() => handleReject(rejectModal)}
                                className="flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-200"
                                style={{ background: 'rgba(220,38,38,0.15)', color: '#f87171', border: '1px solid rgba(220,38,38,0.3)' }}
                                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(220,38,38,0.2)'}
                                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                                Отклонить
                            </button>
                            <button onClick={() => setRejectModal(null)}
                                className="px-6 py-3 rounded-xl text-sm font-medium transition"
                                style={{ color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                Отмена
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="min-h-screen flex" style={{ background: '#050810' }}>
                <BackgroundGrid />

                <aside className="relative z-10 w-[260px] shrink-0 border-r flex flex-col"
                    style={{ background: 'rgba(6,10,24,0.95)', borderColor: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)' }}>

                    <div className="px-5 py-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                        <Link href="/" className="flex items-center gap-2.5">
                            <span className="text-2xl">🚀</span>
                            <span className="font-extrabold text-lg tracking-tight" style={{
                                background: 'linear-gradient(135deg, #00f5ff 0%, #a855f7 100%)',
                                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                            }}>ТРАМПЛИН</span>
                        </Link>
                    </div>

                    <div className="px-5 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
                                style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.25)' }}>
                                🛡️
                            </div>
                            <div>
                                <div className="text-sm font-bold text-white">Admin Panel</div>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                                    style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.2)' }}>
                                    SUPERUSER
                                </span>
                            </div>
                        </div>
                    </div>

                    <nav className="flex-1 p-3 space-y-1">
                        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.2)' }}>Навигация</div>
                        <NavItem active={tab === 'overview'}   icon="📊" label="Dashboard"              onClick={() => setTab('overview')} />
                        <NavItem active={tab === 'moderation'} icon="🛡️" label="Модерация"    badge={pendingCount}     badgeColor="rgba(220,38,38,0.2)" onClick={() => setTab('moderation')} />
                        <NavItem active={tab === 'users'}      icon="👥" label="Пользователи"           onClick={() => setTab('users')} />
                        <NavItem active={tab === 'companies'}  icon="🏢" label="Компании"     badge={pendingCompCount} badgeColor="rgba(245,158,11,0.2)" onClick={() => setTab('companies')} />
                        <NavItem active={tab === 'tags'}       icon="🏷️" label="Теги"                   onClick={() => setTab('tags')} />
                    </nav>

                    <div className="p-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
                                style={{ background: 'rgba(245,158,11,0.12)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.25)' }}>
                                К
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="text-sm font-semibold text-white truncate">Куратор</div>
                                <div className="text-[11px]" style={{ color: 'rgba(255,255,255,0.3)' }}>curator@tramplin.ru</div>
                            </div>
                        </div>
                        <Link href={route('logout')} method="post" as="button"
                            className="mt-3 w-full text-xs font-medium py-2 rounded-lg transition text-center"
                            style={{ color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.06)' }}>
                            Выйти
                        </Link>
                    </div>
                </aside>

                <div className="relative z-10 flex-1 flex flex-col min-w-0">

                    <header className="h-16 border-b flex items-center gap-4 px-8 shrink-0"
                        style={{ background: 'rgba(6,10,24,0.9)', borderColor: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)' }}>
                        <div className="relative flex-1 max-w-md">
                            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'rgba(255,255,255,0.25)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                            </svg>
                            <input type="text" placeholder="Поиск по ID, email, имени..." value={userSearch}
                                onChange={e => { setUserSearch(e.target.value); if (e.target.value) setTab('users'); }}
                                className="w-full pl-10 pr-4 py-2 rounded-xl text-sm outline-none"
                                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: '#fff' }} />
                        </div>
                        <div className="flex items-center gap-3 ml-auto">
                            <div className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.2)' }}>
                                {new Date().toLocaleDateString('ru-RU')} · {new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            <div className="w-px h-6" style={{ background: 'rgba(255,255,255,0.06)' }} />
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full" style={{ background: '#00ff9d', boxShadow: '0 0 6px #00ff9d' }} />
                                <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>System Online</span>
                            </div>
                        </div>
                    </header>

                    <main className="flex-1 p-8 overflow-y-auto max-h-[calc(100vh-64px)]">

                        {tab === 'overview' && (
                            <div>
                                <h1 className="text-2xl font-extrabold text-white mb-1">Command Center</h1>
                                <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.35)' }}>Обзор системы и модерационная очередь</p>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                    {[
                                        { icon: '🛡️', label: 'На модерации', val: pendingCount, color: '#f59e0b', glow: 'rgba(245,158,11,0.12)' },
                                        { icon: '👥', label: 'Всего пользователей', val: totalUsers, color: '#00dce8', glow: 'rgba(0,200,220,0.12)' },
                                        { icon: '🏢', label: 'Компаний', val: companies.length, color: '#a78bfa', glow: 'rgba(120,80,200,0.12)' },
                                        { icon: '📋', label: 'Всего вакансий', val: pendingOpportunities.length, color: '#00ff9d', glow: 'rgba(0,255,157,0.12)' },
                                    ].map(m => (
                                        <div key={m.label} className="rounded-xl p-5 transition-all duration-200" style={{
                                            background: 'rgba(8,14,32,0.85)',
                                            border: '1px solid rgba(255,255,255,0.05)',
                                            boxShadow: `0 0 24px ${m.glow}`,
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.borderColor = `${m.color}30`}
                                        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}>
                                            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3"
                                                style={{ background: m.glow, border: `1px solid ${m.color}25` }}>{m.icon}</div>
                                            <div className="text-2xl font-extrabold mb-0.5" style={{ color: m.color }}>{m.val}</div>
                                            <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{m.label}</div>
                                        </div>
                                    ))}
                                </div>

                                <div className="rounded-xl p-6 mb-6" style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div className="flex items-center justify-between mb-5">
                                        <h2 className="font-bold text-white flex items-center gap-2">
                                            Очередь модерации
                                            {pendingCount > 0 && <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#f59e0b', boxShadow: '0 0 6px #f59e0b' }} />}
                                        </h2>
                                        <button onClick={() => setTab('moderation')} className="text-xs font-medium transition"
                                            style={{ color: 'rgba(0,200,220,0.7)' }}>Все вакансии →</button>
                                    </div>
                                    {pendingCount === 0 ? (
                                        <div className="text-center py-10" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                            <div className="text-3xl mb-2">✅</div>
                                            <div className="text-sm font-semibold text-white">Всё проверено</div>
                                            <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>Нет вакансий на модерации</div>
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            {pendingOpportunities.filter(o => o.status === 'pending').slice(0, 5).map(o => (
                                                <div key={o.id} className="flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200"
                                                    style={{ background: 'rgba(245,158,11,0.03)', border: '1px solid rgba(245,158,11,0.08)' }}
                                                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.2)'}
                                                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.08)'}>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="font-semibold text-sm text-white">{o.title}</div>
                                                        <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                                            {o.company?.name} · <span className="font-mono" style={{ color: 'rgba(255,255,255,0.2)' }}>ID:{o.id}</span> · {formatDateShort(o.created_at)}
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <button onClick={() => handleApprove(o.id)} className="p-2 rounded-lg transition-all duration-200"
                                                            style={{ color: '#00ff9d', border: '1px solid rgba(0,255,157,0.15)' }}
                                                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,255,157,0.08)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(0,255,157,0.15)'; }}
                                                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                                        </button>
                                                        <button onClick={() => setRejectModal(o.id)} className="p-2 rounded-lg transition-all duration-200"
                                                            style={{ color: '#f87171', border: '1px solid rgba(248,113,113,0.15)' }}
                                                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.08)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(220,38,38,0.15)'; }}
                                                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    {[
                                        { label: 'Роли пользователей', items: [
                                            { k: 'Студентов', v: users.filter(u => u.role === 'seeker').length, c: '#00dce8' },
                                            { k: 'Работодателей', v: users.filter(u => u.role === 'employer').length, c: '#a78bfa' },
                                            { k: 'Модераторов', v: users.filter(u => u.role === 'curator').length, c: '#f59e0b' },
                                        ]},
                                        { label: 'Вакансии по типу', items: [
                                            { k: 'Вакансий', v: pendingOpportunities.filter(o => o.type === 'vacancy').length, c: '#00dce8' },
                                            { k: 'Стажировок', v: pendingOpportunities.filter(o => o.type === 'internship').length, c: '#a78bfa' },
                                            { k: 'Мероприятий', v: pendingOpportunities.filter(o => o.type === 'event').length, c: '#f59e0b' },
                                        ]},
                                        { label: 'Компании', items: [
                                            { k: 'Верифицированы', v: companies.filter(c => c.status === 'verified').length, c: '#00ff9d' },
                                            { k: 'На проверке', v: pendingCompCount, c: '#f59e0b' },
                                            { k: 'Отклонены', v: companies.filter(c => c.status === 'rejected').length, c: '#f87171' },
                                        ]},
                                    ].map(block => (
                                        <div key={block.label} className="rounded-xl p-5" style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <h3 className="text-xs font-bold mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>{block.label}</h3>
                                            <div className="space-y-3">
                                                {block.items.map(item => (
                                                    <div key={item.k} className="flex items-center justify-between">
                                                        <span className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>{item.k}</span>
                                                        <span className="text-sm font-bold" style={{ color: item.c }}>{item.v}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {tab === 'moderation' && (
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h1 className="text-2xl font-extrabold text-white mb-1">Модерация вакансий</h1>
                                        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>{pendingCount} ожидают проверки · {pendingOpportunities.length} всего</p>
                                    </div>
                                </div>

                                <div className="flex gap-2 mb-6">
                                    {[['all', 'Все'], ['pending', '⏳ На модерации'], ['vacancy', '💼 Вакансии'], ['internship', '🎓 Стажировки'], ['event', '🎯 Мероприятия']].map(([val, lbl]) => (
                                        <button key={val} onClick={() => setModFilter(val)}
                                            className="px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                                            style={{
                                                background: modFilter === val ? 'rgba(0,200,220,0.1)' : 'transparent',
                                                color: modFilter === val ? '#00dce8' : 'rgba(255,255,255,0.4)',
                                                border: modFilter === val ? '1px solid rgba(0,200,220,0.3)' : '1px solid rgba(255,255,255,0.06)',
                                            }}>
                                            {lbl}
                                        </button>
                                    ))}
                                </div>

                                <div className="rounded-xl overflow-hidden" style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="text-left text-[11px] uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.25)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                <th className="px-5 py-3.5">ID</th>
                                                <th className="px-5 py-3.5">Позиция</th>
                                                <th className="px-5 py-3.5">Компания</th>
                                                <th className="px-5 py-3.5">Тип</th>
                                                <th className="px-5 py-3.5">Создано</th>
                                                <th className="px-5 py-3.5">Статус</th>
                                                <th className="px-5 py-3.5 text-right">Действия</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredMod.length === 0 ? (
                                                <tr><td colSpan={7} className="text-center py-16">
                                                    <div className="text-3xl mb-2">✅</div>
                                                    <div className="font-bold text-white">Всё проверено</div>
                                                    <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>Нет вакансий для отображения</div>
                                                </td></tr>
                                            ) : filteredMod.map(o => {
                                                const s = OPP_STATUS[o.status] || OPP_STATUS.pending;
                                                return (
                                                    <tr key={o.id} className="transition-all duration-200"
                                                        style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                                                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,200,220,0.02)'}
                                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                                        <td className="px-5 py-4">
                                                            <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>#{o.id}</span>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <div className="font-semibold text-white">{o.title}</div>
                                                            <div className="text-[11px] font-mono mt-0.5" style={{ color: 'rgba(255,255,255,0.15)' }}>
                                                                {o.grade || '—'} · {o.format || '—'} · {o.city_label || o.city || '—'}
                                                            </div>
                                                        </td>
                                                        <td className="px-5 py-4" style={{ color: 'rgba(255,255,255,0.6)' }}>{o.company?.name || '—'}</td>
                                                        <td className="px-5 py-4">
                                                            <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.45)' }}>{TYPE_L[o.type] || o.type}</span>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.25)' }}>{formatDateShort(o.created_at)}</span>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold"
                                                                style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, boxShadow: s.glow }}>
                                                                {s.label}
                                                            </span>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            {o.status === 'pending' ? (
                                                                <div className="flex gap-2 justify-end">
                                                                    <button onClick={() => handleApprove(o.id)} className="p-2 rounded-lg transition-all duration-200"
                                                                        style={{ color: '#00ff9d', border: '1px solid rgba(0,255,157,0.15)' }}
                                                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,255,157,0.08)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(0,255,157,0.2)'; }}
                                                                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
                                                                        title="Одобрить">
                                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                                                    </button>
                                                                    <button onClick={() => setRejectModal(o.id)} className="p-2 rounded-lg transition-all duration-200"
                                                                        style={{ color: '#f87171', border: '1px solid rgba(248,113,113,0.15)' }}
                                                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.08)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(220,38,38,0.2)'; }}
                                                                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
                                                                        title="Отклонить">
                                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                                                    </button>
                                                                </div>
                                                            ) : (
                                                                <div className="text-xs font-mono text-right" style={{ color: 'rgba(255,255,255,0.15)' }}>—</div>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>

                                {filteredMod.some(o => o.status === 'pending') && (
                                    <div className="mt-6 space-y-3">
                                        <h3 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'rgba(255,255,255,0.25)' }}>Развёрнутые карточки — На модерации</h3>
                                        {filteredMod.filter(o => o.status === 'pending').map(o => (
                                            <div key={'card-' + o.id} className="rounded-xl p-5 transition-all duration-200"
                                                style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(245,158,11,0.1)' }}
                                                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.25)'}
                                                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.1)'}>
                                                <div className="flex items-start gap-4">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 flex-wrap mb-2">
                                                            <span className="font-mono text-[10px] px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.2)' }}>ID:{o.id}</span>
                                                            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold" style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.45)' }}>{TYPE_L[o.type]}</span>
                                                            {o.grade && <span className="px-2 py-0.5 rounded-full text-[11px] font-bold" style={{ background: 'rgba(120,80,200,0.08)', color: '#a78bfa' }}>{o.grade}</span>}
                                                        </div>
                                                        <h3 className="font-bold text-base text-white mb-1">{o.title}</h3>
                                                        <div className="text-sm mb-2" style={{ color: 'rgba(255,255,255,0.45)' }}>{o.company?.name} · {o.city_label || o.city || '—'}</div>
                                                        <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>{o.description}</p>
                                                        {o.tags?.length > 0 && (
                                                            <div className="flex flex-wrap gap-1 mb-3">
                                                                {o.tags.map(t => (
                                                                    <span key={t} className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                                                                        style={{ background: 'rgba(0,200,220,0.06)', color: 'rgba(0,200,220,0.7)', border: '1px solid rgba(0,200,220,0.12)' }}>{t}</span>
                                                                ))}
                                                            </div>
                                                        )}
                                                        <div className="flex gap-4 text-[11px] font-mono" style={{ color: 'rgba(255,255,255,0.15)' }}>
                                                            <span>created_at: {o.created_at}</span>
                                                            {o.salary_min && <span>salary: {o.salary_min}–{o.salary_max}</span>}
                                                            {o.deadline && <span>deadline: {o.deadline}</span>}
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col gap-2 min-w-[150px] shrink-0">
                                                        <button onClick={() => handleApprove(o.id)}
                                                            className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2"
                                                            style={{ background: 'rgba(0,255,157,0.08)', color: '#00ff9d', border: '1px solid rgba(0,255,157,0.2)' }}
                                                            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(0,255,157,0.15)'}
                                                            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                                            Одобрить
                                                        </button>
                                                        <button onClick={() => setRejectModal(o.id)}
                                                            className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2"
                                                            style={{ background: 'rgba(220,38,38,0.08)', color: '#f87171', border: '1px solid rgba(220,38,38,0.2)' }}
                                                            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(220,38,38,0.15)'}
                                                            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                                            Отклонить
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {tab === 'users' && (
                            <div>
                                <h1 className="text-2xl font-extrabold text-white mb-1">Пользователи</h1>
                                <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>{users.length} зарегистрировано</p>

                                <div className="relative max-w-md mb-6">
                                    <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'rgba(255,255,255,0.25)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                                    </svg>
                                    <input type="text" value={userSearch} onChange={e => setUserSearch(e.target.value)}
                                        placeholder="Поиск по имени, email или ID..."
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none"
                                        style={{ background: 'rgba(5,10,30,0.7)', border: '1px solid rgba(255,255,255,0.07)', color: '#fff' }} />
                                </div>

                                <div className="rounded-xl overflow-hidden" style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="text-left text-[11px] uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.25)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                <th className="px-5 py-3.5">ID</th>
                                                <th className="px-5 py-3.5">Пользователь</th>
                                                <th className="px-5 py-3.5">Роль</th>
                                                <th className="px-5 py-3.5">Email</th>
                                                <th className="px-5 py-3.5">Регистрация</th>
                                                <th className="px-5 py-3.5 text-right">Действия</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredUsers.length === 0 ? (
                                                <tr><td colSpan={6} className="text-center py-16" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                                    <div className="text-3xl mb-2">👥</div>
                                                    <div className="font-bold text-white">Пользователи не найдены</div>
                                                </td></tr>
                                            ) : filteredUsers.map(u => {
                                                const r = ROLE_MAP[u.role] || ROLE_MAP.seeker;
                                                return (
                                                    <tr key={u.id} className="transition-all duration-200"
                                                        style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                                                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,200,220,0.02)'}
                                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                                        <td className="px-5 py-4">
                                                            <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>#{u.id}</span>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                                                                    style={{ background: r.bg, color: r.color, border: `1px solid ${r.color}30` }}>
                                                                    {u.name?.[0] || '?'}
                                                                </div>
                                                                <div>
                                                                    <div className="font-semibold text-white">{u.name} {u.surname || ''}</div>
                                                                    {u.university && <div className="text-[11px]" style={{ color: 'rgba(255,255,255,0.25)' }}>{u.university}</div>}
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold"
                                                                style={{ background: r.bg, color: r.color, border: `1px solid ${r.color}25` }}>
                                                                {r.label}
                                                            </span>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.35)' }}>{u.email}</span>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.2)' }}>{formatDateShort(u.created_at)}</span>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <div className="flex gap-2 justify-end">
                                                                {u.role !== 'curator' && (
                                                                    <button onClick={() => handleBan(u.id)}
                                                                        className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200"
                                                                        style={{
                                                                            background: u.is_banned ? 'rgba(0,255,157,0.08)' : 'rgba(220,38,38,0.08)',
                                                                            color: u.is_banned ? '#00ff9d' : '#f87171',
                                                                            border: u.is_banned ? '1px solid rgba(0,255,157,0.2)' : '1px solid rgba(220,38,38,0.2)',
                                                                        }}
                                                                        onMouseEnter={e => e.currentTarget.style.boxShadow = u.is_banned ? '0 0 12px rgba(0,255,157,0.15)' : '0 0 12px rgba(220,38,38,0.2)'}
                                                                        onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                                                                        {u.is_banned ? 'Разблок.' : 'Бан'}
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {tab === 'companies' && (
                            <div>
                                <h1 className="text-2xl font-extrabold text-white mb-1">Верификация компаний</h1>
                                <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>{companies.length} компаний · {pendingCompCount} ожидают проверки</p>

                                <div className="flex gap-2 mb-6">
                                    {[['all', 'Все'], ['pending', '⏳ На проверке'], ['verified', '✅ Верифицированы'], ['rejected', '❌ Отклонены']].map(([val, lbl]) => (
                                        <button key={val} onClick={() => setCompFilter(val)}
                                            className="px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                                            style={{
                                                background: compFilter === val ? 'rgba(0,200,220,0.1)' : 'transparent',
                                                color: compFilter === val ? '#00dce8' : 'rgba(255,255,255,0.4)',
                                                border: compFilter === val ? '1px solid rgba(0,200,220,0.3)' : '1px solid rgba(255,255,255,0.06)',
                                            }}>
                                            {lbl}
                                        </button>
                                    ))}
                                </div>

                                {filteredComp.length === 0 ? (
                                    <div className="rounded-xl p-16 text-center" style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div className="text-4xl mb-3">🏢</div>
                                        <div className="font-bold text-white">Компаний не найдено</div>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {filteredComp.map(c => {
                                            const s = COMP_STATUS[c.status] || COMP_STATUS.pending;
                                            return (
                                                <div key={c.id} className="rounded-xl p-5 flex items-start gap-4 transition-all duration-200"
                                                    style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}
                                                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,200,220,0.12)'}
                                                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}>
                                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg shrink-0"
                                                        style={{ background: 'rgba(0,200,220,0.06)', color: '#00dce8', border: '1px solid rgba(0,200,220,0.15)' }}>
                                                        {c.logo_letter || c.name?.[0] || '?'}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 flex-wrap mb-1.5">
                                                            <strong className="text-white">{c.name}</strong>
                                                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                                                                style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>{s.label}</span>
                                                        </div>
                                                        <div className="flex gap-4 text-xs mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                                            <span>📍 {c.city || '—'}</span>
                                                            {c.website && <span>🌐 {c.website}</span>}
                                                        </div>
                                                        <div className="flex gap-4 text-[11px] font-mono" style={{ color: 'rgba(255,255,255,0.18)' }}>
                                                            <span>id:{c.id}</span>
                                                            <span>inn:{c.inn || '—'}</span>
                                                            <span>email:{c.contact_email || '—'}</span>
                                                            <span>created:{formatDateShort(c.created_at)}</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3 shrink-0">
                                                        {/* Verified toggle */}
                                                        <button onClick={() => c.status === 'verified' ? handleCompanyReject(c.id) : handleCompanyVerify(c.id)}
                                                            className="relative w-12 h-6 rounded-full transition-all duration-300 cursor-pointer"
                                                            style={{
                                                                background: c.status === 'verified' ? 'rgba(0,255,157,0.2)' : 'rgba(255,255,255,0.06)',
                                                                border: c.status === 'verified' ? '1px solid rgba(0,255,157,0.4)' : '1px solid rgba(255,255,255,0.1)',
                                                                boxShadow: c.status === 'verified' ? '0 0 12px rgba(0,255,157,0.2)' : 'none',
                                                            }}>
                                                            <div className="absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300"
                                                                style={{
                                                                    left: c.status === 'verified' ? 'calc(100% - 22px)' : '2px',
                                                                    background: c.status === 'verified' ? '#00ff9d' : 'rgba(255,255,255,0.25)',
                                                                    boxShadow: c.status === 'verified' ? '0 0 8px #00ff9d' : 'none',
                                                                }} />
                                                        </button>
                                                        {c.status === 'pending' && (
                                                            <div className="flex gap-2">
                                                                <button onClick={() => handleCompanyVerify(c.id)} className="p-2 rounded-lg transition-all duration-200"
                                                                    style={{ color: '#00ff9d', border: '1px solid rgba(0,255,157,0.15)' }}
                                                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,255,157,0.08)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(0,255,157,0.2)'; }}
                                                                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}>
                                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                                                </button>
                                                                <button onClick={() => handleCompanyReject(c.id)} className="p-2 rounded-lg transition-all duration-200"
                                                                    style={{ color: '#f87171', border: '1px solid rgba(248,113,113,0.15)' }}
                                                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.08)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(220,38,38,0.2)'; }}
                                                                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}>
                                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        )}

                        {tab === 'tags' && (
                            <div>
                                <h1 className="text-2xl font-extrabold text-white mb-1">Управление тегами</h1>
                                <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>Категории и технологические теги</p>

                                <div className="space-y-4">
                                    {Object.entries(tags).map(([category, tagList]) => (
                                        <div key={category} className="rounded-xl p-5 transition-all duration-200"
                                            style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <h3 className="font-bold mb-3 text-white capitalize flex items-center gap-2">
                                                {category}
                                                <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.25)' }}>
                                                    {tagList.length}
                                                </span>
                                            </h3>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {tagList.map(t => (
                                                    <span key={t.id || t.name} className="px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all duration-200"
                                                        style={{ background: 'rgba(0,200,220,0.06)', color: 'rgba(0,200,220,0.75)', border: '1px solid rgba(0,200,220,0.12)' }}>
                                                        {t.name}
                                                        <button className="transition hover:text-red-400" style={{ color: 'rgba(255,255,255,0.2)' }}>&times;</button>
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="flex gap-2">
                                                <input type="text" placeholder="Новый тег..."
                                                    className="px-4 py-2 rounded-xl text-xs flex-1 outline-none"
                                                    style={{ background: 'rgba(5,10,30,0.7)', border: '1px solid rgba(255,255,255,0.07)', color: '#fff' }} />
                                                <button className="px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200"
                                                    style={{ background: 'rgba(0,200,220,0.08)', color: '#00dce8', border: '1px solid rgba(0,200,220,0.2)' }}
                                                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 12px rgba(0,200,220,0.15)'}
                                                    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                                                    + Добавить
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </main>
                </div>
            </div>
        </>
    );
}
