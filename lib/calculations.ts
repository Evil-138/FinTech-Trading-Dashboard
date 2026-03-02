// Risk Calculator Computations

export type AssetType = 'Forex' | 'Crypto' | 'Stocks';

export interface RiskCalcInputs {
    accountBalance: number;
    riskPercent: number;
    stopLossPips: number;
    entryPrice: number;
    assetType: AssetType;
}

export interface RiskCalcResults {
    dollarRisk: number;
    positionSize: number;
    lotSize: number;
    riskReward: number;
    pipValue: number;
    breakEvenPips: number;
    isHighRisk: boolean;
}

/** Standard pip values per lot */
const PIP_VALUE_PER_LOT: Record<AssetType, number> = {
    Forex: 10,     // USD per pip per standard lot
    Crypto: 1,     // approximate — varies by pair
    Stocks: 0.01,  // per cent move per share
};

export function calculateRisk(inputs: RiskCalcInputs): RiskCalcResults {
    const { accountBalance, riskPercent, stopLossPips, entryPrice, assetType } = inputs;

    if (!accountBalance || !riskPercent || !stopLossPips || !entryPrice) {
        return {
            dollarRisk: 0,
            positionSize: 0,
            lotSize: 0,
            riskReward: 0,
            pipValue: 0,
            breakEvenPips: 0,
            isHighRisk: false,
        };
    }

    const dollarRisk = (accountBalance * riskPercent) / 100;
    const pipValue = PIP_VALUE_PER_LOT[assetType];

    let lotSize = 0;
    let positionSize = 0;

    if (assetType === 'Forex') {
        // Standard lot = 100,000 units; pip value = $10/lot
        lotSize = dollarRisk / (stopLossPips * pipValue);
        positionSize = lotSize * 100000;
    } else if (assetType === 'Crypto') {
        // positionSize in coins based on price move
        const priceRisk = (stopLossPips / 10000) * entryPrice; // pips to price
        positionSize = dollarRisk / priceRisk;
        lotSize = positionSize;
    } else if (assetType === 'Stocks') {
        // stopLossPips = stop loss in cents
        const stopLossDollar = stopLossPips * 0.01;
        positionSize = dollarRisk / stopLossDollar;
        lotSize = positionSize; // shares
    }

    const riskReward = 2.0; // default 1:2

    return {
        dollarRisk: Math.round(dollarRisk * 100) / 100,
        positionSize: Math.round(positionSize * 100) / 100,
        lotSize: Math.round(lotSize * 1000) / 1000,
        riskReward,
        pipValue,
        breakEvenPips: Math.round(dollarRisk / (pipValue * lotSize || 1)),
        isHighRisk: riskPercent > 3,
    };
}

// --- P&L Calculation ---
export function calculatePnL(
    direction: 'Long' | 'Short',
    entryPrice: number,
    exitPrice: number,
    lotSize: number,
    assetType: AssetType
): number {
    if (!exitPrice) return 0;
    const diff = direction === 'Long' ? exitPrice - entryPrice : entryPrice - exitPrice;

    if (assetType === 'Forex') {
        const pips = diff * 10000;
        return Math.round(pips * 10 * lotSize * 100) / 100;
    } else if (assetType === 'Crypto') {
        return Math.round(diff * lotSize * 100) / 100;
    } else {
        return Math.round(diff * lotSize * 100) / 100;
    }
}

// --- Format helpers ---
export function formatCurrency(value: number, currency = 'USD'): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
}

export function formatPercent(value: number): string {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

export function formatNumber(value: number): string {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
}
