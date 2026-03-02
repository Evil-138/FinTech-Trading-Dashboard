'use client';

import { cn } from '@/lib/utils';

interface SkeletonProps {
    className?: string;
    style?: React.CSSProperties;
}

export function Skeleton({ className, style }: SkeletonProps) {
    return (
        <div
            style={style}
            className={cn(
                'skeleton rounded-lg bg-white/[0.04]',
                className
            )}
        />
    );
}

export function CardSkeleton() {
    return (
        <div className="glass rounded-2xl p-5 space-y-3 shadow-card">
            <div className="flex items-center justify-between">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-6 w-6 rounded-lg" />
            </div>
            <Skeleton className="h-8 w-36 mt-2" />
            <Skeleton className="h-3 w-20" />
        </div>
    );
}

export function ChartSkeleton({ height = 200 }: { height?: number }) {
    return (
        <div className="glass rounded-2xl p-5 shadow-card">
            <div className="flex items-center justify-between mb-4">
                <Skeleton className="h-4 w-32" />
                <div className="flex gap-2">
                    <Skeleton className="h-7 w-16 rounded-lg" />
                    <Skeleton className="h-7 w-16 rounded-lg" />
                </div>
            </div>
            <Skeleton style={{ height }} className="w-full rounded-xl" />
        </div>
    );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
    return (
        <div className="glass rounded-2xl overflow-hidden shadow-card">
            <div className="px-5 py-4 border-b border-white/[0.06]">
                <Skeleton className="h-4 w-32" />
            </div>
            <div className="divide-y divide-white/[0.04]">
                {Array.from({ length: rows }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4 px-5 py-3.5">
                        <Skeleton className="h-3.5 w-16" />
                        <Skeleton className="h-3.5 w-10" />
                        <Skeleton className="h-3.5 w-24 ml-auto" />
                        <Skeleton className="h-3.5 w-16" />
                    </div>
                ))}
            </div>
        </div>
    );
}
