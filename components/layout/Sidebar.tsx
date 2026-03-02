'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    BarChart3,
    Calculator,
    BookOpen,
    ChevronLeft,
    TrendingUp,
    Settings,
    Zap,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/risk-calculator', label: 'Risk Calc', icon: Calculator },
    { href: '/trades', label: 'Trade Tracker', icon: BookOpen },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { sidebarCollapsed, toggleSidebar } = useStore();

    return (
        <motion.aside
            animate={{ width: sidebarCollapsed ? 72 : 240 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
            className="relative flex flex-col h-screen bg-charcoal-900 border-r border-white/[0.06] shrink-0 overflow-hidden z-40"
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 py-5 border-b border-white/[0.06] h-16">
                <div className="w-8 h-8 rounded-lg bg-muted-blue-600 flex items-center justify-center shrink-0">
                    <Zap size={16} className="text-white" />
                </div>
                <AnimatePresence>
                    {!sidebarCollapsed && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                            className="flex flex-col leading-tight overflow-hidden"
                        >
                            <span className="text-sm font-semibold text-slate-100 whitespace-nowrap">
                                MAYA
                            </span>
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest whitespace-nowrap">
                                Trading Suite
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-2 py-4 space-y-1">
                {navItems.map(({ href, label, icon: Icon }) => {
                    const isActive = pathname === href;
                    return (
                        <Link key={href} href={href}>
                            <motion.div
                                whileHover={{ x: sidebarCollapsed ? 0 : 3 }}
                                whileTap={{ scale: 0.97 }}
                                className={cn(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative overflow-hidden',
                                    isActive
                                        ? 'bg-muted-blue-600/20 text-muted-blue-300'
                                        : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 bg-muted-blue-600/10 rounded-xl border border-muted-blue-600/20"
                                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <Icon
                                    size={18}
                                    className={cn(
                                        'shrink-0 relative z-10',
                                        isActive ? 'text-muted-blue-400' : 'text-slate-500 group-hover:text-slate-300'
                                    )}
                                />
                                <AnimatePresence>
                                    {!sidebarCollapsed && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -6 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -6 }}
                                            transition={{ duration: 0.18 }}
                                            className="relative z-10 whitespace-nowrap"
                                        >
                                            {label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom */}
            <div className="px-2 py-3 border-t border-white/[0.06] space-y-1">
                <Link href="/settings">
                    <div className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500',
                        'hover:bg-white/[0.04] hover:text-slate-300 transition-colors duration-200'
                    )}>
                        <Settings size={18} className="shrink-0" />
                        <AnimatePresence>
                            {!sidebarCollapsed && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="whitespace-nowrap"
                                >
                                    Settings
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>
                </Link>

                {/* Live indicator */}
                <AnimatePresence>
                    {!sidebarCollapsed && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-2 px-3 py-2"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-slow" />
                            <span className="text-[10px] text-slate-600 uppercase tracking-wider">
                                Markets Live
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Collapse toggle */}
            <button
                onClick={toggleSidebar}
                className="absolute top-[18px] -right-3 w-6 h-6 rounded-full bg-charcoal-800 border border-white/[0.08] flex items-center justify-center hover:bg-charcoal-700 transition-colors z-50"
            >
                <motion.div
                    animate={{ rotate: sidebarCollapsed ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <ChevronLeft size={12} className="text-slate-400" />
                </motion.div>
            </button>
        </motion.aside>
    );
}
