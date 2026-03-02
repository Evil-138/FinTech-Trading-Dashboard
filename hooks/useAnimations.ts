import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';

// Count-up animation hook
export function useCountUp(
    target: number,
    duration = 1500,
    start = true
): React.RefObject<HTMLSpanElement> {
    const ref = useRef<HTMLSpanElement>(null!);

    useEffect(() => {
        if (!start || !ref.current) return;
        const startValue = 0;
        const startTime = performance.now();

        const update = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = startValue + (target - startValue) * eased;

            if (ref.current) {
                ref.current.textContent = new Intl.NumberFormat('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                }).format(current);
            }

            if (progress < 1) requestAnimationFrame(update);
        };

        requestAnimationFrame(update);
    }, [target, duration, start]);

    return ref;
}

// Magnetic button effect
export function useMagnetic(strength = 0.3) {
    const ref = useRef<HTMLElement>(null!);

    const handleMouseMove = useCallback(
        (e: MouseEvent) => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) * strength;
            const dy = (e.clientY - cy) * strength;
            gsap.to(ref.current, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
        },
        [strength]
    );

    const handleMouseLeave = useCallback(() => {
        if (!ref.current) return;
        gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    }, []);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        el.addEventListener('mousemove', handleMouseMove);
        el.addEventListener('mouseleave', handleMouseLeave);
        return () => {
            el.removeEventListener('mousemove', handleMouseMove);
            el.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [handleMouseMove, handleMouseLeave]);

    return ref;
}

// Outside click hook
export function useOutsideClick(
    ref: React.RefObject<HTMLElement>,
    callback: () => void
) {
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                callback();
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [ref, callback]);
}
