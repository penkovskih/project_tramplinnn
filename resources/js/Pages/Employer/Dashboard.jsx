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
            { x: 0.1, y: 0.2, r: 3, c: '#3b7a8a' }, { x: 0.85, y: 0.15, r: 3, c: '#5b4f8a' },
            { x: 0.5, y: 0.5, r: 4, c: '#3a7a6a' }, { x: 0.2, y: 0.7, r: 3, c: '#4a6a5a' },
            { x: 0.78, y: 0.6, r: 3, c: '#6a4a7a' }, { x: 0.4, y: 0.85, r: 3, c: '#3b7a8a' },
            { x: 0.65, y: 0.3, r: 3, c: '#5b4f8a' }, { x: 0.92, y: 0.8, r: 2, c: '#3a7a6a' },
        ];
        const edges = [[0,2],[1,2],[2,3],[2,4],[3,5],[4,6],[1,6],[5,7],[4,7]];

        function draw() {
            t += 0.005;
            const w = W(), h = H();
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = 'rgba(0,245,255,0.015)';
            ctx.lineWidth = 0.5;
            const gs = 80;
            for (let x = 0; x < w; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
            for (let y = 0; y < h; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
            edges.forEach(([a, b]) => {
                ctx.strokeStyle = nodes[a].c + '10';
                ctx.beginPath();
                ctx.moveTo(nodes[a].x * w, nodes[a].y * h);
                ctx.lineTo(nodes[b].x * w, nodes[b].y * h);
                ctx.stroke();
            });
            nodes.forEach((n, i) => {
                const nx = n.x * w, ny = n.y * h, pulse = 1 + Math.sin(t * 2 + i) * 0.3;
                const grd = ctx.createRadialGradient(nx, ny, 0, nx, ny, n.r * 5 * pulse);
                grd.addColorStop(0, n.c + '12'); grd.addColorStop(1, n.c + '00');
                ctx.fillStyle = grd;
                ctx.beginPath(); ctx.arc(nx, ny, n.r * 5 * pulse, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = n.c + '60';
                ctx.beginPath(); ctx.arc(nx, ny, n.r * pulse, 0, Math.PI * 2); ctx.fill();
            });
            raf = requestAnimationFrame(draw);
        }
        draw();
        return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
    }, []);
    return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
}

const VAC_STATUS = {
    active:  { label: 'Опубликовано', color: '#00ff9d', bg: 'rgba(0,255,157,0.08)', border: 'rgba(0,255,157,0.25)' },
    pending: { label: 'На модерации', color: '#ffe600', bg: 'rgba(255,230,0,0.08)', border: 'rgba(255,230,0,0.25)' },
    draft:   { label: 'Черновик',     color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)' },
    closed:  { label: 'Закрыта',      color: '#f87171', bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.25)' },
};

const RESP_STATUS = {
    pending:  { label: 'Новый',           color: '#00f5ff', bg: 'rgba(0,245,255,0.1)' },
    review:   { label: 'На рассмотрении', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    invited:  { label: 'Приглашён',       color: '#00ff9d', bg: 'rgba(0,255,157,0.1)' },
    rejected: { label: 'Отказ',           color: '#f87171', bg: 'rgba(248,113,113,0.1)' },
    reserve:  { label: 'Резерв',          color: '#818cf8', bg: 'rgba(129,140,248,0.1)' },
};

function formatDate(d) {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });
}

function NavItem({ active, icon, label, badge, onClick }) {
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
                    style={{ background: 'rgba(255,70,100,0.2)', color: '#ff4664', border: '1px solid rgba(255,70,100,0.3)' }}>
                    {badge}
                </span>
            )}
        </button>
    );
}

