import { useState, useEffect, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

function OpportunityNetwork() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let raf;
        let t = 0;

        const resize = () => { canvas.width = canvas.offsetWidth * 2; canvas.height = canvas.offsetHeight * 2; ctx.scale(2, 2); };
        resize();
        window.addEventListener('resize', resize);

        const W = () => canvas.offsetWidth;
        const H = () => canvas.offsetHeight;

        const nodes = [
            { x: 0.18, y: 0.15, r: 6, color: '#3b7a8a', label: 'React' },
            { x: 0.75, y: 0.10, r: 5, color: '#5b4f8a', label: 'Python' },
            { x: 0.50, y: 0.30, r: 7, color: '#3a7a6a', label: 'Node.js' },
            { x: 0.22, y: 0.52, r: 5, color: '#4a6a5a', label: 'DevOps' },
            { x: 0.80, y: 0.45, r: 6, color: '#6a4a7a', label: 'ML' },
            { x: 0.35, y: 0.75, r: 5, color: '#3b7a8a', label: 'Go' },
            { x: 0.65, y: 0.70, r: 6, color: '#5b4f8a', label: 'Java' },
            { x: 0.90, y: 0.25, r: 4, color: '#3a7a6a', label: 'SQL' },
            { x: 0.10, y: 0.35, r: 4, color: '#4a6a5a', label: 'Docker' },
            { x: 0.55, y: 0.90, r: 5, color: '#6a4a7a', label: 'iOS' },
            { x: 0.42, y: 0.12, r: 4, color: '#3b7a8a', label: 'TypeScript' },
            { x: 0.88, y: 0.65, r: 4, color: '#5b4f8a', label: 'Rust' },
        ];

        const edges = [
            [0,2],[1,2],[2,3],[2,4],[3,5],[4,6],[5,6],[1,7],[0,8],[6,9],[0,10],[1,10],[4,11],[6,11],
        ];

        function draw() {
            t += 0.008;
            const w = W(), h = H();
            ctx.clearRect(0, 0, w, h);

            ctx.strokeStyle = 'rgba(0,245,255,0.025)';
            ctx.lineWidth = 0.5;
            const gs = 60;
            for (let x = 0; x < w; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
            for (let y = 0; y < h; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

            ctx.font = '9px monospace';
            ctx.fillStyle = 'rgba(168,85,247,0.1)';
            const letters = 'ABCDEFGH';
            for (let col = 0; col < Math.ceil(w / gs); col++) {
                for (let row = 0; row < Math.ceil(h / gs); row++) {
                    if ((col + row) % 3 === 0) {
                        ctx.fillText(`${letters[col % 8]}${row}`, col * gs + 4, row * gs + 12);
                    }
                }
            }

            edges.forEach(([a, b]) => {
                const ax = nodes[a].x * w, ay = nodes[a].y * h;
                const bx = nodes[b].x * w, by = nodes[b].y * h;
                const grad = ctx.createLinearGradient(ax, ay, bx, by);
                grad.addColorStop(0, nodes[a].color + '18');
                grad.addColorStop(1, nodes[b].color + '18');
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();

                const p = (t * 0.5 + a * 0.17) % 1;
                const px = ax + (bx - ax) * p, py = ay + (by - ay) * p;
                ctx.fillStyle = nodes[a].color + '30';
                ctx.beginPath(); ctx.arc(px, py, 2, 0, Math.PI * 2); ctx.fill();
            });

            nodes.forEach((n, i) => {
                const nx = n.x * w, ny = n.y * h;
                const pulse = 1 + Math.sin(t * 2 + i) * 0.3;

                const grd = ctx.createRadialGradient(nx, ny, 0, nx, ny, n.r * 4 * pulse);
                grd.addColorStop(0, n.color + '20');
                grd.addColorStop(1, n.color + '00');
                ctx.fillStyle = grd;
                ctx.beginPath(); ctx.arc(nx, ny, n.r * 4 * pulse, 0, Math.PI * 2); ctx.fill();

                ctx.fillStyle = n.color;
                ctx.beginPath(); ctx.arc(nx, ny, n.r * pulse, 0, Math.PI * 2); ctx.fill();

                ctx.font = '10px Inter, system-ui, sans-serif';
                ctx.fillStyle = 'rgba(255,255,255,0.25)';
                ctx.fillText(n.label, nx + n.r * 2, ny + 3);
            });

            raf = requestAnimationFrame(draw);
        }
        draw();
        return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
    }, []);

    const cards = [
        { title: 'Python Developer', company: 'Яндекс', type: 'Вакансия', salary: '80 000 – 120 000 ₽', color: '#5b4f8a', icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5b4f8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>), top: '14%', left: '25%' },
        { title: 'Frontend Intern', company: 'VK Tech', type: 'Стажировка', salary: 'от 60 000 ₽', color: '#3b7a8a', icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b7a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>), top: '44%', left: '55%' },
        { title: 'Хакатон 2026', company: 'Трамплин', type: 'Мероприятие', salary: 'Призовой фонд 500K', color: '#4a6a5a', icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a6a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>), top: '72%', left: '30%' },
    ];

    return (
        <div className="relative w-full h-full overflow-hidden">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            {cards.map((c, i) => (
                <div key={i} className="absolute" style={{ top: c.top, left: c.left, animation: `float ${3 + i * 0.5}s ease-in-out infinite alternate` }}>
                    <div style={{
                        background: 'rgba(8,14,32,0.45)',
                        border: `1px solid ${c.color}15`,
                        borderRadius: 14,
                        padding: '14px 18px',
                        backdropFilter: 'blur(20px)',
                        minWidth: 190,
                        boxShadow: 'none',
                    }}>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-lg flex items-center">{c.icon}</span>
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: c.color + '20', color: c.color }}>{c.type}</span>
                        </div>
                        <div className="font-bold text-sm mb-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>{c.title}</div>
                        <div className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>{c.company}</div>
                        <div className="text-xs mt-1.5 font-semibold" style={{ color: 'rgba(100,200,170,0.5)' }}>{c.salary}</div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: '',
        terms: false,
    });
    const [showPass, setShowPass] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const ROLES = [
        { value: 'seeker',   icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>), title: 'Студент',      desc: 'Ищу стажировку или вакансию' },
        { value: 'employer', icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="12" y1="12" x2="12" y2="12.01"/></svg>), title: 'Работодатель',  desc: 'Размещаю вакансии и нахожу кандидатов' },
    ];

    const inputCls = (err) =>
        `w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-200 placeholder:text-[rgba(255,255,255,0.3)] ${
            err
                ? 'border border-red-500/60 bg-red-500/10 text-white'
                : 'border border-[rgba(255,255,255,0.08)] bg-[rgba(5,10,30,0.8)] text-white focus:border-[rgba(0,200,220,0.5)] focus:shadow-[0_0_16px_rgba(0,200,220,0.1)]'
        }`;

    return (
        <>
            <Head title="Регистрация — Трамплин" />
            <style>{`
                @keyframes float { from { transform: translateY(0px); } to { transform: translateY(-8px); } }
            `}</style>

            <div className="min-h-screen flex" style={{ background: '#050810' }}>
                <div className="fixed inset-0 pointer-events-none" style={{
                    background: 'radial-gradient(ellipse 50% 40% at 25% 40%, rgba(0,80,100,0.08) 0%, transparent 70%), radial-gradient(ellipse 40% 35% at 75% 60%, rgba(80,50,120,0.06) 0%, transparent 70%)',
                }} />

                <div className="relative z-10 flex flex-col justify-between w-full lg:w-[48%] lg:max-w-[620px] shrink-0 p-6 md:p-10 lg:px-16 lg:py-12">
                    <Link href="/" className="flex items-center gap-2.5 mb-8">
                        <svg width="28" height="28" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="9" r="2.5"/><path d="M22 4C24 1 28 4 27 9 26 5 23 3 22 4Z"/><path d="M29 13C34 18 30 28 22 30 16 32 15 26 17 22 19 18 24 17 27 16 29 15.5 30 14 29 13Z"/><path d="M16 31C13 35 16 40 22 40 17 40 12 36 16 31Z"/><path d="M5 42Q24 36 43 42" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/><path d="M7 45Q24 39 41 45" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                        <span className="font-extrabold text-xl tracking-tight" style={{
                            background: 'linear-gradient(135deg, #00f5ff 0%, #a855f7 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>ТРАМПЛИН</span>
                    </Link>

                    <div className="flex-1 flex items-center">
                        <div className="w-full max-w-lg mx-auto">
                            <div className="rounded-2xl p-9 md:p-10" style={{
                                background: 'rgba(8,14,32,0.92)',
                                border: '1px solid rgba(255,255,255,0.06)',
                                boxShadow: '0 8px 60px rgba(0,60,80,0.15), 0 0 80px rgba(5,10,30,0.5)',
                            }}>
                                <div className="mb-1">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-4" style={{
                                        background: 'rgba(0,180,200,0.06)',
                                        color: 'rgba(0,200,220,0.7)',
                                        border: '1px solid rgba(0,180,200,0.12)',
                                    }}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg> Для студентов IT</span>
                                </div>
                                <h2 className="text-2xl font-extrabold text-white mb-1">Создать аккаунт</h2>
                                <p className="text-sm mb-7" style={{ color: 'rgba(255,255,255,0.4)' }}>Присоединитесь к Opportunity Network</p>

                                <form onSubmit={submit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.65)' }}>Я — кто?</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {ROLES.map(r => (
                                                <button key={r.value} type="button"
                                                    onClick={() => setData('role', r.value)}
                                                    className="flex flex-col items-center gap-1 py-3 px-2 rounded-xl text-center transition-all duration-200"
                                                    style={{
                                                        background: data.role === r.value ? 'rgba(0,180,200,0.09)' : 'rgba(255,255,255,0.02)',
                                                        border: data.role === r.value ? '1px solid rgba(0,180,200,0.35)' : '1px solid rgba(255,255,255,0.06)',
                                                        boxShadow: data.role === r.value ? '0 0 12px rgba(0,160,180,0.1)' : 'none',
                                                    }}>
                                                    <span className="text-xl flex items-center justify-center" style={{ color: data.role === r.value ? 'rgba(0,210,230,0.9)' : 'rgba(255,255,255,0.4)' }}>{r.icon}</span>
                                                    <span className="text-xs font-bold" style={{ color: data.role === r.value ? 'rgba(0,210,230,0.9)' : 'rgba(255,255,255,0.5)' }}>{r.title}</span>
                                                    <span className="text-[10px] leading-tight hidden sm:block" style={{ color: 'rgba(255,255,255,0.3)' }}>{r.desc}</span>
                                                </button>
                                            ))}
                                        </div>
                                        {errors.role && <p className="mt-1 text-xs text-red-400">{errors.role}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="name" className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.65)' }}>Имя</label>
                                        <input id="name" type="text" value={data.name} autoComplete="name" autoFocus
                                            onChange={e => setData('name', e.target.value)} className={inputCls(errors.name)}
                                            placeholder="Иван Иванов" required />
                                        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.65)' }}>Email</label>
                                        <input id="email" type="email" value={data.email} autoComplete="username"
                                            onChange={e => setData('email', e.target.value)} className={inputCls(errors.email)}
                                            placeholder="you@example.com" required />
                                        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="password" className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.65)' }}>Пароль</label>
                                        <div className="relative">
                                            <input id="password" type={showPass ? 'text' : 'password'} value={data.password} autoComplete="new-password"
                                                onChange={e => setData('password', e.target.value)} className={inputCls(errors.password) + ' pr-10'}
                                                placeholder="Минимум 8 символов" required />
                                            <button type="button" onClick={() => setShowPass(v => !v)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                                {showPass ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg> : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
                                            </button>
                                        </div>
                                        {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="password_confirmation" className="block text-xs font-semibold mb-1.5" style={{ color: 'rgba(255,255,255,0.65)' }}>Повторите пароль</label>
                                        <div className="relative">
                                            <input id="password_confirmation" type={showConfirm ? 'text' : 'password'} value={data.password_confirmation} autoComplete="new-password"
                                                onChange={e => setData('password_confirmation', e.target.value)} className={inputCls(errors.password_confirmation) + ' pr-10'}
                                                placeholder="Повторите пароль" required />
                                            <button type="button" onClick={() => setShowConfirm(v => !v)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                                {showConfirm ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg> : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
                                            </button>
                                        </div>
                                        {errors.password_confirmation && <p className="mt-1 text-xs text-red-400">{errors.password_confirmation}</p>}
                                    </div>

                                    <div className="flex items-start gap-2.5">
                                        <input type="checkbox" id="terms" checked={data.terms}
                                            onChange={e => setData('terms', e.target.checked)}
                                            className="mt-0.5 w-4 h-4 rounded cursor-pointer accent-[rgba(0,180,200,0.8)]"
                                            style={{ accentColor: 'rgba(0,180,200,0.8)' }} />
                                        <label htmlFor="terms" className="text-xs leading-relaxed cursor-pointer select-none" style={{ color: 'rgba(255,255,255,0.4)' }}>
                                            Я принимаю условия <a href={route('terms')} target="_blank" className="underline underline-offset-2 transition-colors" style={{ color: 'rgba(0,200,220,0.8)' }}>Пользовательского соглашения</a>
                                        </label>
                                    </div>
                                    {errors.terms && <p className="text-xs text-red-400">{errors.terms}</p>}

                                    <button type="submit" disabled={processing}
                                        className="w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(0,180,200,0.25) 0%, rgba(120,80,200,0.2) 100%)',
                                            border: '1px solid rgba(0,180,200,0.35)',
                                            color: '#fff',
                                            boxShadow: '0 0 20px rgba(0,140,160,0.12)',
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 35px rgba(0,160,180,0.25)'; e.currentTarget.style.borderColor = 'rgba(0,180,200,0.6)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 20px rgba(0,140,160,0.12)'; e.currentTarget.style.borderColor = 'rgba(0,180,200,0.35)'; }}>
                                        {processing ? 'Регистрация...' : 'Зарегистрироваться'}
                                    </button>
                                </form>

                                <p className="mt-6 text-center text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                    Уже есть аккаунт?{' '}
                                    <Link href={route('login')} className="font-semibold transition" style={{ color: 'rgba(0,200,220,0.8)' }}
                                        onMouseEnter={e => e.currentTarget.style.color = 'rgba(180,140,240,0.9)'}
                                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(0,200,220,0.8)'}>
                                        Войти
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-8 mt-8">
                        {[['340+', 'Компаний'], ['8 600+', 'Студентов'], ['1 200+', 'Вакансий']].map(([val, label]) => (
                            <div key={label}>
                                <div className="text-lg font-extrabold text-white">{val}</div>
                                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="hidden lg:block flex-1 relative">
                    <OpportunityNetwork />
                    <div className="absolute inset-0 pointer-events-none" style={{
                        background: 'linear-gradient(to right, rgba(5,8,16,0.7) 0%, rgba(5,8,16,0.3) 40%, rgba(5,8,16,0.15) 100%)',
                    }} />
                    <div className="absolute top-8 right-8 z-10" style={{
                        background: 'rgba(8,14,32,0.6)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: 12,
                        padding: '10px 16px',
                        backdropFilter: 'blur(10px)',
                    }}>
                        <div className="text-xs font-bold" style={{ color: 'rgba(168,130,220,0.6)' }}>Opportunity Network</div>
                        <div className="text-[10px]" style={{ color: 'rgba(255,255,255,0.2)' }}>Live connections · 24 online</div>
                    </div>
                </div>
            </div>
        </>
    );
}
