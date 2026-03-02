'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    hover?: boolean;
    glow?: 'blue' | 'green' | 'red' | 'none';
    onClick?: () => void;
}

export default function GlassCard({
    children,
    className,
    delay = 0,
    hover = true,
    glow = 'none',
    onClick,
}: GlassCardProps) {
    const glowMap = {
        blue: 'hover:shadow-glow-blue',
        green: 'hover:shadow-glow-green',
        red: 'hover:shadow-glow-red',
        none: '',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const }}
            whileHover={hover ? { y: -2, scale: 1.005 } : {}}
            onClick={onClick}
            className={cn(
                'glass rounded-2xl p-5 shadow-card transition-all duration-300',
                glowMap[glow],
                hover && 'cursor-default',
                onClick && 'cursor-pointer',
                className
            )}
        >
            {children}
        </motion.div>
    );
}