export default function Dashboard({ vacancies = [], applications = [], user }) {
    const [tab, setTab] = useState('overview');
    const [vacFilter, setVacFilter] = useState('all');
    const [respFilter, setRespFilter] = useState('all');
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const filteredVacs = vacFilter === 'all' ? vacancies : vacancies.filter(v => v.status === vacFilter);
    const filteredResps = respFilter === 'all' ? applications : applications.filter(a => a.status === respFilter);

    const activeCount = vacancies.filter(v => v.status === 'active').length;
    const totalResps = applications.length;
    const newResps = applications.filter(a => a.status === 'pending').length;
    const totalViews = vacancies.reduce((s, v) => s + (v.views_count || 0), 0);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        title: '', type: 'vacancy', grade: 'junior', format: 'hybrid',
        city: '', city_label: '', salary_min: '', salary_max: '',
        description: '', deadline: '', status: 'pending',
    });

    const [clientErrors, setClientErrors] = useState({});

    const validate = () => {
        const errs = {};
        if (!data.title.trim()) errs.title = 'Название обязательно';
        if (!data.description.trim()) errs.description = 'Описание обязательно';
        if (data.salary_min !== '' && Number(data.salary_min) < 0) errs.salary_min = 'Зарплата не может быть отрицательной';
        if (data.salary_max !== '' && Number(data.salary_max) < 0) errs.salary_max = 'Зарплата не может быть отрицательной';
        if (data.salary_min !== '' && data.salary_max !== '' && Number(data.salary_min) > Number(data.salary_max))
            errs.salary_max = 'Максимальная зарплата не может быть меньше минимальной';
        setClientErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = (status) => {
        setData('status', status);
        if (!validate()) return;
        setTimeout(() => {
            post(route('employer.vacancy.store'), {
                preserveScroll: true,
                onSuccess: () => { reset(); setClientErrors({}); setTab('vacancies'); },
            });
        }, 0);
    };

    const submitPublish = () => { data.status = 'pending'; if (validate()) post(route('employer.vacancy.store'), { data: { ...data, status: 'pending' }, preserveScroll: true, onSuccess: () => { reset(); setClientErrors({}); setTab('vacancies'); } }); };
    const submitDraft = () => { data.status = 'draft'; if (validate()) post(route('employer.vacancy.store'), { data: { ...data, status: 'draft' }, preserveScroll: true, onSuccess: () => { reset(); setClientErrors({}); setTab('vacancies'); } }); };

    const handlePublish = () => {
        setClientErrors({});
        data.status = 'pending';
        if (!validate()) return;
        router.post(route('employer.vacancy.store'), { ...data, status: 'pending', salary_min: data.salary_min || null, salary_max: data.salary_max || null }, {
            preserveScroll: true,
            onSuccess: () => { reset(); setClientErrors({}); setTab('vacancies'); },
            onError: (errs) => setClientErrors(prev => ({ ...prev, ...errs })),
        });
    };

    const handleDraft = () => {
        setClientErrors({});
        data.status = 'draft';
        if (!validate()) return;
        router.post(route('employer.vacancy.store'), { ...data, status: 'draft', salary_min: data.salary_min || null, salary_max: data.salary_max || null }, {
            preserveScroll: true,
            onSuccess: () => { reset(); setClientErrors({}); setTab('vacancies'); },
            onError: (errs) => setClientErrors(prev => ({ ...prev, ...errs })),
        });
    };

    const handleToggle = (id) => {
        router.patch(route('employer.vacancy.toggle', id), {}, { preserveScroll: true });
    };

    const handleDelete = (id) => {
        router.delete(route('employer.vacancy.destroy', id), { preserveScroll: true });
        setDeleteConfirm(null);
    };

    const allErrors = { ...clientErrors, ...errors };

    const inputCls = (field) =>
        `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 placeholder:text-[rgba(255,255,255,0.2)] ${
            allErrors[field]
                ? 'border border-red-500/50 bg-red-500/5 text-white shadow-[0_0_12px_rgba(220,38,38,0.08)]'
                : 'border border-[rgba(255,255,255,0.07)] bg-[rgba(5,10,30,0.7)] text-white focus:border-[rgba(0,200,220,0.4)] focus:shadow-[0_0_16px_rgba(0,200,220,0.08)]'
        }`;

    const selectCls = (field) => inputCls(field) + ' appearance-none cursor-pointer';

    return (
        <>
            <Head title="Дашборд работодателя — Трамплин" />
            <style>{`
                @keyframes glow-pulse { 0%,100%{box-shadow:0 0 20px rgba(0,200,220,0.1)} 50%{box-shadow:0 0 30px rgba(0,200,220,0.2)} }
                select option { background: #0a1628; color: #fff; }
                input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.6); }
            `}</style>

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

                    {user?.company && (
                        <div className="px-5 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
                                    style={{ background: 'rgba(0,200,220,0.08)', color: '#00dce8', border: '1px solid rgba(0,200,220,0.2)' }}>
                                    {user.company.logo_letter || user.company.name?.[0]}
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-bold text-white truncate">{user.company.name}</div>
                                    <div className="text-[11px]" style={{ color: 'rgba(255,255,255,0.35)' }}>{user.company.city || 'Компания'}</div>
                                </div>
                            </div>
                        </div>
                    )}

                    <nav className="flex-1 p-3 space-y-1">
                        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.2)' }}>Навигация</div>
                        <NavItem active={tab === 'overview'}  icon="📊" label="Обзор"              onClick={() => setTab('overview')} />
                        <NavItem active={tab === 'vacancies'} icon="📋" label="Мои вакансии"       onClick={() => setTab('vacancies')} />
                        <NavItem active={tab === 'responses'} icon="📨" label="Отклики"            badge={newResps} onClick={() => setTab('responses')} />
                        <NavItem active={tab === 'create'}    icon="✏️" label="Создать вакансию"   onClick={() => setTab('create')} />
                        <NavItem active={tab === 'profile'}   icon="🏢" label="Профиль компании"   onClick={() => setTab('profile')} />
                    </nav>

                    {user && (
                        <div className="p-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
                                    style={{ background: 'rgba(120,80,200,0.12)', color: '#a78bfa', border: '1px solid rgba(120,80,200,0.25)' }}>
                                    {user.name?.[0] || '?'}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="text-sm font-semibold text-white truncate">{user.name}</div>
                                    <div className="text-[11px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{user.email}</div>
                                </div>
                            </div>
                            <Link href={route('logout')} method="post" as="button"
                                className="mt-3 w-full text-xs font-medium py-2 rounded-lg transition text-center"
                                style={{ color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.06)' }}>
                                Выйти
                            </Link>
                        </div>
                    )}
                </aside>

                <main className="relative z-10 flex-1 p-8 min-w-0 overflow-y-auto max-h-screen">

                    {tab === 'overview' && (
                        <div>
                            <h1 className="text-2xl font-extrabold text-white mb-1">Панель работодателя</h1>
                            <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>Управляйте вакансиями и откликами</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                {[
                                    { icon: '📋', label: 'Активных вакансий', val: activeCount, color: '#00dce8', glow: 'rgba(0,200,220,0.15)' },
                                    { icon: '📨', label: 'Всего откликов',    val: totalResps,  color: '#a78bfa', glow: 'rgba(120,80,200,0.15)' },
                                    { icon: '🆕', label: 'Новых откликов',    val: newResps,    color: '#f59e0b', glow: 'rgba(245,158,11,0.15)' },
                                    { icon: '👁', label: 'Просмотров',        val: totalViews,  color: '#00ff9d', glow: 'rgba(0,255,157,0.15)' },
                                ].map(m => (
                                    <div key={m.label} className="rounded-xl p-5" style={{
                                        background: 'rgba(8,14,32,0.85)',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        boxShadow: `0 0 24px ${m.glow}`,
                                    }}>
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3"
                                            style={{ background: m.glow, border: `1px solid ${m.color}30` }}>
                                            {m.icon}
                                        </div>
                                        <div className="text-2xl font-extrabold mb-0.5" style={{ color: m.color }}>{m.val}</div>
                                        <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{m.label}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="rounded-xl p-6 mb-6" style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div className="flex items-center justify-between mb-5">
                                    <h2 className="font-bold text-white">Активные вакансии</h2>
                                    <button onClick={() => setTab('vacancies')} className="text-xs font-medium transition"
                                        style={{ color: 'rgba(0,200,220,0.7)' }}>Все вакансии →</button>
                                </div>
                                {vacancies.filter(v => v.status === 'active').length === 0 ? (
                                    <div className="text-center py-10" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                        <div className="text-3xl mb-2">📋</div>
                                        <div className="text-sm">Нет активных вакансий</div>
                                        <button onClick={() => setTab('create')} className="mt-3 text-xs font-semibold px-4 py-2 rounded-lg"
                                            style={{ color: '#00dce8', border: '1px solid rgba(0,200,220,0.3)' }}>+ Создать</button>
                                    </div>
                                ) : (
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="text-left text-[11px] uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.25)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                <th className="px-4 py-3">Вакансия</th>
                                                <th className="px-4 py-3">Отклики</th>
                                                <th className="px-4 py-3">Просмотры</th>
                                                <th className="px-4 py-3">Дедлайн</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {vacancies.filter(v => v.status === 'active').slice(0, 5).map(v => (
                                                <tr key={v.id} className="transition-colors" style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                                                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,200,220,0.03)'}
                                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                                    <td className="px-4 py-3 font-semibold text-white">{v.title}</td>
                                                    <td className="px-4 py-3" style={{ color: 'rgba(255,255,255,0.6)' }}>{v.applications_count || 0}</td>
                                                    <td className="px-4 py-3" style={{ color: 'rgba(255,255,255,0.6)' }}>{v.views_count || 0}</td>
                                                    <td className="px-4 py-3" style={{ color: 'rgba(255,255,255,0.4)' }}>{formatDate(v.deadline)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>

                            <div className="rounded-xl p-6" style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <h2 className="font-bold text-white mb-5">Последние отклики</h2>
                                {newResps === 0 ? (
                                    <div className="text-center py-10" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                        <div className="text-3xl mb-2">📭</div>
                                        <div className="text-sm">Новых откликов пока нет</div>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {applications.filter(a => a.status === 'pending').slice(0, 4).map(a => (
                                            <div key={a.id} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'rgba(0,200,220,0.03)', border: '1px solid rgba(0,200,220,0.06)' }}>
                                                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                                                    style={{ background: 'rgba(0,200,220,0.1)', color: '#00dce8', border: '1px solid rgba(0,200,220,0.25)' }}>
                                                    {a.user?.name?.[0] || '?'}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="font-semibold text-sm text-white">{a.user?.name} {a.user?.surname || ''}</div>
                                                    <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{a.opportunity?.title} · {formatDate(a.created_at)}</div>
                                                </div>
                                                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold" style={{ background: RESP_STATUS.pending.bg, color: RESP_STATUS.pending.color }}>Новый</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {tab === 'vacancies' && (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h1 className="text-2xl font-extrabold text-white mb-1">Мои вакансии</h1>
                                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>{vacancies.length} вакансий</p>
                                </div>
                                <button onClick={() => setTab('create')}
                                    className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                                    style={{ background: 'linear-gradient(135deg, rgba(0,180,200,0.2), rgba(120,80,200,0.15))', border: '1px solid rgba(0,200,220,0.3)', color: '#00dce8' }}
                                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 24px rgba(0,200,220,0.2)'}
                                    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                                    + Создать вакансию
                                </button>
                            </div>

                            <div className="flex gap-2 mb-6">
                                {[['all', 'Все'], ['active', 'Активные'], ['pending', 'На модерации'], ['draft', 'Черновики'], ['closed', 'Закрытые']].map(([val, lbl]) => (
                                    <button key={val} onClick={() => setVacFilter(val)}
                                        className="px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                                        style={{
                                            background: vacFilter === val ? 'rgba(0,200,220,0.1)' : 'transparent',
                                            color: vacFilter === val ? '#00dce8' : 'rgba(255,255,255,0.4)',
                                            border: vacFilter === val ? '1px solid rgba(0,200,220,0.3)' : '1px solid rgba(255,255,255,0.06)',
                                        }}>
                                        {lbl}
                                    </button>
                                ))}
                            </div>

                            {filteredVacs.length === 0 ? (
                                <div className="rounded-xl p-16 text-center" style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div className="text-4xl mb-3">📋</div>
                                    <div className="font-bold text-white mb-1">Нет вакансий</div>
                                    <div className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>Создайте первую вакансию</div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {filteredVacs.map(v => {
                                        const s = VAC_STATUS[v.status] || VAC_STATUS.draft;
                                        return (
                                            <div key={v.id} className="rounded-xl p-5 flex items-center gap-5 transition-all duration-200"
                                                style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}
                                                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,200,220,0.15)'}
                                                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                                                        <h3 className="font-bold text-white">{v.title}</h3>
                                                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                                                            style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, boxShadow: `0 0 8px ${s.bg}` }}>
                                                            {s.label}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                                        <span>{v.grade || '—'}</span>
                                                        <span>·</span>
                                                        <span>{v.format || '—'}</span>
                                                        <span>·</span>
                                                        <span>{v.applications_count || 0} откликов</span>
                                                        <span>·</span>
                                                        <span>{v.views_count || 0} просмотров</span>
                                                        {v.deadline && <><span>·</span><span>до {formatDate(v.deadline)}</span></>}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 shrink-0">
                                                    {(v.status === 'active' || v.status === 'draft') && (
                                                        <button onClick={() => handleToggle(v.id)}
                                                            className="px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
                                                            style={{
                                                                background: v.status === 'active' ? 'rgba(245,158,11,0.08)' : 'rgba(0,200,220,0.08)',
                                                                color: v.status === 'active' ? '#f59e0b' : '#00dce8',
                                                                border: v.status === 'active' ? '1px solid rgba(245,158,11,0.2)' : '1px solid rgba(0,200,220,0.2)',
                                                            }}>
                                                            {v.status === 'active' ? 'Снять с публикации' : 'Опубликовать'}
                                                        </button>
                                                    )}
                                                    {deleteConfirm === v.id ? (
                                                        <div className="flex items-center gap-1">
                                                            <button onClick={() => handleDelete(v.id)}
                                                                className="px-3 py-2 rounded-lg text-xs font-bold"
                                                                style={{ background: 'rgba(220,38,38,0.15)', color: '#f87171', border: '1px solid rgba(220,38,38,0.3)' }}>
                                                                Да, удалить
                                                            </button>
                                                            <button onClick={() => setDeleteConfirm(null)}
                                                                className="px-3 py-2 rounded-lg text-xs font-medium"
                                                                style={{ color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                                                Отмена
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <button onClick={() => setDeleteConfirm(v.id)}
                                                            className="p-2 rounded-lg transition-all duration-200"
                                                            style={{ color: 'rgba(248,113,113,0.5)', border: '1px solid rgba(248,113,113,0.1)' }}
                                                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.08)'; e.currentTarget.style.borderColor = 'rgba(248,113,113,0.3)'; e.currentTarget.style.color = '#f87171'; }}
                                                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(248,113,113,0.1)'; e.currentTarget.style.color = 'rgba(248,113,113,0.5)'; }}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                                                                <line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>
                                                            </svg>
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {tab === 'responses' && (
                        <div>
                            <h1 className="text-2xl font-extrabold text-white mb-1">Отклики кандидатов</h1>
                            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>{applications.length} откликов</p>

                            <div className="flex gap-2 mb-6">
                                {[['all', 'Все'], ['pending', 'Новые'], ['review', 'Рассматриваются'], ['invited', 'Приглашённые'], ['rejected', 'Отказы']].map(([v, l]) => (
                                    <button key={v} onClick={() => setRespFilter(v)}
                                        className="px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                                        style={{
                                            background: respFilter === v ? 'rgba(0,200,220,0.1)' : 'transparent',
                                            color: respFilter === v ? '#00dce8' : 'rgba(255,255,255,0.4)',
                                            border: respFilter === v ? '1px solid rgba(0,200,220,0.3)' : '1px solid rgba(255,255,255,0.06)',
                                        }}>
                                        {l}
                                    </button>
                                ))}
                            </div>

                            {filteredResps.length === 0 ? (
                                <div className="rounded-xl p-16 text-center" style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div className="text-4xl mb-3">📭</div>
                                    <div className="font-bold text-white mb-1">Откликов не найдено</div>
                                    <div className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>Ожидайте откликов от кандидатов</div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {filteredResps.map(a => {
                                        const s = RESP_STATUS[a.status] || RESP_STATUS.pending;
                                        return (
                                            <div key={a.id} className="rounded-xl p-5 flex items-start gap-4 transition-all duration-200"
                                                style={{ background: 'rgba(8,14,32,0.85)', border: '1px solid rgba(255,255,255,0.05)' }}
                                                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,200,220,0.12)'}
                                                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}>
                                                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold shrink-0"
                                                    style={{ background: 'rgba(120,80,200,0.1)', color: '#a78bfa', border: '1px solid rgba(120,80,200,0.25)' }}>
                                                    {a.user?.name?.[0] || '?'}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                                        <strong className="text-white">{a.user?.name} {a.user?.surname || ''}</strong>
                                                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                                                            style={{ background: s.bg, color: s.color }}>{s.label}</span>
                                                    </div>
                                                    <div className="text-xs mb-2" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                                        {a.user?.university || '—'} · {a.opportunity?.title} · {formatDate(a.created_at)}
                                                    </div>
                                                    {a.user?.skills?.length > 0 && (
                                                        <div className="flex flex-wrap gap-1 mb-2">
                                                            {a.user.skills.slice(0, 6).map(sk => (
                                                                <span key={sk} className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                                                                    style={{ background: 'rgba(0,200,220,0.08)', color: 'rgba(0,200,220,0.8)', border: '1px solid rgba(0,200,220,0.15)' }}>{sk}</span>
                                                            ))}
                                                        </div>
                                                    )}
                                                    {a.cover_letter && <p className="text-sm italic" style={{ color: 'rgba(255,255,255,0.35)' }}>"{a.cover_letter}"</p>}
                                                </div>
                                                <div className="flex flex-col gap-2 min-w-[140px] items-end shrink-0">
                                                    <select defaultValue={a.status}
                                                        className="px-3 py-2 rounded-xl text-xs font-medium outline-none"
                                                        style={{ background: 'rgba(5,10,30,0.8)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)' }}>
                                                        <option value="pending">Новый</option>
                                                        <option value="review">Рассматривается</option>
                                                        <option value="invited">Приглашён</option>
                                                        <option value="reserve">Резерв</option>
                                                        <option value="rejected">Отказ</option>
                                                    </select>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {tab === 'create' && (
                        <div>
                            <div className="mb-6">
                                <h1 className="text-2xl font-extrabold text-white mb-1">Создать вакансию</h1>
                                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>Заполните информацию о позиции</p>
                            </div>

                            <div className="max-w-2xl rounded-2xl p-8" style={{
                                background: 'rgba(8,14,32,0.9)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                boxShadow: '0 8px 48px rgba(0,0,0,0.3)',
                            }}>
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Название позиции *</label>
                                        <input type="text" value={data.title} onChange={e => { setData('title', e.target.value); setClientErrors(p => ({...p, title: undefined})); }}
                                            className={inputCls('title')} placeholder="Frontend Developer (Junior)" />
                                        {allErrors.title && <p className="mt-1.5 text-xs flex items-center gap-1" style={{ color: '#f87171' }}>⚠ {allErrors.title}</p>}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Тип</label>
                                            <select value={data.type} onChange={e => setData('type', e.target.value)} className={selectCls('type')}>
                                                <option value="vacancy">Вакансия</option>
                                                <option value="internship">Стажировка</option>
                                                <option value="event">Мероприятие</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Грейд</label>
                                            <select value={data.grade} onChange={e => setData('grade', e.target.value)} className={selectCls('grade')}>
                                                <option value="intern">Intern</option>
                                                <option value="junior">Junior</option>
                                                <option value="middle">Middle</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Формат</label>
                                            <select value={data.format} onChange={e => setData('format', e.target.value)} className={selectCls('format')}>
                                                <option value="office">Офис</option>
                                                <option value="remote">Удалённо</option>
                                                <option value="hybrid">Гибрид</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Город</label>
                                            <input type="text" value={data.city_label} onChange={e => setData('city_label', e.target.value)}
                                                className={inputCls('city_label')} placeholder="Москва" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Зарплата от, ₽</label>
                                            <input type="number" value={data.salary_min} onChange={e => { setData('salary_min', e.target.value); setClientErrors(p => ({...p, salary_min: undefined})); }}
                                                className={inputCls('salary_min')} placeholder="80 000" />
                                            {allErrors.salary_min && <p className="mt-1.5 text-xs flex items-center gap-1" style={{ color: '#f87171' }}>⚠ {allErrors.salary_min}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Зарплата до, ₽</label>
                                            <input type="number" value={data.salary_max} onChange={e => { setData('salary_max', e.target.value); setClientErrors(p => ({...p, salary_max: undefined})); }}
                                                className={inputCls('salary_max')} placeholder="120 000" />
                                            {allErrors.salary_max && <p className="mt-1.5 text-xs flex items-center gap-1" style={{ color: '#f87171' }}>⚠ {allErrors.salary_max}</p>}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Описание *</label>
                                        <textarea value={data.description} onChange={e => { setData('description', e.target.value); setClientErrors(p => ({...p, description: undefined})); }}
                                            className={inputCls('description') + ' h-36 resize-none'}
                                            placeholder="Опишите задачи, требования, условия работы..." />
                                        {allErrors.description && <p className="mt-1.5 text-xs flex items-center gap-1" style={{ color: '#f87171' }}>⚠ {allErrors.description}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Дедлайн</label>
                                        <input type="date" value={data.deadline} onChange={e => setData('deadline', e.target.value)}
                                            className={inputCls('deadline')} />
                                        {allErrors.deadline && <p className="mt-1.5 text-xs flex items-center gap-1" style={{ color: '#f87171' }}>⚠ {allErrors.deadline}</p>}
                                    </div>

                                    <div className="flex gap-3 pt-3">
                                        <button type="button" onClick={handlePublish} disabled={processing}
                                            className="flex-1 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 disabled:opacity-50"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(100,80,200,0.45) 0%, rgba(0,160,200,0.35) 100%)',
                                                border: '1px solid rgba(120,100,220,0.4)',
                                                color: '#fff',
                                                boxShadow: '0 0 24px rgba(100,80,200,0.15)',
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 40px rgba(100,80,200,0.3)'; e.currentTarget.style.borderColor = 'rgba(120,100,220,0.65)'; }}
                                            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 24px rgba(100,80,200,0.15)'; e.currentTarget.style.borderColor = 'rgba(120,100,220,0.4)'; }}>
                                            {processing ? 'Публикация...' : '🚀 Опубликовать'}
                                        </button>
                                        <button type="button" onClick={handleDraft} disabled={processing}
                                            className="px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 disabled:opacity-50"
                                            style={{
                                                background: 'rgba(255,255,255,0.03)',
                                                border: '1px solid rgba(255,255,255,0.1)',
                                                color: 'rgba(255,255,255,0.6)',
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,200,220,0.3)'; e.currentTarget.style.color = '#00dce8'; e.currentTarget.style.boxShadow = '0 0 20px rgba(0,200,220,0.08)'; }}
                                            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.boxShadow = 'none'; }}>
                                            Сохранить как черновик
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {tab === 'profile' && (
                        <div>
                            <h1 className="text-2xl font-extrabold text-white mb-1">Профиль компании</h1>
                            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>Информация о вашей организации</p>

                            <div className="max-w-2xl rounded-2xl p-8" style={{
                                background: 'rgba(8,14,32,0.9)',
                                border: '1px solid rgba(255,255,255,0.05)',
                            }}>
                                <div className="space-y-5">
                                    {[
                                        ['Название компании', user?.company?.name],
                                        ['ИНН', user?.company?.inn],
                                        ['Сайт', user?.company?.website],
                                        ['Город', user?.company?.city],
                                        ['Email', user?.company?.contact_email],
                                    ].map(([label, val]) => (
                                        <div key={label}>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>{label}</label>
                                            <input type="text" defaultValue={val || '—'} className={inputCls(null)} />
                                        </div>
                                    ))}
                                    <div>
                                        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Описание</label>
                                        <textarea defaultValue={user?.company?.description || ''} className={inputCls(null) + ' h-32 resize-none'} />
                                    </div>
                                    <button className="px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200"
                                        style={{ background: 'rgba(0,200,220,0.1)', color: '#00dce8', border: '1px solid rgba(0,200,220,0.3)' }}
                                        onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(0,200,220,0.15)'}
                                        onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                                        Сохранить
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                </main>
            </div>
        </>
    );
}
