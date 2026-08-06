import { useState, useEffect } from 'react';

const FixedMenu = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [countdown, setCountdown] = useState({ dias: '00', horas: '00', minutos: '00', segundos: '00' });

    useEffect(() => {
        const handleScroll = () => {
            const heroHeight = document.querySelector('section')?.offsetHeight || 600;
            setIsVisible(window.scrollY > heroHeight);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const targetDate = new Date('2026-07-23T19:30:00').getTime();

        const updateCountdown = () => {
            const now = new Date().getTime();
            const diff = targetDate - now;

            if (diff <= 0) {
                setCountdown({ dias: '00', horas: '00', minutos: '00', segundos: '00' });
                return;
            }

            const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
            const horas = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((diff % (1000 * 60)) / 1000);

            setCountdown({
                dias: String(dias).padStart(2, '0'),
                horas: String(horas).padStart(2, '0'),
                minutos: String(minutos).padStart(2, '0'),
                segundos: String(segundos).padStart(2, '0'),
            });
        };

        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`
            fixed
            top-0
            left-0
            right-0
            z-50
            bg-gradient-to-r from-[#b966e7] to-[#2f57ef]
            py-4
            border-b border-white/5
            transition-transform
            duration-500
            ease-[cubic-bezier(0.4,0,0.2,1)]
            ${isVisible ? 'translate-y-0' : '-translate-y-full'}
        `}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-3">
                    <div className="flex items-center gap-4 flex-wrap justify-center">
                        <span className="text-white font-semibold text-sm flex items-center gap-2">
                            <span>🕐</span> Começa em:
                        </span>
                        {Object.entries(countdown).map(([key, value]) => (
                            <div key={key} className="text-center min-w-[40px]">
                                <span className="text-white font-extrabold text-xl block leading-tight">
                                    {value}
                                </span>
                                <span className="text-white/60 text-[0.5rem] uppercase tracking-wider">
                                    {key}
                                </span>
                            </div>
                        ))}
                    </div>
                    <a
                        href="#form"
                        className="
                            px-6 md:px-8
                            py-2
                            border-2 border-white/20
                            rounded-full
                            text-white
                            font-bold
                            text-xs
                            uppercase
                            tracking-wider
                            transition-all
                            duration-300
                            hover:bg-white/10
                            hover:border-white/40
                            hover:scale-105
                            backdrop-blur-sm
                            bg-white/5
                        "
                    >
                        Inscrever Gratuitamente
                    </a>
                </div>
            </div>
        </div>
    );
};

export default FixedMenu;