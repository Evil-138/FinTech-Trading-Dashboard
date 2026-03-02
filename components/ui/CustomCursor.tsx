'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);

    useEffect(() => {
        document.body.classList.add('custom-cursor-active');

        let raf: number;
        let cx = 0, cy = 0;
        let tx = 0, ty = 0;

        const onMove = (e: MouseEvent) => {
            tx = e.clientX;
            ty = e.clientY;
            if (!isVisible) setIsVisible(true);
        };

        const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

        const animate = () => {
            cx = lerp(cx, tx, 0.18);
            cy = lerp(cy, ty, 0.18);

            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
            }
            if (ringRef.current) {
                ringRef.current.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
            }
            raf = requestAnimationFrame(animate);
        };
        raf = requestAnimationFrame(animate);

        const onEnter = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') ||
                target.closest('a') ||
                target.dataset.cursor === 'pointer'
            ) {
                setIsHovering(true);
            }
        };

        const onLeave = () => setIsHovering(false);
        const onDown = () => setIsClicking(true);
        const onUp = () => setIsClicking(false);

        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseover', onEnter);
        document.addEventListener('mouseout', onLeave);
        document.addEventListener('mousedown', onDown);
        document.addEventListener('mouseup', onUp);

        return () => {
            cancelAnimationFrame(raf);
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseover', onEnter);
            document.removeEventListener('mouseout', onLeave);
            document.removeEventListener('mousedown', onDown);
            document.removeEventListener('mouseup', onUp);
            document.body.classList.remove('custom-cursor-active');
        };
    }, []);

    if (!isVisible) return null;

    return (
        <>
            {/* Dot */}
            <div
                ref={dotRef}
                className="fixed top-0 left-0 pointer-events-none z-[9999] transition-all duration-75"
                style={{
                    width: isClicking ? '6px' : '8px',
                    height: isClicking ? '6px' : '8px',
                    borderRadius: '50%',
                    background: isHovering ? '#74A2E4' : '#FFFFFF',
                    boxShadow: isHovering
                        ? '0 0 12px rgba(116, 162, 228, 0.6)'
                        : '0 0 6px rgba(255,255,255,0.4)',
                    willChange: 'transform',
                }}
            />
            {/* Ring */}
            <div
                ref={ringRef}
                className="fixed top-0 left-0 pointer-events-none z-[9998]"
                style={{
                    width: isHovering ? '48px' : '32px',
                    height: isHovering ? '48px' : '32px',
                    borderRadius: '50%',
                    border: `1.5px solid ${isHovering ? 'rgba(116,162,228,0.6)' : 'rgba(255,255,255,0.25)'}`,
                    boxShadow: isHovering ? '0 0 20px rgba(116,162,228,0.15)' : 'none',
                    transition: 'width 0.25s ease, height 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
                    willChange: 'transform',
                }}
            />
        </>
    );
}
