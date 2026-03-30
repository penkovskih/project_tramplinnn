import { useState, useMemo, useEffect, useRef } from 'react';
import { Head, Link } from '@inertiajs/react';
import FilterPanel from '@/Components/FilterPanel';
import OpportunityCard from '@/Components/OpportunityCard';
import MapView from '@/Components/Map/MapView';

const NODES = [
    { x: 50,  y: 50,  r: 5,   color: '#00f5ff', delay: 0 },
    { x: 200, y: 80,  r: 4,   color: '#ff00aa', delay: 0.5 },
    { x: 330, y: 40,  r: 6,   color: '#ffe600', delay: 1 },
    { x: 450, y: 130, r: 4,   color: '#00f5ff', delay: 1.5 },
    { x: 120, y: 180, r: 5,   color: '#00ff88', delay: 0.8 },
    { x: 280, y: 200, r: 3,   color: '#ff00aa', delay: 0.3 },
    { x: 400, y: 220, r: 5,   color: '#00f5ff', delay: 1.2 },
    { x: 160, y: 300, r: 4,   color: '#ffe600', delay: 0.6 },
    { x: 320, y: 310, r: 6,   color: '#ff00aa', delay: 0.9 },
    { x: 470, y: 280, r: 3,   color: '#00ff88', delay: 0.2 },
    { x: 60,  y: 370, r: 4,   color: '#00f5ff', delay: 1.1 },
    { x: 220, y: 380, r: 5,   color: '#ffe600', delay: 0.4 },
];
const EDGES = [
    [0,1],[1,2],[2,3],[0,4],[4,5],[5,6],[3,6],[4,7],[5,8],[6,9],[7,8],[8,9],[7,10],[10,11],[11,8],[3,9],
];

function NetworkGraph() {
    return (
        <svg viewBox="0 0 520 420" className="w-full h-full opacity-80" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <filter id="glow-cyan">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                </filter>
                <filter id="glow-node">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <radialGradient id="g-cyan" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.8"/>
                    <stop offset="100%" stopColor="#00f5ff" stopOpacity="0"/>
                </radialGradient>
            </defs>
            {EDGES.map(([a, b], i) => (
                <line key={i}
                    x1={NODES[a].x} y1={NODES[a].y}
                    x2={NODES[b].x} y2={NODES[b].y}
                    stroke="#00f5ff" strokeWidth="1"
                    style={{ animation: `edge-pulse ${2 + (i % 3)}s ease-in-out ${(i * 0.15).toFixed(1)}s infinite` }}
                />
            ))}
            {NODES.map((n, i) => (
                <g key={i} filter="url(#glow-node)"
                    style={{ animation: `node-float ${3 + (i % 2)}s ease-in-out ${n.delay}s infinite` }}>
                    <circle cx={n.x} cy={n.y} r={n.r * 2.5} fill={n.color} opacity="0.12"/>
                    <circle cx={n.x} cy={n.y} r={n.r} fill={n.color}/>
                    <circle cx={n.x} cy={n.y} r={n.r * 1.6} fill="none" stroke={n.color} strokeWidth="0.8" opacity="0.5"/>
                </g>
            ))}
            <text x="190" y="73"  fill="#00f5ff" fontSize="9" opacity="0.7" fontFamily="monospace">Python Dev</text>
            <text x="44"  y="44"  fill="#ffe600" fontSize="9" opacity="0.7" fontFamily="monospace">Яндекс</text>
            <text x="297" y="33"  fill="#ff00aa" fontSize="9" opacity="0.7" fontFamily="monospace">Frontend</text>
            <text x="418" y="122" fill="#00ff88" fontSize="9" opacity="0.7" fontFamily="monospace">VK</text>
            <text x="296" y="330" fill="#ff00aa" fontSize="9" opacity="0.7" fontFamily="monospace">Хакатон</text>
            <text x="460" y="272" fill="#00f5ff" fontSize="9" opacity="0.7" fontFamily="monospace">Сбер</text>
        </svg>
    );
}

