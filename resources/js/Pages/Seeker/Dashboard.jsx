import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';

const STATUS_LABELS = {
    pending: { label: 'На рассмотрении', cls: 'bg-amber-500/10 text-amber-400' },
    invited: { label: 'Приглашение ✅', cls: 'bg-emerald-500/10 text-emerald-400' },
    rejected: { label: 'Отказ', cls: 'bg-red-500/10 text-red-400' },
    reserve: { label: 'Резерв', cls: 'bg-blue-500/10 text-blue-400' },
    review: { label: 'Рассматривается', cls: 'bg-amber-500/10 text-amber-400' },
};

const STAT_META = [
    {label: 'Отклики',     color: '#00f5ff', bg: 'rgba(0,245,255,0.08)',   border: 'rgba(0,245,255,0.2)'   },
    {label: 'Приглашения', color: '#00ff9d', bg: 'rgba(0,255,157,0.08)',   border: 'rgba(0,255,157,0.2)'   },
    {label: 'Избранное',   color: '#ff00aa', bg: 'rgba(255,0,170,0.08)',   border: 'rgba(255,0,170,0.2)'   },
    {label: 'Навыки',      color: '#ffe600', bg: 'rgba(255,230,0,0.08)',   border: 'rgba(255,230,0,0.2)'   },
];

function formatDate(d) {
    if (!d) return '';
    return new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
}

const CARD = 'bg-[rgba(10,22,40,0.85)] border border-[rgba(0,245,255,0.12)] rounded-xl';

