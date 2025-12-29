"use client";

import { useState, useEffect, useCallback } from "react";

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isFinished: boolean;
}

interface NewYearCountdownProps {
    onFinish?: () => void;
}

export default function NewYearCountdown({ onFinish }: NewYearCountdownProps) {
    const calculateTimeLeft = useCallback((): TimeLeft => {
        const targetDate = new Date("2026-01-01T00:00:00");
        const now = new Date();
        const difference = targetDate.getTime() - now.getTime();

        if (difference <= 0) {
            return { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true };
        }

        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
            isFinished: false,
        };
    }, []);

    const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

    useEffect(() => {
        // Set initial time on mount (client-side)
        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            const updatedTime = calculateTimeLeft();
            setTimeLeft(updatedTime);

            if (updatedTime.isFinished) {
                clearInterval(timer);
                if (onFinish) onFinish();
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [calculateTimeLeft, onFinish]);

    if (!timeLeft || timeLeft.isFinished) return null;

    const TimeUnit = ({ value, label }: { value: number; label: string }) => (
        <div className="flex flex-col items-center">
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-[#0f172a]/80 backdrop-blur-xl border border-white/10 rounded-xl p-3 md:p-4 min-w-[70px] md:min-w-[90px] flex flex-col items-center shadow-2xl">
                    <span className="text-2xl md:text-4xl font-black text-white tracking-tighter tabular-nums">
                        {value.toString().padStart(2, "0")}
                    </span>
                </div>
            </div>
            <span className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-[0.2em] mt-2">
                {label}
            </span>
        </div>
    );

    return (
        <section className="container mx-auto px-4 py-12 relative z-10">
            <div className="max-w-4xl mx-auto bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-[2rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden group">
                {/* Decorative Elements */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full animate-pulse"></div>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/20 blur-[100px] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>

                <div className="relative flex flex-col items-center text-center gap-10">
                    <div className="space-y-3">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest animate-bounce">
                            <span>✨</span> Próximamente 2026 <span>✨</span>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
                            GRAN CUENTA <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">REGRESIVA</span>
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 font-medium max-w-lg mx-auto">
                            Prepárate para las mejores ofertas del nuevo año. ¡El tiempo vuela en NIKOLS!
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                        <TimeUnit value={timeLeft.days} label="Días" />
                        <TimeUnit value={timeLeft.hours} label="Horas" />
                        <TimeUnit value={timeLeft.minutes} label="Minutos" />
                        <TimeUnit value={timeLeft.seconds} label="Segundos" />
                    </div>

                    <div className="flex items-center gap-4 text-sm font-bold text-slate-400 uppercase tracking-widest">
                        <div className="h-px w-12 bg-slate-200 dark:bg-slate-800"></div>
                        <span>Fundación NIKOLS</span>
                        <div className="h-px w-12 bg-slate-200 dark:bg-slate-800"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