function DataStream() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(12)].map((_, i) => (
                <div key={i} className="absolute top-0 text-[10px] font-mono opacity-10"
                    style={{
                        left: `${(i * 8.5) % 100}%`,
                        color: i % 3 === 0 ? '#00f5ff' : i % 3 === 1 ? '#ff00aa' : '#ffe600',
                        animation: `data-fall ${4 + (i % 5)}s linear ${(i * 0.4)}s infinite`,
                    }}>
                    {['01','10','FF','A3','2B','E7','93','C1','5D','88','3F','7E'][i]}
                </div>
            ))}
        </div>
    );
}

const COMPANIES = [
    { name: 'Яндекс',   letter: 'Я', color: '#FF0000', glow: 'rgba(255,0,0,0.3)'    },
    { name: 'VK',        letter: 'VK', color: '#0077FF', glow: 'rgba(0,119,255,0.3)' },
    { name: 'Сбер',     letter: 'С', color: '#21A038', glow: 'rgba(33,160,56,0.3)' },
    { name: 'Тинькофф', letter: 'T', color: '#FFDD2D', glow: 'rgba(255,221,45,0.3)' },
    { name: '1С',        letter: '1С', color: '#FF6600', glow: 'rgba(255,102,0,0.3)' },
    { name: 'Kaspersky', letter: 'K', color: '#009900', glow: 'rgba(0,153,0,0.3)'   },
    { name: 'Ozon',      letter: 'O', color: '#005BFF', glow: 'rgba(0,91,255,0.3)'  },
    { name: 'Авито',    letter: 'A', color: '#00AAFF', glow: 'rgba(0,170,255,0.3)' },
];


