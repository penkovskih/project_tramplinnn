import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 flex">
            <div className="hidden lg:flex flex-col justify-between w-[480px] shrink-0 p-12">
                <Link href="/" className="flex items-center gap-3 font-extrabold text-2xl text-white">
                    <span className="text-3xl">🚀</span>
                    <span>Трамплин</span>
                </Link>
                <div>
                    <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                        🎓 Для студентов IT-специальностей
                    </div>
                    <h1 className="text-4xl font-extrabold text-white leading-tight mb-4">
                        Найди свою<br />
                        <span className="text-indigo-400">первую работу</span><br />
                        в IT
                    </h1>
                    <p className="text-white/60 text-base leading-relaxed">
                        Стажировки, джуниор-вакансии и хакатоны<br />от проверенных компаний.
                    </p>
                </div>
                <div className="flex gap-8 text-white/50 text-sm">
                    <div><span className="block text-2xl font-extrabold text-white">340+</span>Компаний</div>
                    <div><span className="block text-2xl font-extrabold text-white">8 600+</span>Студентов</div>
                    <div><span className="block text-2xl font-extrabold text-white">12+</span>Вакансий</div>
                </div>
            </div>

            <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-md">

                    <Link href="/" className="flex lg:hidden items-center gap-2 font-extrabold text-xl text-white mb-8 justify-center">
                        <span className="text-2xl">🚀</span>
                        <span>Трамплин</span>
                    </Link>
                    <div className="bg-white rounded-2xl shadow-2xl p-8">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
