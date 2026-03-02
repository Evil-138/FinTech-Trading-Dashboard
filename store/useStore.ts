import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Trade, sampleTrades, portfolioStats } from '@/lib/mockData';

interface PortfolioStats {
    balance: number;
    equity: number;
    dailyPnl: number;
    dailyPnlPct: number;
    weeklyPnl: number;
    monthlyPnl: number;
    winRate: number;
    riskReward: number;
    totalTrades: number;
    profitFactor: number;
    maxDrawdown: number;
    sharpeRatio: number;
    avgWin: number;
    avgLoss: number;
    openPositions: number;
}

interface AppState {
    // Theme
    theme: 'dark' | 'light';
    setTheme: (theme: 'dark' | 'light') => void;
    toggleTheme: () => void;

    // Sidebar
    sidebarCollapsed: boolean;
    setSidebarCollapsed: (collapsed: boolean) => void;
    toggleSidebar: () => void;

    // Portfolio
    stats: PortfolioStats;
    updateStats: (stats: Partial<PortfolioStats>) => void;

    // Trades
    trades: Trade[];
    addTrade: (trade: Trade) => void;
    updateTrade: (id: string, updates: Partial<Trade>) => void;
    deleteTrade: (id: string) => void;

    // Filters
    selectedAsset: string;
    selectedStrategy: string;
    searchQuery: string;
    setSelectedAsset: (asset: string) => void;
    setSelectedStrategy: (strategy: string) => void;
    setSearchQuery: (query: string) => void;

    // Settings
    currency: string;
    setCurrency: (currency: string) => void;
}

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            // Theme
            theme: 'dark',
            setTheme: (theme) => set({ theme }),
            toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

            // Sidebar
            sidebarCollapsed: false,
            setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
            toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

            // Portfolio
            stats: portfolioStats,
            updateStats: (updates) => set((s) => ({ stats: { ...s.stats, ...updates } })),

            // Trades
            trades: sampleTrades,
            addTrade: (trade) => set((s) => ({ trades: [trade, ...s.trades] })),
            updateTrade: (id, updates) =>
                set((s) => ({
                    trades: s.trades.map((t) => (t.id === id ? { ...t, ...updates } : t)),
                })),
            deleteTrade: (id) => set((s) => ({ trades: s.trades.filter((t) => t.id !== id) })),

            // Filters
            selectedAsset: 'All',
            selectedStrategy: 'All',
            searchQuery: '',
            setSelectedAsset: (asset) => set({ selectedAsset: asset }),
            setSelectedStrategy: (strategy) => set({ selectedStrategy: strategy }),
            setSearchQuery: (query) => set({ searchQuery: query }),

            // Settings
            currency: 'USD',
            setCurrency: (currency) => set({ currency }),
        }),
        {
            name: 'fintech-dashboard-storage',
            partialize: (state) => ({
                trades: state.trades,
                theme: state.theme,
                sidebarCollapsed: state.sidebarCollapsed,
                currency: state.currency,
            }),
        }
    )
);
