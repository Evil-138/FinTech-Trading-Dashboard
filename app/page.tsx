'use client';

import { Suspense } from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp, TrendingDown, DollarSign, Percent,
    Activity, BarChart2, Award, Target
} from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts';
import { useStore } from '@/store/useStore';
import { equityCurve, portfolioStats } from '@/lib/mockData';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { ChartSkeleton, CardSkeleton } from '@/components/ui/LoadingSkeleton';
import { cn } from '@/lib/utils';

const stagger = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function StatCard({
    label,
    value,
    prefix = '',
    suffix = '',
    change,
    changePct,
    icon: Icon,
    delay = 0,
    color = 'blue',
}: {
    label: string;
    value: number;
    prefix?: string;
    suffix?: string;
    change?: number;
    changePct?: number;
    icon: any;
    delay?: number;
    color?: 'blue' | 'green' | 'red' | 'amber';
}) {
    const colorMap = {
        blue: { icon: 'text-muted-blue-400', bg: 'bg-muted-blue-600/10' },
        green: { icon: 'text-success', bg: 'bg-success/10' },
        red: { icon: 'text-danger', bg: 'bg-danger/10' },
        amber: { icon: 'text-warning', bg: 'bg-warning/10' },
    };
    const isPositive = (change ?? 0) >= 0;

    return (
        <GlassCard delay={delay} glow={color === 'green' ? 'green' : color === 'red' ? 'red' : 'blue'}>
            <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</span>
                <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center', colorMap[color].bg)}>
                    <Icon size={14} className={colorMap[color].icon} />
                </div>
            </div>
            <div className="text-2xl font-semibold text-slate-100 tracking-tight">
                {prefix && <span className="text-lg font-medium text-slate-400 mr-0.5">{prefix}</span>}
                <AnimatedCounter value={value} decimals={suffix === '%' ? 1 : 2} duration={1200} />
                {suffix && <span className="text-base font-medium text-slate-400 ml-0.5">{suffix}</span>}
            </div>
            {change !== undefined && (
                <div className="flex items-center gap-1.5 mt-2">
                    {isPositive ? (
                        <TrendingUp size={12} className="text-success" />
                    ) : (
                        <TrendingDown size={12} className="text-danger" />
                    )}
                    <span className={cn('text-xs font-medium', isPositive ? 'text-success' : 'text-danger')}>
                        {isPositive ? '+' : ''}{changePct?.toFixed(2)}%
                    </span>
                    <span className="text-xs text-slate-600">today</span>
                </div>
            )}
        </GlassCard>
    );
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-charcoal-800 border border-white/10 rounded-xl px-3 py-2.5 shadow-xl">
            <p className="text-xs text-slate-500 mb-1">{label}</p>
            <p className="text-sm font-semibold text-muted-blue-300">
                ${Number(payload[0]?.value).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
        </div>
    );
};

