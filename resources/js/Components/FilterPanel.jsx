import { useState } from 'react';

const TYPE_OPTIONS = [
    { value: 'all', label: 'Все' },
    { value: 'vacancy', label: '💼 Вакансии' },
    { value: 'internship', label: '🎓 Стажировки' },
    { value: 'event', label: '🎯 Мероприятия' },
];

const GRADE_OPTIONS = [
    { value: 'all', label: 'Все' },
    { value: 'intern', label: 'Intern' },
    { value: 'junior', label: 'Junior' },
    { value: 'middle', label: 'Middle' },
];

const FORMAT_OPTIONS = [
    { value: 'all', label: 'Все' },
    { value: 'office', label: '🏢 Офис' },
    { value: 'remote', label: '🌐 Удалённо' },
    { value: 'hybrid', label: '🔀 Гибрид' },
];

const SALARY_LEVEL_OPTIONS = [
    { value: 'all', label: 'Все' },
    { value: 'low', label: 'до 80k' },
    { value: 'mid', label: '80k-140k' },
    { value: 'high', label: '140k+' },
];

const CITY_OPTIONS = [
    { value: 'all', label: 'Все города' },
    { value: 'moscow', label: 'Москва' },
    { value: 'spb', label: 'Санкт-Петербург' },
    { value: 'kazan', label: 'Казань' },
    { value: 'remote', label: 'Удалённо' },
];

function ChipGroup({ options, value, onChange }) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {options.map(opt => (
                <button
                    key={opt.value}
                    onClick={() => onChange(opt.value)}
                    className="px-3 py-1 rounded-full text-xs font-semibold transition border"
                    style={value === opt.value
                        ? { background: 'rgba(0,245,255,0.15)', color: '#00f5ff', borderColor: 'rgba(0,245,255,0.5)', boxShadow: '0 0 8px rgba(0,245,255,0.2)' }
                        : { background: 'rgba(255,255,255,0.03)', color: '#6b7280', borderColor: 'rgba(255,255,255,0.1)' }
                    }
                    onMouseEnter={e => { if (value !== opt.value) { e.currentTarget.style.color = '#00f5ff'; e.currentTarget.style.borderColor = 'rgba(0,245,255,0.35)'; } }}
                    onMouseLeave={e => { if (value !== opt.value) { e.currentTarget.style.color = '#6b7280'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; } }}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    );
}

export default function FilterPanel({ filters, setFilters, allTags, count }) {
    const [stackSearch, setStackSearch] = useState('');

    const visibleTags = stackSearch
        ? allTags.filter(t => t.toLowerCase().includes(stackSearch.toLowerCase()))
        : allTags;

    const update = (key, val) => setFilters(prev => ({ ...prev, [key]: val }));

    const toggleStack = (tag) => {
        setFilters(prev => ({
            ...prev,
            stack: prev.stack.includes(tag)
                ? prev.stack.filter(t => t !== tag)
                : [...prev.stack, tag],
        }));
    };

    const reset = () => {
        setFilters({
            search: '', type: 'all', grade: 'all', format: 'all',
            salaryLevel: 'all', stack: [], city: 'all',
        });
        setStackSearch('');
    };

    return (
        <div className="rounded-2xl p-5 overflow-y-auto" style={{ height: 620, background: 'rgba(8,14,28,0.92)', border: '1px solid rgba(0,245,255,0.12)' }}>
            <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-sm text-white">Фильтры</h3>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Найдено: <strong style={{ color: '#00f5ff' }}>{count}</strong></span>
            </div>

            <div className="mb-4">
                <input
                    type="text"
                    placeholder="🔍 Поиск по вакансиям..."
                    value={filters.search}
                    onChange={e => update('search', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm transition focus:outline-none"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(0,245,255,0.2)', color: '#e2e8f0', caretColor: '#00f5ff' }}
                    onFocus={e => e.target.style.borderColor = '#00f5ff'}
                    onBlur={e => e.target.style.borderColor = 'rgba(0,245,255,0.2)'}
                />
            </div>

            <div className="mb-4">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(0,245,255,0.5)' }}>Тип</label>
                <ChipGroup options={TYPE_OPTIONS} value={filters.type} onChange={v => update('type', v)} />
            </div>

            <div className="mb-4">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(0,245,255,0.5)' }}>Уровень</label>
                <ChipGroup options={GRADE_OPTIONS} value={filters.grade} onChange={v => update('grade', v)} />
            </div>

            <div className="mb-4">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(0,245,255,0.5)' }}>Формат</label>
                <ChipGroup options={FORMAT_OPTIONS} value={filters.format} onChange={v => update('format', v)} />
            </div>

            <div className="mb-4">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(0,245,255,0.5)' }}>Уровень зарплаты</label>
                <ChipGroup options={SALARY_LEVEL_OPTIONS} value={filters.salaryLevel} onChange={v => update('salaryLevel', v)} />
            </div>

            <div className="mb-4">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(0,245,255,0.5)' }}>Стек технологий</label>
                <input
                    type="text"
                    placeholder="Найти тег..."
                    value={stackSearch}
                    onChange={e => setStackSearch(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg text-xs mb-2 focus:outline-none"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,245,255,0.15)', color: '#e2e8f0', caretColor: '#00f5ff' }}
                    onFocus={e => e.target.style.borderColor = '#00f5ff'}
                    onBlur={e => e.target.style.borderColor = 'rgba(0,245,255,0.15)'}
                />
                <div className="flex flex-wrap gap-1 max-h-28 overflow-y-auto">
                    {visibleTags.slice(0, 50).map(tag => (
                        <button
                            key={tag}
                            onClick={() => toggleStack(tag)}
                            className="px-2 py-0.5 rounded-full text-[11px] font-semibold transition"
                            style={filters.stack.includes(tag)
                                ? { background: 'rgba(0,245,255,0.2)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.5)' }
                                : { background: 'rgba(0,245,255,0.06)', color: 'rgba(0,245,255,0.7)', border: '1px solid transparent' }
                            }
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-5">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(0,245,255,0.5)' }}>Город</label>
                <select
                    value={filters.city}
                    onChange={e => update('city', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,245,255,0.2)', color: '#e2e8f0' }}
                    onFocus={e => e.target.style.borderColor = '#00f5ff'}
                    onBlur={e => e.target.style.borderColor = 'rgba(0,245,255,0.2)'}
                >
                    {CITY_OPTIONS.map(c => (
                        <option key={c.value} value={c.value} style={{ background: '#0a1628' }}>{c.label}</option>
                    ))}
                </select>
            </div>

            <button
                onClick={reset}
                className="w-full py-2 rounded-lg text-sm font-semibold transition"
                style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,245,255,0.4)'; e.currentTarget.style.color = '#00f5ff'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
            >
                Сбросить фильтры
            </button>
        </div>
    );
}
