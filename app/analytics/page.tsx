'use client';

import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import {
    LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Legend
} from 'recharts';
import { Filter, Download } from 'lucide-react';
import { equityCurve, monthlyReturns, assetAllocation, heatmapData } from '@/lib/mockData';
import GlassCard from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils';
import { exportTradesToCSV } from '@/utils/export';
import { useStore } from '@/store/useStore';

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
};

const ASSETS = ['All', 'Forex', 'Crypto', 'Stocks'];
const STRATEGIES = ['All', 'Breakout', 'Trend Follow', 'Mean Reversion', 'Momentum'];
const RANGES = ['7D', '30D', '90D'];

function ChartTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-charcoal-800 border border-white/10 rounded-xl px-3 py-2.5 shadow-xl">
            <p className="text-xs text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>
                    {p.name}: {typeof p.value === 'number' && p.value < 0 ? '-' : ''}
                    ${Math.abs(p.value).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
            ))}
        </div>
    );
}

function HeatmapCell({ value }: { value: number }) {
    const max = 500;
    const intensity = Math.abs(value) / max;
    const isPos = value >= 0;
    const bg = isPos
        ? `rgba(34,197,94,${0.08 + intensity * 0.4})`
        : `rgba(239,68,68,${0.08 + intensity * 0.4})`;

    return (
        <motion.div
            whileHover={{ scale: 1.05, zIndex: 10 }}
            className="relative h-10 rounded-lg flex items-center justify-center text-[10px] font-medium cursor-default"
            style={{ background: bg, color: isPos ? '#86efac' : '#fca5a5' }}
            title={`$${value}`}
        >
            {value > 0 ? '+' : ''}{value}
        </motion.div>
    );
}

