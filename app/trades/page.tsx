'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Trash2, Edit3, X, Check, Download, TrendingUp, TrendingDown, Activity
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Trade } from '@/lib/mockData';
import { calculatePnL, formatCurrency } from '@/lib/calculations';
import { exportTradesToCSV } from '@/utils/export';
import { generateId } from '@/lib/utils';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { cn } from '@/lib/utils';

type SortField = 'openDate' | 'pair' | 'pnl' | 'status';

function TradeModal({
    trade,
    onSave,
    onClose,
}: {
    trade?: Trade | null;
    onSave: (t: Trade) => void;
    onClose: () => void;
}) {
    const isEdit = !!trade;
    const [form, setForm] = useState<Partial<Trade>>(
        trade ?? {
            pair: '',
            direction: 'Long',
            asset: 'Forex',
            strategy: 'Breakout',
            entryPrice: 0,
            exitPrice: 0,
            lotSize: 0.1,
            openDate: new Date().toISOString().split('T')[0],
            closeDate: '',
            notes: '',
            tags: [],
            status: 'Open',
            pnl: 0,
        }
    );

    const set = (k: keyof Trade, v: any) => setForm((f) => ({ ...f, [k]: v }));

    const handleSubmit = () => {
        const pnl = form.status === 'Closed' && form.exitPrice
            ? calculatePnL(form.direction as any, form.entryPrice!, form.exitPrice!, form.lotSize!, form.asset as any)
            : 0;

        onSave({
            ...form,
            id: trade?.id ?? generateId(),
            pnl,
        } as Trade);
        onClose();
    };

    const inputCls = 'w-full bg-charcoal-800 border border-white/[0.08] rounded-xl py-2 px-3 text-sm text-slate-100 outline-none focus:border-muted-blue-600/50 transition-all placeholder:text-slate-600';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
                className="glass rounded-2xl p-6 w-full max-w-lg shadow-card max-h-[90vh] overflow-y-auto"
            >
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-base font-semibold text-slate-100">{isEdit ? 'Edit Trade' : 'Add Trade'}</h2>
                    <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] transition-colors">
                        <X size={16} />
                    </button>
                </div>

                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Pair / Symbol</label>
                            <input className={inputCls} value={form.pair} onChange={(e) => set('pair', e.target.value)} placeholder="EUR/USD" />
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Direction</label>
                            <select className={inputCls} value={form.direction} onChange={(e) => set('direction', e.target.value)}>
                                <option>Long</option>
                                <option>Short</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Asset Type</label>
                            <select className={inputCls} value={form.asset} onChange={(e) => set('asset', e.target.value)}>
                                <option>Forex</option>
                                <option>Crypto</option>
                                <option>Stocks</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Strategy</label>
                            <select className={inputCls} value={form.strategy} onChange={(e) => set('strategy', e.target.value)}>
                                {['Breakout', 'Trend Follow', 'Mean Reversion', 'Momentum', 'Scalping'].map(s => <option key={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Entry Price</label>
                            <input className={inputCls} type="number" step="any" value={form.entryPrice} onChange={(e) => set('entryPrice', parseFloat(e.target.value))} placeholder="0.00" />
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Exit Price</label>
                            <input className={inputCls} type="number" step="any" value={form.exitPrice || ''} onChange={(e) => set('exitPrice', parseFloat(e.target.value))} placeholder="0.00" />
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Lot Size</label>
                            <input className={inputCls} type="number" step="any" value={form.lotSize} onChange={(e) => set('lotSize', parseFloat(e.target.value))} placeholder="0.1" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Open Date</label>
                            <input className={inputCls} type="date" value={form.openDate} onChange={(e) => set('openDate', e.target.value)} />
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Status</label>
                            <select className={inputCls} value={form.status} onChange={(e) => set('status', e.target.value)}>
                                <option>Open</option>
                                <option>Closed</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Notes</label>
                        <textarea
                            className={cn(inputCls, 'resize-none h-20')}
                            value={form.notes}
                            onChange={(e) => set('notes', e.target.value)}
                            placeholder="Trade rationale, observations..."
                        />
                    </div>

                    <div>
                        <label className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">Tags (comma separated)</label>
                        <input
                            className={inputCls}
                            value={form.tags?.join(', ')}
                            onChange={(e) => set('tags', e.target.value.split(',').map((t) => t.trim()).filter(Boolean))}
                            placeholder="breakout, trend, london"
                        />
                    </div>
                </div>

                <div className="flex gap-3 mt-5 pt-5 border-t border-white/[0.06]">
                    <button onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-slate-400 border border-white/[0.08] hover:bg-white/[0.04] transition-colors">
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-muted-blue-600 text-white hover:bg-muted-blue-500 transition-colors shadow-glow-blue flex items-center justify-center gap-1.5"
                    >
                        <Check size={15} />
                        {isEdit ? 'Save Changes' : 'Add Trade'}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function TradesPage() {
    const { trades, addTrade, updateTrade, deleteTrade, searchQuery, setSearchQuery } = useStore();
    const [showModal, setShowModal] = useState(false);
    const [editTrade, setEditTrade] = useState<Trade | null>(null);
    const [sortField, setSortField] = useState<SortField>('openDate');
    const [sortAsc, setSortAsc] = useState(false);
    const [filterAsset, setFilterAsset] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');

    // Derived stats
    const closed = trades.filter((t) => t.status === 'Closed');
    const totalPnL = closed.reduce((sum, t) => sum + t.pnl, 0);
    const wins = closed.filter((t) => t.pnl > 0);
    const winRate = closed.length ? (wins.length / closed.length) * 100 : 0;
    const avgWin = wins.length ? wins.reduce((s, t) => s + t.pnl, 0) / wins.length : 0;
    const losses = closed.filter((t) => t.pnl <= 0);
    const avgLoss = losses.length ? losses.reduce((s, t) => s + t.pnl, 0) / losses.length : 0;

    // Filtered + sorted
    const filtered = useMemo(() => {
        let list = [...trades];
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            list = list.filter((t) =>
                t.pair.toLowerCase().includes(q) ||
                t.strategy.toLowerCase().includes(q) ||
                t.notes.toLowerCase().includes(q) ||
                t.tags.some((tag) => tag.toLowerCase().includes(q))
            );
        }
        if (filterAsset !== 'All') list = list.filter((t) => t.asset === filterAsset);
        if (filterStatus !== 'All') list = list.filter((t) => t.status === filterStatus);

        list.sort((a, b) => {
            let av: any = a[sortField];
            let bv: any = b[sortField];
            if (typeof av === 'string') av = av.toLowerCase();
            if (typeof bv === 'string') bv = bv.toLowerCase();
            return sortAsc ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
        return list;
    }, [trades, searchQuery, filterAsset, filterStatus, sortField, sortAsc]);

    const toggleSort = (f: SortField) => {
        if (sortField === f) setSortAsc(!sortAsc);
        else { setSortField(f); setSortAsc(false); }
    };

    const handleSave = (trade: Trade) => {
        if (editTrade) updateTrade(editTrade.id, trade);
        else addTrade(trade);
        setEditTrade(null);
    };

    return (
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-slate-100">Trade Tracker</h1>
                    <p className="text-sm text-slate-500 mt-0.5">Log, review, and analyze all your trades.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => exportTradesToCSV(trades)}
                        className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-muted-blue-400 border border-muted-blue-600/30 rounded-xl hover:bg-muted-blue-600/10 transition-colors"
                    >
                        <Download size={13} />
                        Export CSV
                    </button>
                    <button
                        onClick={() => { setEditTrade(null); setShowModal(true); }}
                        className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-muted-blue-600 text-white rounded-xl hover:bg-muted-blue-500 transition-colors shadow-glow-blue"
                    >
                        <Plus size={14} />
                        Add Trade
                    </button>
                </div>
            </motion.div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total P&L', value: totalPnL, prefix: '$', color: totalPnL >= 0 ? 'text-success' : 'text-danger', icon: TrendingUp, delay: 0.1 },
                    { label: 'Win Rate', value: winRate, suffix: '%', icon: Activity, delay: 0.15 },
                    { label: 'Avg Win', value: avgWin, prefix: '$', color: 'text-success', icon: TrendingUp, delay: 0.2 },
                    { label: 'Avg Loss', value: Math.abs(avgLoss), prefix: '-$', color: 'text-danger', icon: TrendingDown, delay: 0.25 },
                ].map(({ label, value, prefix, suffix, color, icon: Icon, delay }) => (
                    <GlassCard key={label} delay={delay}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-slate-500 uppercase tracking-wide">{label}</span>
                            <Icon size={14} className="text-slate-600" />
                        </div>
                        <div className={cn('text-xl font-semibold tabular-nums', color ?? 'text-slate-100')}>
                            {prefix}<AnimatedCounter value={value} decimals={2} duration={800} />{suffix ?? ''}
                        </div>
                    </GlassCard>
                ))}
            </div>

            {/* Filters & Search */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[200px]">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search pair, strategy, tag..."
                        className="w-full bg-charcoal-800 border border-white/[0.08] rounded-xl pl-9 pr-4 py-2 text-sm text-slate-200 outline-none focus:border-muted-blue-600/50 transition-all placeholder:text-slate-600"
                    />
                </div>
                <select value={filterAsset} onChange={(e) => setFilterAsset(e.target.value)} className="bg-charcoal-800 border border-white/[0.06] rounded-xl px-3 py-2 text-xs text-slate-300 outline-none cursor-pointer">
                    {['All', 'Forex', 'Crypto', 'Stocks'].map((a) => <option key={a}>{a}</option>)}
                </select>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="bg-charcoal-800 border border-white/[0.06] rounded-xl px-3 py-2 text-xs text-slate-300 outline-none cursor-pointer">
                    {['All', 'Open', 'Closed'].map((s) => <option key={s}>{s}</option>)}
                </select>
            </motion.div>

            {/* Trades Table */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                <div className="glass rounded-2xl overflow-hidden shadow-card">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm min-w-[800px]">
                            <thead>
                                <tr className="text-[10px] text-slate-600 uppercase tracking-wider border-b border-white/[0.06]">
                                    {[
                                        { label: 'Pair', field: 'pair' as SortField },
                                        { label: 'Date', field: 'openDate' as SortField },
                                        { label: 'Dir', field: null },
                                        { label: 'Asset', field: null },
                                        { label: 'Strategy', field: null },
                                        { label: 'Entry', field: null },
                                        { label: 'Exit', field: null },
                                        { label: 'Lots', field: null },
                                        { label: 'P&L', field: 'pnl' as SortField },
                                        { label: 'Status', field: 'status' as SortField },
                                        { label: '', field: null },
                                    ].map(({ label, field }) => (
                                        <th
                                            key={label}
                                            className={cn('px-4 py-3 text-left font-medium', field && 'cursor-pointer hover:text-slate-400 select-none')}
                                            onClick={() => field && toggleSort(field)}
                                        >
                                            {label} {sortField === field ? (sortAsc ? '↑' : '↓') : ''}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.04]">
                                <AnimatePresence initial={false}>
                                    {filtered.map((trade, i) => (
                                        <motion.tr
                                            key={trade.id}
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            transition={{ delay: i * 0.03 }}
                                            className="hover:bg-white/[0.02] transition-colors group"
                                        >
                                            <td className="px-4 py-3 font-semibold text-slate-200">{trade.pair}</td>
                                            <td className="px-4 py-3 text-slate-500 text-xs">{trade.openDate}</td>
                                            <td className="px-4 py-3">
                                                <span className={cn('text-xs font-medium px-1.5 py-0.5 rounded-md', trade.direction === 'Long' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger')}>
                                                    {trade.direction}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-400 text-xs">{trade.asset}</td>
                                            <td className="px-4 py-3 text-slate-400 text-xs">{trade.strategy}</td>
                                            <td className="px-4 py-3 text-slate-300 tabular-nums text-xs">{trade.entryPrice}</td>
                                            <td className="px-4 py-3 text-slate-300 tabular-nums text-xs">{trade.exitPrice || '—'}</td>
                                            <td className="px-4 py-3 text-slate-400 tabular-nums text-xs">{trade.lotSize}</td>
                                            <td className={cn('px-4 py-3 font-semibold tabular-nums text-xs', trade.pnl > 0 ? 'text-success' : trade.pnl < 0 ? 'text-danger' : 'text-slate-500')}>
                                                {trade.pnl > 0 ? '+' : ''}{trade.pnl !== 0 ? formatCurrency(trade.pnl) : '—'}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className={cn(
                                                    'inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full',
                                                    trade.status === 'Open'
                                                        ? 'bg-warning/10 text-warning'
                                                        : 'bg-slate-800 text-slate-500'
                                                )}>
                                                    {trade.status === 'Open' && <span className="w-1 h-1 bg-warning rounded-full animate-pulse" />}
                                                    {trade.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => { setEditTrade(trade); setShowModal(true); }}
                                                        className="w-6 h-6 rounded-lg flex items-center justify-center text-slate-500 hover:text-muted-blue-400 hover:bg-muted-blue-600/10 transition-colors"
                                                    >
                                                        <Edit3 size={12} />
                                                    </button>
                                                    <button
                                                        onClick={() => deleteTrade(trade.id)}
                                                        className="w-6 h-6 rounded-lg flex items-center justify-center text-slate-500 hover:text-danger hover:bg-danger/10 transition-colors"
                                                    >
                                                        <Trash2 size={12} />
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={11} className="px-4 py-12 text-center text-slate-600 text-sm">
                                            No trades found. Add your first trade!
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="px-4 py-3 border-t border-white/[0.06] flex items-center justify-between">
                        <span className="text-xs text-slate-600">{filtered.length} trade{filtered.length !== 1 ? 's' : ''}</span>
                        <span className="text-xs text-slate-600">{trades.filter(t => t.status === 'Open').length} open positions</span>
                    </div>
                </div>
            </motion.div>

            {/* Modal */}
            <AnimatePresence>
                {showModal && (
                    <TradeModal
                        trade={editTrade}
                        onSave={handleSave}
                        onClose={() => { setShowModal(false); setEditTrade(null); }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
