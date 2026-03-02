// Export trades to CSV
import { Trade } from '@/lib/mockData';
import { formatCurrency } from '@/lib/calculations';

export function exportTradesToCSV(trades: Trade[]): void {
    const headers = [
        'ID', 'Pair', 'Direction', 'Asset', 'Strategy',
        'Entry Price', 'Exit Price', 'Lot Size', 'P&L', 'Status',
        'Open Date', 'Close Date', 'Notes', 'Tags'
    ];

    const rows = trades.map((t) => [
        t.id,
        t.pair,
        t.direction,
        t.asset,
        t.strategy,
        t.entryPrice,
        t.exitPrice,
        t.lotSize,
        t.pnl,
        t.status,
        t.openDate,
        t.closeDate,
        `"${t.notes.replace(/"/g, '""')}"`,
        t.tags.join(';'),
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map((r) => r.join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `trades_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

export function exportPerformancePDF(stats: Record<string, number | string>): void {
    // Mock PDF — opens print dialog with formatted report
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
    <html>
      <head>
        <title>Performance Report</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; color: #111; }
          h1 { color: #1E40AF; border-bottom: 2px solid #1E40AF; padding-bottom: 12px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          td, th { padding: 10px 16px; text-align: left; border-bottom: 1px solid #e5e7eb; }
          th { background: #f3f4f6; font-weight: 600; }
          .positive { color: #16a34a; font-weight: 600; }
          .negative { color: #dc2626; font-weight: 600; }
          .header-meta { color: #6b7280; font-size: 13px; margin-top: 4px; }
        </style>
      </head>
      <body>
        <h1>Trading Performance Report</h1>
        <p class="header-meta">Generated: ${new Date().toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
        <table>
          <thead><tr><th>Metric</th><th>Value</th></tr></thead>
          <tbody>
            ${Object.entries(stats).map(([k, v]) => `
              <tr>
                <td>${k}</td>
                <td class="${typeof v === 'number' && v >= 0 ? 'positive' : typeof v === 'number' ? 'negative' : ''}">${v}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
    </html>
  `);
    printWindow.document.close();
    printWindow.print();
}