function ActiveTradesTable() {
    const { trades } = useStore();
    const openTrades = trades.filter((t) => t.status === 'Open');

    return (
        <GlassCard delay={0.5} className="col-span-full">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-200">Active Positions</h3>
                <span className="text-xs bg-muted-blue-600/20 text-muted-blue-400 px-2 py-0.5 rounded-full">
                    {openTrades.length} open
                </span>
            </div>
            <div className="overflow-x-auto -mx-1">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-xs text-slate-600 uppercase tracking-wider">
                            <th className="text-left pb-3 pl-1 font-medium">Pair</th>
                            <th className="text-left pb-3 font-medium">Direction</th>
                            <th className="text-left pb-3 font-medium">Asset</th>
                            <th className="text-left pb-3 font-medium">Strategy</th>
                            <th className="text-left pb-3 font-medium">Entry</th>
                            <th className="text-left pb-3 font-medium">Lot</th>
                            <th className="text-right pb-3 pr-1 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.04]">
                        {openTrades.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="py-8 text-center text-slate-600 text-sm">
                                    No active positions
                                </td>
                            </tr>
                        ) : (
                            openTrades.map((trade, i) => (
                                <motion.tr
                                    key={trade.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 + i * 0.08 }}
                                    className="hover:bg-white/[0.02] transition-colors"
                                >
                                    <td className="py-3 pl-1 font-semibold text-slate-200">{trade.pair}</td>
                                    <td className="py-3">
                                        <span className={cn(
                                            'text-xs font-medium px-2 py-0.5 rounded-full',
                                            trade.direction === 'Long'
                                                ? 'bg-success/10 text-success'
                                                : 'bg-danger/10 text-danger'
                                        )}>
                                            {trade.direction}
                                        </span>
                                    </td>
                                    <td className="py-3 text-slate-400">{trade.asset}</td>
                                    <td className="py-3 text-slate-400">{trade.strategy}</td>
                                    <td className="py-3 text-slate-300 tabular-nums">{trade.entryPrice}</td>
                                    <td className="py-3 text-slate-400 tabular-nums">{trade.lotSize}</td>
                                    <td className="py-3 pr-1 text-right">
                                        <span className="inline-flex items-center gap-1.5 text-xs text-warning">
                                            <span className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse" />
                                            Running
                                        </span>
                                    </td>
                                </motion.tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </GlassCard>
    );
}

export default function DashboardPage() {
    const { stats } = useStore();
    const chartData = equityCurve.slice(-30);

    return (
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <h1 className="text-xl font-semibold text-slate-100">Overview</h1>
                <p className="text-sm text-slate-500 mt-0.5">
                    Welcome back. Here's your portfolio performance.
                </p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
                <motion.div variants={item}>
                    <StatCard
                        label="Portfolio Balance"
                        value={stats.balance}
                        prefix="$"
                        change={stats.dailyPnl}
                        changePct={stats.dailyPnlPct}
                        icon={DollarSign}
                        color="blue"
                    />
                </motion.div>
                <motion.div variants={item}>
                    <StatCard
                        label="Daily P&L"
                        value={stats.dailyPnl}
                        prefix="$"
                        change={stats.dailyPnl}
                        changePct={stats.dailyPnlPct}
                        icon={stats.dailyPnl >= 0 ? TrendingUp : TrendingDown}
                        color={stats.dailyPnl >= 0 ? 'green' : 'red'}
                    />
                </motion.div>
                <motion.div variants={item}>
                    <StatCard
                        label="Win Rate"
                        value={stats.winRate}
                        suffix="%"
                        icon={Award}
                        color="green"
                    />
                </motion.div>
                <motion.div variants={item}>
                    <StatCard
                        label="Risk:Reward"
                        value={stats.riskReward}
                        suffix="x"
                        icon={Target}
                        color="amber"
                    />
                </motion.div>
            </motion.div>

            {/* Secondary Stats */}
            <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
                <motion.div variants={item}>
                    <StatCard label="Total Trades" value={stats.totalTrades} decimals={0} icon={Activity} delay={0.1} color="blue" />
                </motion.div>
                <motion.div variants={item}>
                    <StatCard label="Profit Factor" value={stats.profitFactor} suffix="x" icon={BarChart2} delay={0.15} color="green" />
                </motion.div>
                <motion.div variants={item}>
                    <StatCard label="Max Drawdown" value={Math.abs(stats.maxDrawdown)} suffix="%" icon={TrendingDown} delay={0.2} color="red" />
                </motion.div>
                <motion.div variants={item}>
                    <StatCard label="Sharpe Ratio" value={stats.sharpeRatio} icon={Percent} delay={0.25} color="amber" />
                </motion.div>
            </motion.div>

            {/* Equity Curve */}
            <GlassCard delay={0.35} hover={false}>
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h3 className="text-sm font-semibold text-slate-200">Equity Curve</h3>
                        <p className="text-xs text-slate-500 mt-0.5">30-day rolling performance</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-success">
                            +{((chartData[chartData.length - 1].value - chartData[0].value) / chartData[0].value * 100).toFixed(1)}%
                        </span>
                        <span className="text-xs text-slate-600">this month</span>
                    </div>
                </div>
                <Suspense fallback={<div className="h-52 skeleton rounded-xl" />}>
                    <ResponsiveContainer width="100%" height={220}>
                        <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                            <defs>
                                <linearGradient id="equityGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#3B72C6" stopOpacity={0.25} />
                                    <stop offset="100%" stopColor="#3B72C6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                            <XAxis
                                dataKey="date"
                                tick={{ fill: '#64748B', fontSize: 11 }}
                                tickLine={false}
                                axisLine={false}
                                interval={6}
                            />
                            <YAxis
                                tick={{ fill: '#64748B', fontSize: 11 }}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                                width={44}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#3B72C6"
                                strokeWidth={2}
                                fill="url(#equityGrad)"
                                dot={false}
                                activeDot={{ r: 4, fill: '#74A2E4', stroke: '#3B72C6' }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </Suspense>
            </GlassCard>

            {/* Active Trades */}
            <ActiveTradesTable />
        </div>
    );
}
