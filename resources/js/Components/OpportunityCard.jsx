import { Link } from '@inertiajs/react';

const TYPE_LABELS = { vacancy: '💼 Вакансия', internship: '🎓 Стажировка', event: '🎯 Мероприятие' };
const TYPE_COLORS = { vacancy: '#00f5ff', internship: '#00ff9d', event: '#ffe600' };
const FORMAT_LABELS = { office: '🏢 Офис', remote: '🌐 Удалённо', hybrid: '🔀 Гибрид' };
const GRADE_LABELS = { intern: 'Intern', junior: 'Junior', middle: 'Middle', senior: 'Senior' };

function formatDate(d) {
    if (!d) return '';
    return new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function OpportunityCard({ opp }) {
    const salary = opp.salary_min
        ? `${(opp.salary_min / 1000).toFixed(0)}–${(opp.salary_max / 1000).toFixed(0)}к ₽/мес`
        : opp.prize ? `🏆 ${opp.prize}` : 'Стажировка';

    const deadline = opp.event_date
        ? `📅 ${formatDate(opp.event_date)}`
        : opp.deadline ? `⏰ До ${formatDate(opp.deadline)}` : '';

    const typeColor = TYPE_COLORS[opp.type] || '#00f5ff';

    return (
        <Link
            href={`/vacancy/${opp.id}`}
            className="block rounded-2xl p-5 transition-all cursor-pointer"
            style={{
                background: 'rgba(10,22,40,0.85)',
                border: '1px solid rgba(0,245,255,0.1)',
            }}
            onMouseEnter={e => {
                e.currentTarget.style.border = '1px solid rgba(0,245,255,0.4)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,245,255,0.1)';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.border = '1px solid rgba(0,245,255,0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
        
            <div className="flex items-start gap-3 mb-3">
                <div className="w-11 h-11 rounded-lg flex items-center justify-center font-bold text-sm shrink-0"
                    style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.2)', color: typeColor }}>
                    {opp.company?.logo_letter || opp.company?.name?.[0] || '?'}
                </div>
                <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider mb-0.5" style={{ color: typeColor }}>
                        {TYPE_LABELS[opp.type] || opp.type}
                    </div>
                    <div className="font-bold text-sm truncate text-white">{opp.title}</div>
                    <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{opp.company?.name} · {opp.city_label || opp.city}</div>
                </div>
            </div>

            <div className="flex flex-wrap gap-1 mb-3">
                {(opp.tags || []).slice(0, 4).map(t => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                        style={{ background: 'rgba(0,245,255,0.08)', color: 'rgba(0,245,255,0.8)', border: '1px solid rgba(0,245,255,0.15)' }}>
                        {t}
                    </span>
                ))}
            </div>

            <div className="flex gap-3 text-xs mb-3" style={{ color: 'rgba(255,255,255,0.4)' }}>
                {opp.format && <span>{FORMAT_LABELS[opp.format]}</span>}
                {opp.grade && <span>{GRADE_LABELS[opp.grade]}</span>}
            </div>

            <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <span className="font-bold text-sm" style={{ color: typeColor }}>{salary}</span>
                {deadline && <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{deadline}</span>}
            </div>
        </Link>
    );
}
