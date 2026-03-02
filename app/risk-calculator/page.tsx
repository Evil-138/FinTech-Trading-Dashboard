'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Calculator, Zap, TrendingUp, DollarSign, Layers } from 'lucide-react';
import { calculateRisk, AssetType, formatCurrency, formatNumber } from '@/lib/calculations';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { cn } from '@/lib/utils';

const ASSET_TYPES: AssetType[] = ['Forex', 'Crypto', 'Stocks'];

function InputField({
    label,
    value,
    onChange,
    prefix,
    suffix,
    placeholder,
    type = 'number',
    step = 'any',
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    prefix?: string;
    suffix?: string;
    placeholder?: string;
    type?: string;
    step?: string;
}) {
    return (
        <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">{label}</label>
            <div className="relative flex items-center">
                {prefix && (
                    <span className="absolute left-3 text-sm text-slate-500 font-medium pointer-events-none">{prefix}</span>
                )}
                <input
                    type={type}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className={cn(
                        'w-full bg-charcoal-800 border border-white/[0.08] rounded-xl py-2.5 text-sm text-slate-100',
                        'outline-none focus:border-muted-blue-600/50 focus:bg-charcoal-750 transition-all',
                        'placeholder:text-slate-600',
                        prefix ? 'pl-7' : 'pl-3.5',
                        suffix ? 'pr-10' : 'pr-3.5'
                    )}
                />
                {suffix && (
                    <span className="absolute right-3 text-sm text-slate-500 font-medium pointer-events-none">{suffix}</span>
                )}
            </div>
        </div>
    );
}

function ResultCard({
    label,
    value,
    icon: Icon,
    prefix = '',
    suffix = '',
    color = 'blue',
    delay = 0,
}: {
    label: string;
    value: number;
    icon: any;
    prefix?: string;
    suffix?: string;
    color?: string;
    delay?: number;
}) {
    const colorMap: Record<string, string> = {
        blue: 'from-muted-blue-600/15 to-muted-blue-800/10 border-muted-blue-600/20 text-muted-blue-300',
        green: 'from-success/10 to-success/5 border-success/20 text-success',
        amber: 'from-warning/10 to-warning/5 border-warning/20 text-warning',
        purple: 'from-purple-600/10 to-purple-800/5 border-purple-600/20 text-purple-300',
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
            className={cn(
                'rounded-2xl p-4 bg-gradient-to-br border',
                colorMap[color] ?? colorMap.blue
            )}
        >
            <div className="flex items-center gap-2 mb-2">
                <Icon size={14} className="opacity-70" />
                <span className="text-[11px] font-medium uppercase tracking-wider opacity-70">{label}</span>
            </div>
            <div className="text-xl font-semibold tabular-nums">
                {prefix}
                <AnimatedCounter value={value} decimals={suffix === 'x' || suffix === '%' ? 2 : 2} duration={600} />
                {suffix}
            </div>
        </motion.div>
    );
}