export default function AnalyticsPage() {
    const [range, setRange] = useState('30D');
    const [asset, setAsset] = useState('All');
    const [strategy, setStrategy] = useState('All');
    const { trades } = useStore();

    const rangeMap: Record<string, number> = { '7D': 7, '30D': 30, '90D': 90 };
    const chartData = equityCurve.slice(-rangeMap[range]);

    // Drawdown data
    const drawdownData = chartData.map((d) => ({
        date: d.date,
        drawdown: Math.min(0, d.drawdown),
    }));

    // Heatmap grid
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const sessions = ['Asian', 'London', 'NY Open', 'NY Mid'];

    return (
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h1 className="text-xl font-semibold text-slate-100">Analytics</h1>
                <p className="text-sm text-slate-500 mt-0.5">Deep dive into your trading performance.</p>
            </motion.div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="flex flex-wrap items-center gap-3"
            >
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Filter size={13} />
                    <span>Filters:</span>
                </div>

                {/* Range */}
                <div className="flex gap-1 bg-charcoal-800 rounded-lg p-0.5 border border-white/[0.06]">
                    {RANGES.map((r) => (
                        <button
                            key={r}
                            onClick={() => setRange(r)}
                            className={cn(
                                'px-3 py-1.5 text-xs rounded-md font-medium transition-all',
                                range === r
                                    ? 'bg-muted-blue-600 text-white'
                                    : 'text-slate-400 hover:text-slate-200'
                            )}
                        >
                            {r}
                        </button>
                    ))}
                </div>

                {/* Asset */}
                <select
                    value={asset}
                    onChange={(e) => setAsset(e.target.value)}
                    className="bg-charcoal-800 border border-white/[0.06] rounded-lg px-3 py-1.5 text-xs text-slate-300 outline-none focus:border-muted-blue-600/50 cursor-pointer"
                >
                    {ASSETS.map((a) => <option key={a}>{a}</option>)}
                </select>

                {/* Strategy */}
                <select
                    value={strategy}
                    onChange={(e) => setStrategy(e.target.value)}
                    className="bg-charcoal-800 border border-white/[0.06] rounded-lg px-3 py-1.5 text-xs text-slate-300 outline-none focus:border-muted-blue-600/50 cursor-pointer"
                >
                    {STRATEGIES.map((s) => <option key={s}>{s}</option>)}
                </select>

                <button
                    onClick={() => exportTradesToCSV(trades)}
                    className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-blue-400 border border-muted-blue-600/30 rounded-lg hover:bg-muted-blue-600/10 transition-colors"
                >
                    <Download size={13} />
                    Export CSV
                </button>
            </motion.div>

            <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
                {/* Row 1: Equity Line + Bar */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div variants={item}>
                        <GlassCard hover={false}>
                            <div className="mb-4">
                                <h3 className="text-sm font-semibold text-slate-200">Equity Growth</h3>
                                <p className="text-xs text-slate-500 mt-0.5">{range} rolling equity</p>
                            </div>
                            <Suspense fallback={<div className="h-52 skeleton rounded-xl" />}>
                                <ResponsiveContainer width="100%" height={210}>
                                    <LineChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                        <XAxis dataKey="date" tick={{ fill: '#64748B', fontSize: 10 }} tickLine={false} axisLine={false} interval={Math.floor(chartData.length / 4)} />
                                        <YAxis tick={{ fill: '#64748B', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} width={40} />
                                        <Tooltip content={<ChartTooltip />} />
                                        <Line type="monotone" dataKey="value" stroke="#3B72C6" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: '#74A2E4' }} name="Equity" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </Suspense>
                        </GlassCard>
                    </motion.div>

                    <motion.div variants={item}>
                        <GlassCard hover={false}>
                            <div className="mb-4">
                                <h3 className="text-sm font-semibold text-slate-200">Monthly Returns</h3>
                                <p className="text-xs text-slate-500 mt-0.5">P&L by month</p>
                            </div>
                            <Suspense fallback={<div className="h-52 skeleton rounded-xl" />}>
                                <ResponsiveContainer width="100%" height={210}>
                                    <BarChart data={monthlyReturns} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                        <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 10 }} tickLine={false} axisLine={false} />
                                        <YAxis tick={{ fill: '#64748B', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} width={36} />
                                        <Tooltip content={<ChartTooltip />} />
                                        <Bar dataKey="return" name="Return" radius={[4, 4, 0, 0]}>
                                            {monthlyReturns.map((entry, i) => (
                                                <Cell key={i} fill={entry.return >= 0 ? '#22C55E' : '#EF4444'} opacity={0.8} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </Suspense>
                        </GlassCard>
                    </motion.div>
                </div>

                {/* Row 2: Pie + Drawdown */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div variants={item}>
                        <GlassCard hover={false}>
                            <div className="mb-4">
                                <h3 className="text-sm font-semibold text-slate-200">Asset Allocation</h3>
                                <p className="text-xs text-slate-500 mt-0.5">Portfolio distribution</p>
                            </div>
                            <Suspense fallback={<div className="h-52 skeleton rounded-xl" />}>
                                <div className="flex items-center gap-6">
                                    <ResponsiveContainer width="50%" height={200}>
                                        <PieChart>
                                            <Pie data={assetAllocation} dataKey="value" cx="50%" cy="50%" innerRadius={55} outerRadius={80} strokeWidth={0}>
                                                {assetAllocation.map((entry, i) => (
                                                    <Cell key={i} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip formatter={(v: any) => `${v}%`} contentStyle={{ background: '#131A22', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8 }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="space-y-2 flex-1">
                                        {assetAllocation.map((entry) => (
                                            <div key={entry.name} className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
                                                    <span className="text-xs text-slate-400">{entry.name}</span>
                                                </div>
                                                <span className="text-xs font-medium text-slate-200">{entry.value}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Suspense>
                        </GlassCard>
                    </motion.div>

                    <motion.div variants={item}>
                        <GlassCard hover={false}>
                            <div className="mb-4">
                                <h3 className="text-sm font-semibold text-slate-200">Drawdown</h3>
                                <p className="text-xs text-slate-500 mt-0.5">Peak-to-trough decline</p>
                            </div>
                            <Suspense fallback={<div className="h-52 skeleton rounded-xl" />}>
                                <ResponsiveContainer width="100%" height={200}>
                                    <AreaChart data={drawdownData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                                        <defs>
                                            <linearGradient id="ddGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.25} />
                                                <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                        <XAxis dataKey="date" tick={{ fill: '#64748B', fontSize: 10 }} tickLine={false} axisLine={false} interval={6} />
                                        <YAxis tick={{ fill: '#64748B', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} width={40} />
                                        <Tooltip contentStyle={{ background: '#131A22', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8 }} />
                                        <Area type="monotone" dataKey="drawdown" stroke="#EF4444" strokeWidth={1.5} fill="url(#ddGrad)" dot={false} name="Drawdown" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </Suspense>
                        </GlassCard>
                    </motion.div>
                </div>

                {/* Heatmap */}
                <motion.div variants={item}>
                    <GlassCard hover={false}>
                        <div className="mb-5">
                            <h3 className="text-sm font-semibold text-slate-200">Performance Heatmap</h3>
                            <p className="text-xs text-slate-500 mt-0.5">P&L by day and trading session</p>
                        </div>
                        <div className="overflow-x-auto">
                            <div className="min-w-[480px]">
                                {/* Session headers */}
                                <div className="grid gap-2 mb-2" style={{ gridTemplateColumns: '48px repeat(4, 1fr)' }}>
                                    <div />
                                    {sessions.map((s) => (
                                        <div key={s} className="text-center text-[10px] text-slate-500 font-medium uppercase tracking-wider">{s}</div>
                                    ))}
                                </div>
                                {/* Grid */}
                                {days.map((day) => (
                                    <div key={day} className="grid gap-2 mb-2" style={{ gridTemplateColumns: '48px repeat(4, 1fr)' }}>
                                        <div className="flex items-center text-xs text-slate-600 font-medium">{day}</div>
                                        {sessions.map((session) => {
                                            const d = heatmapData.find((h) => h.day === day && h.session === session);
                                            return <HeatmapCell key={session} value={d?.value ?? 0} />;
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/[0.06]">
                            <span className="text-xs text-slate-600">Loss</span>
                            <div className="flex h-3 flex-1 rounded-full overflow-hidden">
                                <div className="flex-1" style={{ background: 'linear-gradient(to right, rgba(239,68,68,0.5), rgba(239,68,68,0.1), rgba(34,197,94,0.1), rgba(34,197,94,0.5))' }} />
                            </div>
                            <span className="text-xs text-slate-600">Profit</span>
                        </div>
                    </GlassCard>
                </motion.div>
            </motion.div>
        </div>
    );
}
