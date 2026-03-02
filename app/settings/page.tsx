'use client';

import { motion } from 'framer-motion';
import { Settings, Palette, Database, Shield, Info } from 'lucide-react';
import { useStore } from '@/store/useStore';
import GlassCard from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils';
import { exportPerformancePDF } from '@/utils/export';

const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD'];

export default function SettingsPage() {
    const { theme, toggleTheme, currency, setCurrency, stats } = useStore();

    const pdfStats = {
        'Account Balance': `$${stats.balance.toLocaleString()}`,
        'Daily P&L': `$${stats.dailyPnl}`,
        'Win Rate': `${stats.winRate}%`,
        'Risk:Reward': `${stats.riskReward}x`,
        'Total Trades': stats.totalTrades,
        'Profit Factor': `${stats.profitFactor}x`,
        'Max Drawdown': `${stats.maxDrawdown}%`,
        'Sharpe Ratio': stats.sharpeRatio,
    };

    return (
        <div className="p-6 space-y-6 max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-xl font-semibold text-slate-100">Settings</h1>
                <p className="text-sm text-slate-500 mt-0.5">Customize your trading dashboard experience.</p>
            </motion.div>

            {/* Appearance */}
            <GlassCard delay={0.1}>
                <div className="flex items-center gap-2 mb-4">
                    <Palette size={15} className="text-muted-blue-400" />
                    <h2 className="text-sm font-semibold text-slate-200">Appearance</h2>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-200">Theme</p>
                            <p className="text-xs text-slate-500 mt-0.5">Switch between dark and light mode</p>
                        </div>
                        <button
                            onClick={toggleTheme}
                            className={cn(
                                'relative w-11 h-6 rounded-full transition-all duration-300',
                                theme === 'dark' ? 'bg-muted-blue-600' : 'bg-slate-600'
                            )}
                        >
                            <motion.div
                                animate={{ x: theme === 'dark' ? 20 : 2 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
                            />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-200">Display Currency</p>
                            <p className="text-xs text-slate-500 mt-0.5">Currency for P&L display</p>
                        </div>
                        <select
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                            className="bg-charcoal-800 border border-white/[0.08] rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-muted-blue-600/50"
                        >
                            {currencies.map((c) => <option key={c}>{c}</option>)}
                        </select>
                    </div>
                </div>
            </GlassCard>

            {/* Reports */}
            <GlassCard delay={0.2}>
                <div className="flex items-center gap-2 mb-4">
                    <Database size={15} className="text-muted-blue-400" />
                    <h2 className="text-sm font-semibold text-slate-200">Reports & Export</h2>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-charcoal-800 border border-white/[0.06]">
                        <div>
                            <p className="text-sm text-slate-200">Performance Report (PDF)</p>
                            <p className="text-xs text-slate-500 mt-0.5">Download your trading performance summary</p>
                        </div>
                        <button
                            onClick={() => exportPerformancePDF(pdfStats as any)}
                            className="px-3 py-1.5 text-xs font-medium bg-muted-blue-600/20 text-muted-blue-400 border border-muted-blue-600/25 rounded-lg hover:bg-muted-blue-600/30 transition-colors"
                        >
                            Download PDF
                        </button>
                    </div>
                </div>
            </GlassCard>

            {/* Risk Defaults */}
            <GlassCard delay={0.3}>
                <div className="flex items-center gap-2 mb-4">
                    <Shield size={15} className="text-muted-blue-400" />
                    <h2 className="text-sm font-semibold text-slate-200">Risk Defaults</h2>
                </div>
                <div className="space-y-3 text-sm text-slate-400">
                    {[
                        ['Default Risk %', '1-2% per trade (recommended)'],
                        ['Max Daily Loss', '3-5% account drawdown limit'],
                        ['Max Drawdown', '15% before trading pause'],
                    ].map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                            <span className="text-slate-500">{label}</span>
                            <span className="text-xs text-muted-blue-400">{value}</span>
                        </div>
                    ))}
                </div>
            </GlassCard>

            {/* About */}
            <GlassCard delay={0.4}>
                <div className="flex items-center gap-2 mb-3">
                    <Info size={15} className="text-muted-blue-400" />
                    <h2 className="text-sm font-semibold text-slate-200">About</h2>
                </div>
                <div className="space-y-1">
                    <p className="text-xs text-slate-500">Maya Trading Suite <span className="text-muted-blue-400">v1.0.0</span></p>
                    <p className="text-xs text-slate-600">Built with Next.js 14 · TypeScript · Tailwind CSS · Recharts · Three.js</p>
                </div>
            </GlassCard>
        </div>
    );
}
