
import React, { useRef, useEffect } from 'react';

export const ParticleCanvas: React.FC<{ triggerBurst: {x: number, y: number, color: string, count: number} | null }> = ({ triggerBurst }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<any[]>([]);
    
    const createParticle = (x: number, y: number, color: string) => {
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 8 + 2;
        const life = 1.0;
        const decay = Math.random() * 0.02 + 0.01;
        const type = Math.floor(Math.random() * 3); 
        const text = type === 1 ? (Math.random() > 0.5 ? '1' : (Math.random() > 0.5 ? '0' : '$')) : '';

        return { x, y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity, life, decay, color, type, text, gravity: 0.2 };
    };

    useEffect(() => {
        if (!triggerBurst) return;
        const { x, y, color, count } = triggerBurst;
        for (let i = 0; i < count; i++) {
            particles.current.push(createParticle(x, y, color));
        }
    }, [triggerBurst]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        let animationFrameId: number;

        const render = () => {
            if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = particles.current.length - 1; i >= 0; i--) {
                const p = particles.current[i];
                p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.life -= p.decay;
                if (p.life <= 0) { particles.current.splice(i, 1); continue; }
                ctx.globalAlpha = p.life;
                ctx.fillStyle = p.color;
                if (p.type === 1) { ctx.font = 'bold 16px monospace'; ctx.fillText(p.text, p.x, p.y); } 
                else if (p.type === 2) { ctx.fillRect(p.x, p.y, 6, 6); } 
                else { ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill(); }
            }
            ctx.globalAlpha = 1;
            animationFrameId = requestAnimationFrame(render);
        };
        render();
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />;
};
