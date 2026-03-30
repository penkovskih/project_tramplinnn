import { useState } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import axios from 'axios';

const TYPE_L = { vacancy: 'Вакансия', internship: 'Стажировка', event: 'Мероприятие' };
const GRADE_L = { intern: 'Intern', junior: 'Junior', middle: 'Middle', senior: 'Senior' };
const FORMAT_L = { office: '🏢 Офис', remote: '🌐 Удалённо', hybrid: '🔀 Гибрид' };

function formatDate(d) {
    if (!d) return '';
    return new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });
}
function fmt(n) {
    return n ? n.toLocaleString('ru-RU') : '';
}

const CARD = { background: 'rgba(10,22,40,0.9)', border: '1px solid rgba(0,245,255,0.12)', borderRadius: 16 };
const CARD_PAD = { ...CARD, padding: '24px' };

export default function Vacancy({ opportunity, related }) {
    const opp = opportunity;
    const { auth } = usePage().props;
    const user = auth?.user;

    const [applied, setApplied] = useState(false);
    const [applying, setApplying] = useState(false);
    const [favourited, setFavourited] = useState(false);
    const [copied, setCopied] = useState(false);
    const [toast, setToast] = useState(null);

    const showToast = (msg, ok = true) => {
        setToast({ msg, ok });
        setTimeout(() => setToast(null), 3000);
    };

    const handleApply = async () => {
        if (!user) { router.visit(route('login')); return; }
        if (applied || applying) return;
        setApplying(true);
        try {
            await axios.post('/apply', { opportunity_id: opp.id });
            setApplied(true);
            showToast('Отклик отправлен! ✅');
        } catch (e) {
            showToast(e.response?.data?.message || 'Ошибка при отклике', false);
        } finally {
            setApplying(false);
        }
    };

    const handleFavourite = async () => {
        if (!user) { router.visit(route('login')); return; }
        try {
            const res = await axios.post(`/favourite/${opp.id}`);
            setFavourited(res.data.favourited);
            showToast(res.data.favourited ? 'Добавлено в избранное ❤️' : 'Удалено из избранного');
        } catch (e) {
            showToast('Ошибка', false);
        }
    };

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
            setCopied(true);
            showToast('Ссылка скопирована 🔗');
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const metaItems = [
        { icon: '📌', text: TYPE_L[opp.type] || opp.type },
        opp.grade ? { icon: '🎓', text: GRADE_L[opp.grade] || opp.grade } : null,
        opp.format ? { icon: '📍', text: FORMAT_L[opp.format] || opp.format } : null,
        opp.deadline ? { icon: '⏰', text: `Дедлайн: ${formatDate(opp.deadline)}` } : null,
    ].filter(Boolean);

    const extraInfo = [
        opp.experience ? ['💼 Опыт', opp.experience] : null,
        opp.education ? ['🎓 Образование', opp.education] : null,
        opp.city_label ? ['📍 Город', opp.city_label] : null,
        opp.address ? ['🏠 Адрес', opp.address] : null,
        opp.deadline ? ['⏰ Дедлайн', formatDate(opp.deadline)] : null,
        opp.published_at ? ['📅 Опубликовано', formatDate(opp.published_at)] : null,
        opp.test_task ? ['📝 Тестовое', 'Предусмотрено'] : null,
    ].filter(Boolean);

    const offers = [
        'Работа в команде профессионалов',
        opp.format === 'remote' ? 'Полностью удалённая работа' : null,
        opp.format === 'hybrid' ? 'Гибридный формат' : null,
        opp.salary_min ? `Зарплата от ${fmt(opp.salary_min)} ₽` : null,
        'ДМС и корпоративные льготы',
        'Возможности для роста и обучения',
    ].filter(Boolean);

    return (
        <div style={{ background: '#050810', minHeight: '100vh' }}>
            <Head title={`${opp.title} — ${opp.company?.name} | Трамплин`} />

            <style>{`
                .vac-logo-flicker { animation: text-flicker 8s infinite; }
                @keyframes text-flicker {
                    0%,19.9%,22%,62.9%,64%,64.9%,70%,100%{opacity:1}
                    20%,21.9%,63%,63.9%,65%,69.9%{opacity:0.7}
                }
                .cyber-toast { animation: toast-in 0.3s ease; }
                @keyframes toast-in { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
            `}</style>

            {toast && (
                <div className="cyber-toast fixed bottom-6 right-6 z-[999] px-5 py-3 rounded-xl text-sm font-semibold"
                    style={{
                        background: toast.ok ? 'rgba(0,245,255,0.12)' : 'rgba(255,50,50,0.12)',
                        border: `1px solid ${toast.ok ? 'rgba(0,245,255,0.4)' : 'rgba(255,80,80,0.4)'}`,
                        color: toast.ok ? '#00f5ff' : '#ff6060',
                        backdropFilter: 'blur(10px)',
                    }}>
                    {toast.msg}
                </div>
            )}

            <header className="sticky top-0 z-50 h-16 border-b"
                style={{ background: 'rgba(5,8,16,0.95)', backdropFilter: 'blur(20px)', borderColor: 'rgba(0,245,255,0.1)' }}>
                <div className="max-w-7xl mx-auto px-6 h-full flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-2.5 shrink-0">
                        <span className="text-2xl">🚀</span>
                        <span className="font-black text-xl tracking-tight vac-logo-flicker"
                            style={{ color: '#00f5ff', textShadow: '0 0 20px rgba(0,245,255,0.8)' }}>ТРАМПЛИН</span>
                    </Link>
                    <div className="flex-1" />
                    <Link href="/" className="text-sm font-medium transition"
                        style={{ color: 'rgba(255,255,255,0.5)' }}
                        onMouseEnter={e => e.target.style.color = '#00f5ff'}
                        onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}>
                        ← Назад к карте
                    </Link>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-4 flex gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
                <Link href="/" className="hover:text-[#00f5ff] transition">Главная</Link>
                <span>/</span>
                <span style={{ color: 'rgba(255,255,255,0.35)' }}>{TYPE_L[opp.type] || opp.type}</span>
                <span>/</span>
                <span className="truncate" style={{ color: 'rgba(255,255,255,0.7)' }}>{opp.title}</span>
            </div>

            <div className="max-w-7xl mx-auto px-6 pb-20 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
                <div>
                    <div className="p-8 mb-6" style={CARD}>
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-14 h-14 rounded-xl flex items-center justify-center font-extrabold text-lg shrink-0"
                                style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.25)', color: '#00f5ff' }}>
                                {opp.company?.logo_letter || opp.company?.name?.[0] || '?'}
                            </div>
                            <div>
                                <div className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>{opp.company?.name} · {opp.city_label || opp.city}</div>
                                {opp.is_verified && <span className="text-xs font-semibold" style={{ color: '#00ff9d' }}>✅ Верифицирована</span>}
                            </div>
                        </div>
                        <h1 className="text-2xl font-extrabold mb-5 text-white">{opp.title}</h1>

                        <div className="flex flex-wrap gap-2 mb-5">
                            {metaItems.map((m, i) => (
                                <span key={i} className="px-3 py-1 rounded-full text-sm"
                                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}>
                                    {m.icon} {m.text}
                                </span>
                            ))}
                        </div>

                        {(opp.salary_min || opp.salary_max) && (
                            <div className="rounded-xl p-4 mb-5"
                                style={{ background: 'rgba(0,255,157,0.06)', border: '1px solid rgba(0,255,157,0.2)' }}>
                                <div className="text-xs font-semibold mb-1" style={{ color: 'rgba(0,255,157,0.7)' }}>💰 Зарплата</div>
                                <div className="text-xl font-extrabold" style={{ color: '#00ff9d' }}>
                                    {opp.salary_min && opp.salary_max
                                        ? `${fmt(opp.salary_min)} — ${fmt(opp.salary_max)} ₽`
                                        : opp.salary_min ? `от ${fmt(opp.salary_min)} ₽` : `до ${fmt(opp.salary_max)} ₽`}
                                </div>
                            </div>
                        )}

                        <div className="mb-6">
                            <h3 className="font-bold text-base mb-3 text-white">Описание</h3>
                            <div className="whitespace-pre-line leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
                                {opp.full_description || opp.description}
                            </div>
                        </div>

                        {opp.required_skills?.length > 0 && (
                            <div className="mb-5">
                                <h3 className="font-bold text-base mb-2 text-white">Требуются</h3>
                                <ul className="text-sm space-y-1 list-disc list-inside" style={{ color: 'rgba(255,255,255,0.65)' }}>
                                    {opp.required_skills.map(s => <li key={s}>{s}</li>)}
                                </ul>
                            </div>
                        )}

                        {opp.preferred_skills?.length > 0 && (
                            <div className="mb-5">
                                <h3 className="font-bold text-base mb-2 text-white">Преимущество</h3>
                                <ul className="text-sm space-y-1 list-disc list-inside" style={{ color: 'rgba(255,255,255,0.65)' }}>
                                    {opp.preferred_skills.map(s => <li key={s}>{s}</li>)}
                                </ul>
                            </div>
                        )}

                        <div className="mb-5">
                            <h3 className="font-bold text-base mb-2 text-white">Мы предлагаем</h3>
                            <ul className="text-sm space-y-1 list-disc list-inside" style={{ color: 'rgba(255,255,255,0.65)' }}>
                                {offers.map((s, i) => <li key={i}>{s}</li>)}
                            </ul>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {(opp.tags || []).map(t => (
                                <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold"
                                    style={{ background: 'rgba(0,245,255,0.08)', color: 'rgba(0,245,255,0.8)', border: '1px solid rgba(0,245,255,0.15)' }}>
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    {related?.length > 0 && (
                        <div className="p-6" style={CARD}>
                            <h3 className="font-bold text-base mb-4 text-white">Похожие вакансии</h3>
                            <div className="space-y-2">
                                {related.map(r => (
                                    <Link key={r.id} href={`/vacancy/${r.id}`}
                                        className="flex items-center gap-3 p-3 rounded-xl transition"
                                        style={{ border: '1px solid transparent' }}
                                        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,245,255,0.2)'}
                                        onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}>
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm shrink-0"
                                            style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.2)', color: '#00f5ff' }}>
                                            {r.company?.logo_letter || r.company?.name?.[0] || '?'}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-sm text-white">{r.title}</div>
                                            <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{r.company?.name} · {TYPE_L[r.type] || r.type}</div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="space-y-5">
                    <div className="p-6 sticky top-20" style={CARD}>
                        <button
                            onClick={handleApply}
                            disabled={applied || applying}
                            className="w-full py-3 rounded-xl font-bold text-sm transition mb-3"
                            style={applied
                                ? { background: 'rgba(0,255,157,0.12)', color: '#00ff9d', border: '1px solid rgba(0,255,157,0.3)', cursor: 'default' }
                                : applying
                                    ? { background: 'rgba(0,245,255,0.08)', color: 'rgba(0,245,255,0.5)', border: '1px solid rgba(0,245,255,0.2)', cursor: 'not-allowed' }
                                    : { background: 'rgba(0,245,255,0.15)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.5)', boxShadow: '0 0 20px rgba(0,245,255,0.15)', cursor: 'pointer' }
                            }
                        >
                            {applied ? '✅ Отклик отправлен' : applying ? '⏳ Отправляем...' : '🚀 Откликнуться'}
                        </button>

                        <div className="flex gap-2">
                            <button
                                onClick={handleFavourite}
                                className="flex-1 py-2 rounded-xl text-sm font-semibold transition"
                                style={favourited
                                    ? { background: 'rgba(255,0,170,0.12)', color: '#ff00aa', border: '1px solid rgba(255,0,170,0.3)' }
                                    : { background: 'transparent', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.12)' }
                                }
                                onMouseEnter={e => { if (!favourited) { e.currentTarget.style.borderColor = 'rgba(255,0,170,0.4)'; e.currentTarget.style.color = '#ff00aa'; } }}
                                onMouseLeave={e => { if (!favourited) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; } }}
                            >
                                {favourited ? '❤️ В избранном' : '🤍 В избранное'}
                            </button>
                            <button
                                onClick={handleShare}
                                className="flex-1 py-2 rounded-xl text-sm font-semibold transition"
                                style={copied
                                    ? { background: 'rgba(255,230,0,0.12)', color: '#ffe600', border: '1px solid rgba(255,230,0,0.3)' }
                                    : { background: 'transparent', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.12)' }
                                }
                                onMouseEnter={e => { if (!copied) { e.currentTarget.style.borderColor = 'rgba(255,230,0,0.4)'; e.currentTarget.style.color = '#ffe600'; } }}
                                onMouseLeave={e => { if (!copied) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; } }}
                            >
                                {copied ? '✅ Скопировано' : '🔗 Поделиться'}
                            </button>
                        </div>
                        <div className="mt-3 text-center text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                            👁 {opp.views_count || 0} просмотров
                        </div>
                    </div>

                    {/* Company */}
                    <div className="p-6" style={CARD}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-base shrink-0"
                                style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.25)', color: '#00f5ff' }}>
                                {opp.company?.logo_letter || opp.company?.name?.[0] || '?'}
                            </div>
                            <div>
                                <div className="font-bold text-white">{opp.company?.name}</div>
                                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                    {opp.is_verified ? '✅ Верифицированная компания' : 'Компания'}
                                </div>
                            </div>
                        </div>
                        <ul className="text-sm space-y-2" style={{ color: 'rgba(255,255,255,0.55)' }}>
                            {opp.city_label && <li>📍 {opp.city_label}</li>}
                            {opp.company?.website && (
                                <li>🌐 <a href={`https://${opp.company.website}`} target="_blank" rel="noopener noreferrer"
                                    style={{ color: '#00f5ff' }} className="hover:underline">{opp.company.website}</a></li>
                            )}
                            {opp.company?.contact_email && (
                                <li>📧 <a href={`mailto:${opp.company.contact_email}`}
                                    style={{ color: '#00f5ff' }} className="hover:underline">{opp.company.contact_email}</a></li>
                            )}
                        </ul>
                    </div>

                    {extraInfo.length > 0 && (
                        <div className="p-6" style={CARD}>
                            <h3 className="font-bold text-sm mb-3 text-white">Детали</h3>
                            <ul className="text-sm space-y-2">
                                {extraInfo.map(([k, v], i) => (
                                    <li key={i} className="flex justify-between gap-2">
                                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>{k}</span>
                                        <strong style={{ color: 'rgba(255,255,255,0.85)' }}>{v}</strong>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
