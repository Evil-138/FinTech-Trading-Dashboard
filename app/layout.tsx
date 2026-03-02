import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import PageTransition from '@/components/layout/PageTransition';
import CustomCursor from '@/components/ui/CustomCursor';
import dynamic from 'next/dynamic';

const ParticleBackground = dynamic(
    () => import('@/components/effects/ParticleBackground'),
    { ssr: false }
);

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Maya Trading Suite — Professional Dashboard',
    description:
        'Institutional-grade trading dashboard with analytics, risk management, and trade tracking.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.variable} font-sans bg-charcoal-950 overflow-hidden`}>
                {/* WebGL background — lazy loaded, no SSR */}
                <ParticleBackground />

                {/* Subtle gradient overlay */}
                <div
                    className="fixed inset-0 pointer-events-none z-0"
                    style={{
                        background:
                            'radial-gradient(ellipse at 20% 50%, rgba(59,114,198,0.06) 0%, transparent 60%), ' +
                            'radial-gradient(ellipse at 80% 20%, rgba(80,136,216,0.04) 0%, transparent 50%)',
                    }}
                />

                {/* App shell */}
                <div className="relative z-10 flex h-screen overflow-hidden">
                    <Sidebar />
                    <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                        <TopBar />
                        <main className="flex-1 overflow-y-auto overflow-x-hidden">
                            <PageTransition>{children}</PageTransition>
                        </main>
                    </div>
                </div>

                {/* Custom cursor — client only */}
                <CustomCursor />
            </body>
        </html>
    );
}
