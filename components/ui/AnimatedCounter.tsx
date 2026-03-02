'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedCounterProps {
    value: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
    duration?: number;
    className?: string;
}

export default function AnimatedCounter({
    value,
    prefix = '',
    suffix = '',
    decimals = 2,
    duration = 1400,
    className,
}: AnimatedCounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const prevValue = useRef(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const from = prevValue.current;
        const to = value;
        const startTime = performance.now();

        const format = (n: number) =>
            new Intl.NumberFormat('en-US', {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
            }).format(n);

        const tick = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const current = from + (to - from) * eased;
            el.textContent = `${prefix}${format(current)}${suffix}`;
            if (progress < 1) requestAnimationFrame(tick);
            else prevValue.current = to;
        };

        requestAnimationFrame(tick);
    }, [value, duration, prefix, suffix, decimals]);

    return (
        <span ref={ref} className={cn('tabular-nums', className)}>
            {prefix}0.00{suffix}
        </span>
    );
}