export default function RiskCalculatorPage() {
    const [balance, setBalance] = useState('10000');
    const [riskPct, setRiskPct] = useState('1');
    const [stopLoss, setStopLoss] = useState('20');
    const [entryPrice, setEntryPrice] = useState('1.0850');
    const [assetType, setAssetType] = useState<AssetType>('Forex');
    const [targetRR, setTargetRR] = useState('2');

    const results = calculateRisk({
        accountBalance: parseFloat(balance) || 0,
        riskPercent: parseFloat(riskPct) || 0,
        stopLossPips: parseFloat(stopLoss) || 0,
        entryPrice: parseFloat(entryPrice) || 0,
        assetType,
    });

    const isHighRisk = results.isHighRisk;
    const rrRatio = parseFloat(targetRR) || 2;
    const tpPips = parseFloat(stopLoss) * rrRatio || 0;

    return (
        <div className="p-6 max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-xl font-semibold text-slate-100">Risk Calculator</h1>
                <p className="text-sm text-slate-500 mt-0.5">Calculate position size and risk exposure before entering a trade.</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Inputs */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
                >
                    <GlassCard hover={false} className="space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <Calculator size={16} className="text-muted-blue-400" />
                            <h2 className="text-sm font-semibold text-slate-200">Trade Parameters</h2>
                        </div>

                        <InputField
                            label="Account Balance"
                            value={balance}
                            onChange={setBalance}
                            prefix="$"
                            placeholder="10000"
                        />
                        <InputField
                            label="Risk Percentage"
                            value={riskPct}
                            onChange={setRiskPct}
                            suffix="%"
                            placeholder="1"
                            step="0.1"
                        />
                        <InputField
                            label={assetType === 'Stocks' ? 'Stop Loss (cents)' : 'Stop Loss (pips)'}
                            value={stopLoss}
                            onChange={setStopLoss}
                            placeholder="20"
                        />
                        <InputField
                            label="Entry Price"
                            value={entryPrice}
                            onChange={setEntryPrice}
                            placeholder="1.0850"
                            step="0.0001"
                        />
                        <InputField
                            label="Target R:R Ratio"
                            value={targetRR}
                            onChange={setTargetRR}
                            suffix="x"
                            placeholder="2"
                            step="0.5"
                        />

                        {/* Asset Type */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Asset Type</label>
                            <div className="flex gap-2">
                                {ASSET_TYPES.map((a) => (
                                    <button
                                        key={a}
                                        onClick={() => setAssetType(a)}
                                        className={cn(
                                            'flex-1 py-2 rounded-xl text-xs font-medium transition-all duration-200',
                                            assetType === a
                                                ? 'bg-muted-blue-600 text-white shadow-glow-blue'
                                                : 'bg-charcoal-800 text-slate-400 hover:text-slate-200 border border-white/[0.06]'
                                        )}
                                    >
                                        {a}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </GlassCard>

                    {/* Risk Warning */}
                    <AnimatePresence>
                        {isHighRisk && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="flex items-start gap-3 p-4 rounded-2xl bg-warning/10 border border-warning/25">
                                    <AlertTriangle size={16} className="text-warning shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-semibold text-warning">High Risk Warning</p>
                                        <p className="text-xs text-warning/70 mt-0.5">
                                            Your risk of <strong>{riskPct}%</strong> exceeds the recommended maximum of 3% per trade. Reduce position size to protect your account.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Results */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
                    className="space-y-4"
                >
                    <GlassCard hover={false}>
                        <div className="flex items-center gap-2 mb-5">
                            <Zap size={16} className="text-muted-blue-400" />
                            <h2 className="text-sm font-semibold text-slate-200">Calculation Results</h2>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <ResultCard
                                label="Dollar Risk"
                                value={results.dollarRisk}
                                icon={DollarSign}
                                prefix="$"
                                color="blue"
                                delay={0.05}
                            />
                            <ResultCard
                                label={assetType === 'Forex' ? 'Lot Size' : 'Quantity'}
                                value={results.lotSize}
                                icon={Layers}
                                suffix={assetType === 'Forex' ? ' lots' : ''}
                                color="green"
                                delay={0.1}
                            />
                            <ResultCard
                                label={assetType === 'Stocks' ? 'Shares' : 'Position Size'}
                                value={results.positionSize}
                                icon={TrendingUp}
                                color="amber"
                                delay={0.15}
                            />
                            <ResultCard
                                label="Risk:Reward"
                                value={rrRatio}
                                icon={TrendingUp}
                                prefix="1:"
                                color="purple"
                                delay={0.2}
                            />
                        </div>
                    </GlassCard>

                    {/* Trade Summary */}
                    <GlassCard hover={false}>
                        <h3 className="text-sm font-semibold text-slate-200 mb-4">Trade Summary</h3>
                        <div className="space-y-3">
                            {[
                                { label: 'Account Balance', value: formatCurrency(parseFloat(balance) || 0) },
                                { label: 'Risk Amount', value: formatCurrency(results.dollarRisk), color: 'text-danger' },
                                { label: 'Stop Loss', value: `${stopLoss} ${assetType === 'Stocks' ? 'cents' : 'pips'}` },
                                { label: 'Take Profit', value: `${tpPips.toFixed(1)} pips (${rrRatio}R)`, color: 'text-success' },
                                {
                                    label: 'Required Margin (est.)',
                                    value: assetType === 'Forex'
                                        ? formatCurrency(results.lotSize * 1000)
                                        : '—',
                                },
                                { label: 'Break Even Pips', value: `${results.breakEvenPips} pips` },
                            ].map(({ label, value, color }) => (
                                <div key={label} className="flex items-center justify-between py-1.5 border-b border-white/[0.04] last:border-0">
                                    <span className="text-xs text-slate-500">{label}</span>
                                    <span className={cn('text-xs font-medium text-slate-200', color)}>{value}</span>
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    {/* Risk meter */}
                    <GlassCard hover={false}>
                        <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-3">Risk Level</h3>
                        <div className="relative h-3 bg-charcoal-800 rounded-full overflow-hidden">
                            <motion.div
                                className={cn(
                                    'absolute left-0 top-0 h-full rounded-full',
                                    parseFloat(riskPct) <= 1 ? 'bg-success' :
                                        parseFloat(riskPct) <= 2 ? 'bg-muted-blue-500' :
                                            parseFloat(riskPct) <= 3 ? 'bg-warning' : 'bg-danger'
                                )}
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(parseFloat(riskPct) / 5 * 100, 100)}%` }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                            />
                        </div>
                        <div className="flex justify-between mt-1.5">
                            <span className="text-[10px] text-slate-600">Conservative (1%)</span>
                            <span className="text-[10px] text-slate-600">Aggressive (5%+)</span>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>
        </div>
    );
}
