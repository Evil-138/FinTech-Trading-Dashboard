'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ParticleBackground() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // Check WebGL support silently before attempting init
        try {
            const testCanvas = document.createElement('canvas');
            const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
            if (!gl) return; // No WebGL support — skip gracefully
        } catch {
            return;
        }

        // Scene
        const scene = new THREE.Scene();
        const W = window.innerWidth;
        const H = window.innerHeight;

        const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 1000);
        camera.position.z = 3;

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
        } catch {
            return; // Renderer creation failed — skip gracefully
        }

        renderer.setSize(W, H);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        // Particles
        const COUNT = 800;
        const positions = new Float32Array(COUNT * 3);
        const velocities = new Float32Array(COUNT * 3);
        const sizes = new Float32Array(COUNT);

        for (let i = 0; i < COUNT; i++) {
            positions[i * 3 + 0] = (Math.random() - 0.5) * 16;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
            velocities[i * 3 + 0] = (Math.random() - 0.5) * 0.002;
            velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.001;
            velocities[i * 3 + 2] = 0;
            sizes[i] = Math.random() * 1.5 + 0.5;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.PointsMaterial({
            color: 0x3b72c6,
            size: 0.025,
            transparent: true,
            opacity: 0.35,
            sizeAttenuation: true,
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // Mouse parallax
        let mouseX = 0, mouseY = 0;
        const onMouseMove = (e: MouseEvent) => {
            mouseX = (e.clientX / W - 0.5) * 0.4;
            mouseY = -(e.clientY / H - 0.5) * 0.3;
        };
        window.addEventListener('mousemove', onMouseMove);

        // Animation
        let frameId: number;
        const animate = () => {
            frameId = requestAnimationFrame(animate);

            const pos = geometry.attributes.position.array as Float32Array;
            for (let i = 0; i < COUNT; i++) {
                pos[i * 3 + 0] += velocities[i * 3 + 0];
                pos[i * 3 + 1] += velocities[i * 3 + 1];

                // Wrap around bounds
                if (pos[i * 3 + 0] > 8) pos[i * 3 + 0] = -8;
                if (pos[i * 3 + 0] < -8) pos[i * 3 + 0] = 8;
                if (pos[i * 3 + 1] > 5) pos[i * 3 + 1] = -5;
                if (pos[i * 3 + 1] < -5) pos[i * 3 + 1] = 5;
            }
            geometry.attributes.position.needsUpdate = true;

            // Smooth camera parallax
            camera.position.x += (mouseX - camera.position.x) * 0.04;
            camera.position.y += (mouseY - camera.position.y) * 0.04;

            renderer.render(scene, camera);
        };
        animate();

        // Resize
        const onResize = () => {
            const nW = window.innerWidth;
            const nH = window.innerHeight;
            camera.aspect = nW / nH;
            camera.updateProjectionMatrix();
            renderer.setSize(nW, nH);
        };
        window.addEventListener('resize', onResize);

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('resize', onResize);
            if (mount.contains(renderer.domElement)) {
                mount.removeChild(renderer.domElement);
            }
            geometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="fixed inset-0 pointer-events-none z-0"
            aria-hidden="true"
        />
    );
}
