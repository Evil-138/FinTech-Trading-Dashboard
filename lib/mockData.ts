import { format, subDays, subMonths } from 'date-fns';

// --- Equity Curve (90 days) ---
let equity = 10000;
export const equityCurve = Array.from({ length: 90 }, (_, i) => {
    const change = (Math.random() - 0.42) * 300;
    equity = Math.max(8000, equity + change);
    return {
        date: format(subDays(new Date(), 89 - i), 'MMM dd'),
        value: Math.round(equity * 100) / 100,
        drawdown: Math.min(0, Math.round((Math.random() - 0.7) * 500 * 100) / 100),
    };
});

// --- Monthly Returns ---
export const monthlyReturns = [
    { month: 'Aug', return: 3.2, pnl: 320 },
    { month: 'Sep', return: -1.8, pnl: -180 },
    { month: 'Oct', return: 5.4, pnl: 540 },
    { month: 'Nov', return: 2.1, pnl: 210 },
    { month: 'Dec', return: -0.9, pnl: -90 },
    { month: 'Jan', return: 4.7, pnl: 470 },
    { month: 'Feb', return: 6.2, pnl: 620 },
];

// --- Asset Allocation ---
export const assetAllocation = [
    { name: 'Forex', value: 40, color: '#3B72C6' },
    { name: 'Crypto', value: 25, color: '#5088D8' },
    { name: 'Stocks', value: 20, color: '#74A2E4' },
    { name: 'Commodities', value: 10, color: '#9DBDED' },
    { name: 'Indices', value: 5, color: '#C5D8F5' },
];

// --- Heatmap (day × hour buckets) ---
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const sessions = ['London', 'NY Open', 'NY Mid', 'Asian'];
export const heatmapData = days.flatMap((day) =>
    sessions.map((session) => ({
        day,
        session,
        value: Math.round((Math.random() - 0.35) * 500),
    }))
);

// --- Sample Trades ---
export type Trade = {
    id: string;
    pair: string;
    direction: 'Long' | 'Short';
    entryPrice: number;
    exitPrice: number;
    lotSize: number;
    strategy: string;
    asset: 'Forex' | 'Crypto' | 'Stocks';
    openDate: string;
    closeDate: string;
    pnl: number;
    notes: string;
    tags: string[];
    status: 'Open' | 'Closed';
};

export const sampleTrades: Trade[] = [
    {
        id: '1',
        pair: 'EUR/USD',
        direction: 'Long',
        entryPrice: 1.0850,
        exitPrice: 1.0920,
        lotSize: 0.5,
        strategy: 'Breakout',
        asset: 'Forex',
        openDate: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
        closeDate: format(subDays(new Date(), 3), 'yyyy-MM-dd'),
        pnl: 350,
        notes: 'Clean breakout above resistance. Held through NY session.',
        tags: ['breakout', 'trend'],
        status: 'Closed',
    },
    {
        id: '2',
        pair: 'BTC/USD',
        direction: 'Short',
        entryPrice: 43800,
        exitPrice: 42900,
        lotSize: 0.01,
        strategy: 'Mean Reversion',
        asset: 'Crypto',
        openDate: format(subDays(new Date(), 8), 'yyyy-MM-dd'),
        closeDate: format(subDays(new Date(), 7), 'yyyy-MM-dd'),
        pnl: 440,
        notes: 'Overbought on 4H RSI. Quick scalp.',
        tags: ['reversion', 'scalp'],
        status: 'Closed',
    },
    {
        id: '3',
        pair: 'GBP/JPY',
        direction: 'Long',
        entryPrice: 183.50,
        exitPrice: 182.80,
        lotSize: 0.3,
        strategy: 'Trend Follow',
        asset: 'Forex',
        openDate: format(subDays(new Date(), 12), 'yyyy-MM-dd'),
        closeDate: format(subDays(new Date(), 11), 'yyyy-MM-dd'),
        pnl: -210,
        notes: 'Stop hunted below structure. Lesson: wider stop needed.',
        tags: ['trend', 'loss'],
        status: 'Closed',
    },
    {
        id: '4',
        pair: 'AAPL',
        direction: 'Long',
        entryPrice: 178.50,
        exitPrice: 183.20,
        lotSize: 10,
        strategy: 'Momentum',
        asset: 'Stocks',
        openDate: format(subDays(new Date(), 15), 'yyyy-MM-dd'),
        closeDate: format(subDays(new Date(), 10), 'yyyy-MM-dd'),
        pnl: 470,
        notes: 'Earnings momentum play. Clean break of 52w high.',
        tags: ['momentum', 'earnings'],
        status: 'Closed',
    },
    {
        id: '5',
        pair: 'USD/CHF',
        direction: 'Short',
        entryPrice: 0.8920,
        exitPrice: 0.8870,
        lotSize: 0.5,
        strategy: 'Breakout',
        asset: 'Forex',
        openDate: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
        closeDate: '',
        pnl: 0,
        notes: 'Running. SL at 0.8950.',
        tags: ['breakout'],
        status: 'Open',
    },
    {
        id: '6',
        pair: 'ETH/USD',
        direction: 'Long',
        entryPrice: 2380,
        exitPrice: 2520,
        lotSize: 0.05,
        strategy: 'Trend Follow',
        asset: 'Crypto',
        openDate: format(subDays(new Date(), 20), 'yyyy-MM-dd'),
        closeDate: format(subDays(new Date(), 16), 'yyyy-MM-dd'),
        pnl: 700,
        notes: 'Great trend continuation after consolidation.',
        tags: ['trend'],
        status: 'Closed',
    },
    {
        id: '7',
        pair: 'EUR/GBP',
        direction: 'Short',
        entryPrice: 0.8540,
        exitPrice: 0.8490,
        lotSize: 0.4,
        strategy: 'Mean Reversion',
        asset: 'Forex',
        openDate: format(subDays(new Date(), 25), 'yyyy-MM-dd'),
        closeDate: format(subDays(new Date(), 23), 'yyyy-MM-dd'),
        pnl: 200,
        notes: 'Range rejection at upper band.',
        tags: ['reversion', 'range'],
        status: 'Closed',
    },
    {
        id: '8',
        pair: 'NAS100',
        direction: 'Long',
        entryPrice: 17800,
        exitPrice: 18050,
        lotSize: 0.1,
        strategy: 'Momentum',
        asset: 'Stocks',
        openDate: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
        closeDate: '',
        pnl: 0,
        notes: 'Running. Target at 18300.',
        tags: ['momentum', 'indices'],
        status: 'Open',
    },
];

// --- Portfolio Stats ---
export const portfolioStats = {
    balance: 13480,
    equity: 13850,
    dailyPnl: 320,
    dailyPnlPct: 2.37,
    weeklyPnl: 940,
    monthlyPnl: 1820,
    winRate: 68.5,
    riskReward: 1.8,
    totalTrades: 127,
    profitFactor: 2.1,
    maxDrawdown: -8.4,
    sharpeRatio: 1.92,
    avgWin: 380,
    avgLoss: -210,
    openPositions: 2,
};
