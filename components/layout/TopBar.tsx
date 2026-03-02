'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Settings, Bell, User } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

function LiveClock() {
    const [time, setTime] = useState('');
    useEffect(() => {
        const tick = () => {
            setTime(
                new Date().toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false,
                })
            );
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);
    return (
        <span className="text-xs font-mono text-slate-400 tabular-nums tracking-wider">
            {time}
        </span>
    );
}

export default function TopBar() {
    const { theme, toggleTheme } = useStore();
    const [hasNotif] = useState(true);

    return (
        <header className="h-14 bg-charcoal-900/80 backdrop-blur-md border-b border-white/[0.06] flex items-center justify-between px-6 shrink-0 sticky top-0 z-30">
            {/* Left */}
            <div className="flex items-center gap-4">
                <LiveClock />
                <div className="w-px h-4 bg-white/10" />
                <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                    <span className="text-[11px] text-slate-500 uppercase tracking-wide">
                        NYSE · LSE · FOREX
                    </span>
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-2">
                {/* Notification */}
                <button className="relative w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-white/[0.05] transition-colors">
                    <Bell size={16} />
                    {hasNotif && (
                        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-muted-blue-400 rounded-full" />
                    )}
                </button>

                {/* Theme toggle */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleTheme}
                    className={cn(
                        'w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
                        'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
                    )}
                >
                    {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </motion.button>

                <div className="w-px h-4 bg-white/10" />

                {/* User avatar */}
                <div className="flex items-center gap-2 pl-1">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-muted-blue-500 to-muted-blue-700 flex items-center justify-center">
                        <User size={14} className="text-white" />
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-xs font-medium text-slate-200">Maya Pro</span>
                        <span className="text-[10px] text-slate-500">Trader</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