export default function Dashboard({ applications = [], favourites = [], user }) {
    const [tab, setTab] = useState('overview');
    const [appFilter, setAppFilter] = useState('all');

    const skills = user?.skills || ['JavaScript', 'React', 'Node.js', 'HTML', 'CSS', 'Git', 'Python', 'SQL'];

    const filteredApps = appFilter === 'all'
        ? applications
        : applications.filter(a => a.status === appFilter);

    const statValues = [
        applications.length,
        applications.filter(a => a.status === 'invited').length,
        favourites.length,
        skills.length,
    ];

    const sidebar = (
        <>
            <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider" style={{ color: 'rgba(0,245,255,0.4)' }}>Навигация</div>
            {[
                ['overview', '🏠', 'Обзор'],
                ['applications', '📨', 'Мои отклики'],
                ['favourites', '❤️', 'Избранное'],
                ['profile', '👤', 'Профиль'],
                ['settings', '⚙️', 'Настройки'],
            ].map(([id, icon, label]) => (
                <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition w-full text-left ${
                        tab === id ? 'bg-[rgba(0,245,255,0.1)] text-[#00f5ff] font-semibold' : 'text-gray-400 hover:bg-[rgba(0,245,255,0.05)] hover:text-[#00f5ff]'
                    }`}
                >
                    <span className="text-base w-5 text-center">{icon}</span>
                    {label}
                    {id === 'applications' && applications.length > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                            {applications.length}
                        </span>
                    )}
                </button>
            ))}
        </>
    );

    return (
        <DashboardLayout sidebar={sidebar}>
            <Head title="Дашборд соискателя — Трамплин" />

            {tab === 'overview' && (
                <div>
                    <h1 className="text-2xl font-extrabold mb-1 text-white">Добро пожаловать, {user?.name || 'Студент'}! 👋</h1>
                    <p className="mb-8" style={{ color: 'rgba(255,255,255,0.45)' }}>Ваш личный кабинет соискателя</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        {STAT_META.map((m, i) => (
                            <div key={m.label} className={`${CARD} p-5`}>
                                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3"
                                    style={{ background: m.bg, border: `1px solid ${m.border}` }}>
                                    {m.icon}
                                </div>
                                <div className="text-2xl font-extrabold mb-0.5" style={{ color: m.color }}>{statValues[i]}</div>
                                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>{m.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className={`${CARD} p-6 mb-6`}>
                        <h2 className="font-bold mb-3 text-white">Мои навыки</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map(s => (
                                <span key={s} className="px-3 py-1 rounded-full text-xs font-semibold"
                                    style={{ background: 'rgba(0,245,255,0.1)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.25)' }}>{s}</span>
                            ))}
                            <button className="px-3 py-1 rounded-full text-xs font-semibold transition"
                                style={{ border: '1px dashed rgba(255,0,170,0.35)', color: 'rgba(255,0,170,0.7)' }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,0,170,0.7)'; e.currentTarget.style.color = '#ff00aa'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,0,170,0.35)'; e.currentTarget.style.color = 'rgba(255,0,170,0.7)'; }}>
                                + Добавить
                            </button>
                        </div>
                    </div>

                    <div className={`${CARD} p-6`}>
                        <h2 className="font-bold mb-4 text-white">Последние отклики</h2>
                        {applications.length === 0 ? (
                            <div className="text-center py-10">
                                <div className="text-4xl mb-3">📭</div>
                                <div className="font-semibold text-white mb-1">Откликов пока нет</div>
                                <Link href="/" style={{ color: '#00f5ff' }} className="text-sm mt-1 inline-block hover:underline">Смотреть вакансии →</Link>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {applications.slice(0, 5).map(app => {
                                    const s = STATUS_LABELS[app.status] || STATUS_LABELS.pending;
                                    return (
                                        <div key={app.id} className="flex items-center gap-3 p-3 rounded-lg transition"
                                            style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,245,255,0.04)'}
                                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                            <div className="flex-1 min-w-0">
                                                <div className="font-semibold text-sm text-white truncate">{app.opportunity?.title || 'Вакансия'}</div>
                                                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{app.opportunity?.company?.name} · {formatDate(app.created_at)}</div>
                                            </div>
                                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${s.cls}`}>{s.label}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {tab === 'applications' && (
                <div>
                    <h1 className="text-2xl font-extrabold mb-6 text-white">Мои отклики</h1>
                    <div className="flex gap-2 mb-5 flex-wrap">
                        {[['all', 'Все'], ['pending', 'На рассмотрении'], ['invited', 'Приглашения'], ['rejected', 'Отказы'], ['reserve', 'Резерв']].map(([val, lbl]) => (
                            <button key={val} onClick={() => setAppFilter(val)}
                                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
                                    appFilter === val ? 'bg-[rgba(0,245,255,0.15)] text-[#00f5ff] border-[rgba(0,245,255,0.5)]' : 'bg-transparent text-gray-400 border-[rgba(255,255,255,0.1)] hover:border-[rgba(0,245,255,0.4)] hover:text-[#00f5ff]'
                                }`}>{lbl}</button>
                        ))}
                    </div>
                    <div className={`${CARD} overflow-hidden`}>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-[rgba(0,245,255,0.08)] text-left text-xs uppercase tracking-wider" style={{ color: 'rgba(0,245,255,0.5)' }}>
                                    <th className="px-5 py-3">Вакансия</th>
                                    <th className="px-5 py-3">Компания</th>
                                    <th className="px-5 py-3">Дата</th>
                                    <th className="px-5 py-3">Статус</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredApps.length === 0 ? (
                                    <tr><td colSpan={4} className="text-center py-12" style={{ color: 'rgba(255,255,255,0.3)' }}>Откликов нет</td></tr>
                                ) : filteredApps.map(app => {
                                    const s = STATUS_LABELS[app.status] || STATUS_LABELS.pending;
                                    return (
                                        <tr key={app.id} className="border-b border-[rgba(255,255,255,0.04)] hover:bg-[rgba(0,245,255,0.04)] transition">
                                            <td className="px-5 py-3 font-semibold text-white">{app.opportunity?.title || 'Вакансия'}</td>
                                            <td className="px-5 py-3" style={{ color: 'rgba(255,255,255,0.5)' }}>{app.opportunity?.company?.name}</td>
                                            <td className="px-5 py-3" style={{ color: 'rgba(255,255,255,0.4)' }}>{formatDate(app.created_at)}</td>
                                            <td className="px-5 py-3"><span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${s.cls}`}>{s.label}</span></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {tab === 'favourites' && (
                <div>
                    <h1 className="text-2xl font-extrabold mb-6 text-white">Избранное</h1>
                    {favourites.length === 0 ? (
                        <div className={`${CARD} p-12 text-center`}>
                            <div className="text-4xl mb-3">❤️</div>
                            <div className="font-bold text-lg mb-1 text-white">Пока пусто</div>
                            <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.45)' }}>Добавляйте вакансии в избранное, чтобы не потерять их</p>
                            <Link href="/" className="inline-block px-5 py-2 rounded-lg text-sm font-semibold transition"
                                style={{ background: 'rgba(0,245,255,0.12)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.35)' }}>Смотреть вакансии</Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {favourites.map(opp => (
                                <Link key={opp.id} href={`/vacancy/${opp.id}`} className={`block ${CARD} p-5 transition hover:border-[rgba(0,245,255,0.4)] hover:shadow-[0_0_20px_rgba(0,245,255,0.1)]`}>
                                    <div className="font-bold mb-1 text-white">{opp.title}</div>
                                    <div className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>{opp.company?.name}</div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {tab === 'profile' && (
                <div>
                    <h1 className="text-2xl font-extrabold mb-6 text-white">Мой профиль</h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className={`${CARD} p-6`}>
                            <h3 className="font-bold mb-4 text-white">Основная информация</h3>
                            <div className="space-y-4">
                                {[['Имя', user?.name], ['Фамилия', user?.surname || '—'], ['Email', user?.email], ['ВУЗ', user?.university || '—'], ['GitHub', user?.github_url || '—']].map(([label, val]) => (
                                    <div key={label}>
                                        <label className="block text-xs font-semibold mb-1" style={{ color: 'rgba(0,245,255,0.5)' }}>{label}</label>
                                        <input type="text" defaultValue={val} className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(0,245,255,0.2)', color: 'rgba(255,255,255,0.9)' }}
                                            onFocus={e => e.target.style.borderColor = '#00f5ff'}
                                            onBlur={e => e.target.style.borderColor = 'rgba(0,245,255,0.2)'} />
                                    </div>
                                ))}
                            </div>
                            <button className="mt-5 px-5 py-2 rounded-lg text-sm font-semibold transition"
                                style={{ background: 'rgba(0,245,255,0.12)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.35)' }}>Сохранить</button>
                        </div>
                        <div className={`${CARD} p-6`}>
                            <h3 className="font-bold mb-4 text-white">О себе</h3>
                            <textarea defaultValue={user?.bio || ''} placeholder="Расскажите о себе, своих целях и интересах..."
                                className="w-full px-3 py-2 rounded-lg text-sm h-40 resize-none focus:outline-none"
                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(0,245,255,0.2)', color: 'rgba(255,255,255,0.9)' }}
                                onFocus={e => e.target.style.borderColor = '#00f5ff'}
                                onBlur={e => e.target.style.borderColor = 'rgba(0,245,255,0.2)'} />
                        </div>
                    </div>
                </div>
            )}

            {tab === 'settings' && (
                <div>
                    <h1 className="text-2xl font-extrabold mb-6 text-white">Настройки</h1>
                    <div className={`${CARD} p-6 max-w-lg`}>
                        <h3 className="font-bold mb-4 text-white">Приватность</h3>
                        <div className="space-y-4">
                            {[['Показывать профиль работодателям', true], ['Показывать email', false], ['Уведомления о новых вакансиях', true]].map(([label, def]) => (
                                <label key={label} className="flex items-center justify-between cursor-pointer">
                                    <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{label}</span>
                                    <input type="checkbox" defaultChecked={def} className="w-4 h-4 accent-[#00f5ff]" />
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}