export default function Welcome({ canLogin, canRegister, opportunities = [], tags = {}, auth }) {
    const user = auth?.user;
    const [filters, setFilters] = useState({
        search: '', type: 'all', grade: 'all', format: 'all',
        salaryLevel: 'all', stack: [], city: 'all',
    });
    const [view, setView] = useState('map');
    const [selectedOpp, setSelectedOpp] = useState(null);

    const filtered = useMemo(() => {
        return opportunities.filter(opp => {
            const salaryMin = opp.salary_min ?? opp.salaryMin;
            const salaryMax = opp.salary_max ?? opp.salaryMax;

            if (filters.search) {
                const hay = `${opp.title} ${opp.company?.name || ''} ${opp.description} ${(opp.tags || []).join(' ')}`.toLowerCase();
                if (!hay.includes(filters.search.toLowerCase())) return false;
            }
            if (filters.type !== 'all' && opp.type !== filters.type) return false;
            if (filters.grade !== 'all' && opp.grade !== filters.grade) return false;
            if (filters.format !== 'all' && opp.format !== filters.format) return false;
            if (filters.salaryLevel !== 'all') {
                const hasSalary = Number.isFinite(salaryMin) && Number.isFinite(salaryMax);
                if (!hasSalary) return false;

                if (filters.salaryLevel === 'low' && salaryMax > 80000) return false;
                if (filters.salaryLevel === 'mid' && (salaryMin < 80000 || salaryMax > 140000)) return false;
                if (filters.salaryLevel === 'high' && salaryMin < 140000) return false;
            }
            if (filters.city !== 'all' && opp.city !== filters.city) return false;
            if (filters.stack.length > 0) {
                const oppTags = opp.tags || [];
                if (!filters.stack.every(t => oppTags.includes(t))) return false;
            }
            return true;
        });
    }, [opportunities, filters]);

    const allTags = useMemo(() => {
        if (!tags) return [];
        return Object.values(tags).flat().map(t => t.name);
    }, [tags]);

    return (
        <>
            <Head title="Трамплин — Экосистема для первой работы в IT" />
            <style>{`
                @keyframes data-fall {
                    0%   { transform: translateY(-20px); opacity: 0; }
                    5%   { opacity: 0.12; }
                    95%  { opacity: 0.12; }
                    100% { transform: translateY(100vh); opacity: 0; }
                }
                @keyframes scanline {
                    0%   { transform: translateY(0); }
                    100% { transform: translateY(100vh); }
                }
                @keyframes float-card {
                    0%,100% { transform: translateY(0px) rotate(-1deg); }
                    50%     { transform: translateY(-12px) rotate(-1deg); }
                }
                @keyframes float-card2 {
                    0%,100% { transform: translateY(0px) rotate(1deg); }
                    50%     { transform: translateY(-8px) rotate(1deg); }
                }
                @keyframes float-card3 {
                    0%,100% { transform: translateY(0px) rotate(0.5deg); }
                    50%     { transform: translateY(-14px) rotate(0.5deg); }
                }
                @keyframes border-trace {
                    0%   { background-position: 0 0; }
                    100% { background-position: 200% 0; }
                }
                .cyber-btn {
                    position: relative;
                    overflow: hidden;
                    transition: all 0.3s;
                }
                .cyber-btn::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(90deg, transparent 0%, rgba(0,245,255,0.2) 50%, transparent 100%);
                    transform: translateX(-100%);
                    transition: transform 0.5s;
                }
                .cyber-btn:hover::before { transform: translateX(100%); }
                .cyber-card {
                    background: rgba(10, 22, 40, 0.7);
                    border: 1px solid rgba(0, 245, 255, 0.15);
                    backdrop-filter: blur(12px);
                    transition: all 0.3s;
                }
                .cyber-card:hover {
                    border-color: rgba(0, 245, 255, 0.5);
                    box-shadow: 0 0 30px rgba(0,245,255,0.1), inset 0 0 30px rgba(0,245,255,0.03);
                    transform: translateY(-4px);
                }
                .neon-text-cyan { color: #00f5ff; text-shadow: 0 0 20px rgba(0,245,255,0.8), 0 0 40px rgba(0,245,255,0.4); }
                .neon-text-magenta { color: #ff00aa; text-shadow: 0 0 20px rgba(255,0,170,0.8), 0 0 40px rgba(255,0,170,0.4); }
                .neon-text-yellow { color: #ffe600; text-shadow: 0 0 20px rgba(255,230,0,0.8), 0 0 40px rgba(255,230,0,0.4); }
                .company-chip {
                    background: rgba(10,22,40,0.8);
                    border: 1px solid rgba(0,245,255,0.12);
                    transition: all 0.3s;
                    cursor: default;
                }
                .company-chip:hover {
                    border-color: rgba(0,245,255,0.5);
                    box-shadow: 0 0 20px rgba(0,245,255,0.15);
                }
                .header-link { transition: color 0.2s, text-shadow 0.2s; }
                .header-link:hover { color: #00f5ff; text-shadow: 0 0 10px rgba(0,245,255,0.6); }
            `}</style>

            <header className="sticky top-0 z-50 h-16 border-b border-[rgba(0,245,255,0.12)]"
                style={{ background: 'rgba(5,8,16,0.9)', backdropFilter: 'blur(20px)' }}>
                <div className="max-w-7xl mx-auto px-6 h-full flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-2.5 shrink-0 cyber-logo">
                        <span className="text-2xl">🚀</span>
                        <span className="font-black text-xl tracking-tight neon-text-cyan">ТРАМПЛИН</span>
                    </Link>
                    <nav className="hidden md:flex gap-1 flex-1">
                        <a href="#map" className="px-3 py-1.5 rounded text-sm font-medium text-[#00f5ff] bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.2)]">
                            Карта возможностей
                        </a>
                        <a href="#howitworks" className="px-3 py-1.5 rounded text-sm font-medium text-gray-400 header-link">Как это работает</a>
                        <a href="#companies" className="px-3 py-1.5 rounded text-sm font-medium text-gray-400 header-link">Компании</a>
                    </nav>
                    <div className="flex gap-2 items-center">
                        {user ? (
                            <>
                                <Link href={route('dashboard')}
                                    className="cyber-btn px-4 py-2 rounded-lg text-sm font-bold border border-[rgba(0,245,255,0.4)] text-[#00f5ff] hover:bg-[rgba(0,245,255,0.08)] transition">
                                    Личный кабинет
                                </Link>
                                <Link href={route('logout')} method="post" as="button"
                                    className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-500 hover:text-[#ff00aa] transition">
                                    Выйти
                                </Link>
                            </>
                        ) : (
                            <>
                                {canLogin && (
                                    <Link href={route('login')}
                                        className="cyber-btn px-4 py-2 rounded-lg text-sm font-bold border border-[rgba(0,245,255,0.4)] text-[#00f5ff] hover:bg-[rgba(0,245,255,0.08)] transition">
                                        Войти
                                    </Link>
                                )}
                                {canRegister && (
                                    <Link href={route('register')}
                                        className="cyber-btn px-4 py-2 rounded-lg text-sm font-bold bg-[#00f5ff] text-[#050810] hover:bg-white transition">
                                        Зарегистрироваться
                                    </Link>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </header>

            <section className="relative overflow-hidden" style={{ background: 'var(--bg-deep)', minHeight: '92vh', display: 'flex', alignItems: 'center' }}>
                <div className="absolute inset-0 cyber-grid-bg opacity-100" />
                <DataStream />
                <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full opacity-20"
                    style={{ background: 'radial-gradient(circle, #00f5ff 0%, transparent 70%)', filter: 'blur(80px)' }} />
                <div className="absolute bottom-[-100px] right-0 w-[600px] h-[600px] rounded-full opacity-15"
                    style={{ background: 'radial-gradient(circle, #ff00aa 0%, transparent 70%)', filter: 'blur(100px)' }} />

                <div className="absolute left-0 right-0 h-[1px] opacity-20 pointer-events-none"
                    style={{ background: 'linear-gradient(90deg, transparent, #00f5ff, transparent)', animation: 'scanline 6s linear infinite' }} />

                <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center w-full">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-mono font-medium mb-6 border"
                            style={{ background: 'rgba(0,245,255,0.05)', borderColor: 'rgba(0,245,255,0.25)', color: '#00f5ff' }}>
                            <span className="w-2 h-2 rounded-full bg-[#00f5ff] animate-pulse inline-block" />
                            [SYS]: STUDENT_MODE_ACTIVE
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black leading-none mb-6 tracking-tight">
                            <div className="text-white mb-1">Найди свою</div>
                            <div className="glitch-wrapper">
                                <span className="glitch-text gradient-text" data-text="первую работу">первую работу</span>
                            </div>
                            <div className="text-white mt-1">в IT</div>
                        </h1>
                        <p className="text-base text-gray-400 max-w-md mb-8 leading-relaxed font-mono">
                            <span className="text-[#00f5ff]">&gt;&gt;</span> Стажировки, джуниор-вакансии и хакатоны<br />
                            <span className="text-[#00f5ff]">&gt;&gt;</span> от верифицированных компаний.<br />
                            <span className="text-[#ffe600]">&gt;&gt;</span> Всё в одном месте.
                        </p>
                        <div className="flex gap-3 flex-wrap mb-12">
                            <a href="#map"
                                className="cyber-btn px-7 py-3.5 rounded-lg font-bold text-sm text-[#050810] bg-[#00f5ff] hover:bg-white transition shadow-[0_0_30px_rgba(0,245,255,0.4)]">
                                🗺️ Смотреть на карте
                            </a>
                            {(!user && canRegister) && (
                                <Link href={route('register')}
                                    className="cyber-btn px-7 py-3.5 rounded-lg font-bold text-sm border-2 border-[rgba(255,0,170,0.6)] text-[#ff00aa] hover:bg-[rgba(255,0,170,0.08)] transition">
                                    🚀 Создать профиль
                                </Link>
                            )}
                        </div>
                        <div className="flex gap-10">
                            {[
                                [opportunities.length + '+', 'Вакансий',   '#00f5ff'],
                                ['340+',                      'Компаний',   '#ff00aa'],
                                ['8 600+',                    'Студентов',  '#ffe600'],
                            ].map(([val, label, color]) => (
                                <div key={label}>
                                    <span className="block text-2xl font-black" style={{ color, textShadow: `0 0 20px ${color}` }}>{val}</span>
                                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:block relative h-[420px]">
                        <NetworkGraph />

                        <div className="absolute top-[5%] left-0 rounded-xl p-3 flex items-center gap-3 shadow-2xl border border-[rgba(0,245,255,0.25)]"
                            style={{ background: 'rgba(10,22,40,0.9)', backdropFilter: 'blur(12px)', animation: 'float-card 3.5s ease-in-out infinite' }}>
                            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base"
                                style={{ background: 'rgba(0,245,255,0.1)', color: '#00f5ff', boxShadow: '0 0 12px rgba(0,245,255,0.3)' }}>💼</div>
                            <div>
                                <div className="font-bold text-sm text-white">Python Developer</div>
                                <div className="text-xs" style={{ color: '#00f5ff' }}>Яндекс · Стажировка</div>
                            </div>
                        </div>

                        <div className="absolute bottom-[28%] right-0 rounded-xl p-3 flex items-center gap-3 shadow-2xl border border-[rgba(255,0,170,0.25)]"
                            style={{ background: 'rgba(10,22,40,0.9)', backdropFilter: 'blur(12px)', animation: 'float-card2 4s ease-in-out 1s infinite' }}>
                            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base"
                                style={{ background: 'rgba(255,0,170,0.1)', color: '#ff00aa', boxShadow: '0 0 12px rgba(255,0,170,0.3)' }}>🎯</div>
                            <div>
                                <div className="font-bold text-sm text-white">Frontend Intern</div>
                                <div className="text-xs" style={{ color: '#ff00aa' }}>VK · Удалённо</div>
                            </div>
                        </div>

                        <div className="absolute bottom-[5%] left-[10%] rounded-xl p-3 flex items-center gap-3 shadow-2xl border border-[rgba(255,230,0,0.25)]"
                            style={{ background: 'rgba(10,22,40,0.9)', backdropFilter: 'blur(12px)', animation: 'float-card3 3s ease-in-out 2s infinite' }}>
                            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base"
                                style={{ background: 'rgba(255,230,0,0.1)', color: '#ffe600', boxShadow: '0 0 12px rgba(255,230,0,0.3)' }}>🏆</div>
                            <div>
                                <div className="font-bold text-sm text-white">Хакатон 2026</div>
                                <div className="text-xs" style={{ color: '#ffe600' }}>Сбер · 24–26 апр</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-[1px]"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.4), rgba(255,0,170,0.4), transparent)' }} />
            </section>

            <section className="py-16 px-6" id="map" style={{ background: 'var(--bg-deep)' }}>
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-between mb-7 flex-wrap gap-4">
                        <div>
                            <h2 className="text-3xl font-black text-white">Карта возможностей</h2>
                            <div className="h-[2px] w-24 mt-2 rounded" style={{ background: 'linear-gradient(90deg, #00f5ff, #ff00aa)' }} />
                        </div>
                        <div className="flex gap-1 rounded-lg p-1 border border-[rgba(0,245,255,0.15)]"
                            style={{ background: 'rgba(10,22,40,0.8)' }}>
                            <button onClick={() => setView('map')}
                                className={`flex items-center gap-1.5 px-4 py-1.5 rounded text-sm font-semibold transition ${
                                    view === 'map'
                                        ? 'text-[#050810] bg-[#00f5ff] shadow-[0_0_15px_rgba(0,245,255,0.4)]'
                                        : 'text-gray-400 hover:text-[#00f5ff]'
                                }`}>
                                 Карта
                            </button>
                            <button onClick={() => setView('list')}
                                className={`flex items-center gap-1.5 px-4 py-1.5 rounded text-sm font-semibold transition ${
                                    view === 'list'
                                        ? 'text-[#050810] bg-[#00f5ff] shadow-[0_0_15px_rgba(0,245,255,0.4)]'
                                        : 'text-gray-400 hover:text-[#00f5ff]'
                                }`}>
                                 Список
                            </button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-stretch">
                        <FilterPanel filters={filters} setFilters={setFilters} allTags={allTags} count={filtered.length} />
                        <div>
                            {view === 'map' ? (
                                <MapView opportunities={filtered} selectedOpp={selectedOpp} onSelectOpp={setSelectedOpp} />
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                                    {filtered.length === 0 ? (
                                        <div className="col-span-full text-center py-20">
                                            <div className="text-4xl mb-3">🔍</div>
                                            <div className="font-bold text-lg text-white mb-1">Ничего не найдено</div>
                                            <p className="text-gray-500 text-sm">Попробуйте изменить фильтры</p>
                                        </div>
                                    ) : filtered.map(opp => <OpportunityCard key={opp.id} opp={opp} />)}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 px-6 relative overflow-hidden" id="howitworks"
                style={{ background: 'linear-gradient(180deg, var(--bg-deep) 0%, #070d1c 100%)' }}>
                <div className="absolute inset-0 cyber-grid-bg opacity-50" />
                <div className="relative z-10 max-w-7xl mx-auto text-center">
                    <div className="inline-block font-mono text-xs text-[#00f5ff] border border-[rgba(0,245,255,0.2)] rounded-full px-4 py-1 mb-4"
                        style={{ background: 'rgba(0,245,255,0.05)' }}>
                        // HOW_IT_WORKS.exe
                    </div>
                    <h2 className="text-4xl font-black text-white mb-2">Как это работает</h2>
                    <p className="text-gray-500 mb-16 font-mono text-sm">{'>'} Три шага до первой работы в IT</p>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { num:'01', icon:'👤', color:'#00f5ff', glow:'rgba(0,245,255,0.2)', title:'Создай профиль', desc:'Укажи вуз, навыки, загрузи портфолио и подключи GitHub.' },
                            { num:'02', icon:'🗺️', color:'#ff00aa', glow:'rgba(255,0,170,0.2)', title:'Найди на карте',  desc:'Используй интерактивную карту и фильтры по технологиям.' },
                            { num:'03', icon:'🚀', color:'#ffe600', glow:'rgba(255,230,0,0.2)', title:'Откликнись',     desc:'Отправь отклик одним кликом. Работодатель получит профиль.' },
                        ].map(({ num, icon, color, glow, title, desc }) => (
                            <div key={num} className="cyber-card rounded-2xl p-8 text-left">
                                <div className="font-black text-6xl mb-4 font-mono" style={{ color, textShadow: `0 0 30px ${color}`, opacity: 0.6 }}>{num}</div>
                                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5"
                                    style={{ background: glow, border: `1px solid ${color}30`, boxShadow: `0 0 20px ${glow}` }}>
                                    {icon}
                                </div>
                                <h3 className="font-bold text-lg text-white mb-2">{title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 px-6" id="companies" style={{ background: '#070d1c' }}>
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-block font-mono text-xs text-[#ff00aa] border border-[rgba(255,0,170,0.2)] rounded-full px-4 py-1 mb-4"
                            style={{ background: 'rgba(255,0,170,0.05)' }}>
                            // VERIFIED_EMPLOYERS.json
                        </div>
                        <h2 className="text-4xl font-black text-white">Работодатели на платформе</h2>
                    </div>
                    <div className="flex flex-wrap gap-4 justify-center">
                        {COMPANIES.map(({ name, letter, color, glow }) => (
                            <div key={name} className="company-chip px-6 py-3 rounded-xl flex items-center gap-3">
                                <div className="w-9 h-9 rounded-lg font-bold text-sm flex items-center justify-center shrink-0"
                                    style={{ background: `${glow}`, border: `1px solid ${color}40`, color, boxShadow: `0 0 12px ${glow}` }}>
                                    {letter}
                                </div>
                                <span className="font-bold text-gray-300 text-sm">{name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 px-6" style={{ background: 'var(--bg-deep)' }}>
                <div className="max-w-7xl mx-auto">
                    <div className="relative rounded-3xl p-16 overflow-hidden border border-[rgba(0,245,255,0.15)]"
                        style={{ background: 'rgba(10,22,40,0.8)', backdropFilter: 'blur(20px)' }}>
                        <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 rounded-tl-3xl"
                            style={{ borderColor: 'rgba(0,245,255,0.5)' }} />
                        <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 rounded-tr-3xl"
                            style={{ borderColor: 'rgba(255,0,170,0.5)' }} />
                        <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 rounded-bl-3xl"
                            style={{ borderColor: 'rgba(255,0,170,0.5)' }} />
                        <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 rounded-br-3xl"
                            style={{ borderColor: 'rgba(0,245,255,0.5)' }} />

                        <div className="absolute inset-0 opacity-30"
                            style={{ background: 'radial-gradient(ellipse at center, rgba(0,245,255,0.1) 0%, transparent 70%)' }} />

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div>
                                <div className="font-mono text-xs text-[#00f5ff] mb-3 opacity-70">
                                    [SYSTEM]: ready_to_launch_career.sh
                                </div>
                                <h2 className="text-4xl font-black text-white mb-2">Готов сделать первый шаг?</h2>
                                <p className="text-gray-400">Регистрируйся и открой доступ ко всем возможностям</p>
                            </div>
                            {!user && canRegister && (
                                <div className="flex gap-3 flex-wrap">
                                    <Link href={route('register')}
                                        className="cyber-btn px-7 py-3.5 rounded-xl font-bold text-sm text-[#050810] bg-[#00f5ff] hover:bg-white transition shadow-[0_0_30px_rgba(0,245,255,0.4)]">
                                        👤 Я студент
                                    </Link>
                                    <Link href={route('register')}
                                        className="cyber-btn px-7 py-3.5 rounded-xl font-bold text-sm border-2 border-[rgba(255,0,170,0.5)] text-[#ff00aa] hover:bg-[rgba(255,0,170,0.08)] transition">
                                        🏢 Я компания
                                    </Link>
                                </div>
                            )}
                            {user && (
                                <Link href={route('dashboard')}
                                    className="cyber-btn px-7 py-3.5 rounded-xl font-bold text-sm text-[#050810] bg-[#00f5ff] hover:bg-white transition shadow-[0_0_30px_rgba(0,245,255,0.4)]">
                                    🚀 Личный кабинет
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <footer className="py-16 px-6 border-t border-[rgba(0,245,255,0.08)]" style={{ background: '#030608' }}>
                <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
                    <div>
                        <Link href="/" className="flex items-center gap-2 font-black text-xl mb-3">
                            <span>🚀</span>
                            <span className="neon-text-cyan cyber-logo">ТРАМПЛИН</span>
                        </Link>
                        <p className="text-xs text-gray-600 leading-relaxed font-mono">
                            // Экосистема для первой<br />
                            // работы студентов IT
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest mb-4 font-mono" style={{ color: '#00f5ff' }}>Соискателям</h4>
                        <div className="space-y-2 text-sm text-gray-500">
                            <a href="#map" className="block hover:text-[#00f5ff] transition">Вакансии</a>
                            <a href="#map" className="block hover:text-[#00f5ff] transition">Стажировки</a>
                            <a href="#map" className="block hover:text-[#00f5ff] transition">Мероприятия</a>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest mb-4 font-mono" style={{ color: '#ff00aa' }}>Работодателям</h4>
                        <div className="space-y-2 text-sm text-gray-500">
                            {canLogin
                                ? <Link href={route('login')} className="block hover:text-[#ff00aa] transition">Войти в кабинет</Link>
                                : <Link href={route('dashboard')} className="block hover:text-[#ff00aa] transition">Кабинет</Link>
                            }
                            {canRegister && <Link href={route('register')} className="block hover:text-[#ff00aa] transition">Разместить вакансию</Link>}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest mb-4 font-mono" style={{ color: '#ffe600' }}>Платформа</h4>
                        <div className="space-y-2 text-sm text-gray-500">
                            <span className="block">О проекте</span>
                            <span className="block">Блог</span>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto flex justify-between pt-6 border-t border-[rgba(255,255,255,0.04)] text-xs text-gray-700 font-mono">
                    <span>© 2026 ТРАМПЛИН</span>
                    <span style={{ color: '#00f5ff', opacity: 0.5 }}>Made with ❤️ for IT students</span>
                </div>
            </footer>
        </>
    );
}
