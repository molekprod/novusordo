
import React, { useState, useEffect } from 'react';
import { Building } from '../types';
import { ASSET_COLORS } from '../constants';

interface ProjectileSystemProps {
    buildings: Building[];
    trigger: number;
    tension: number;
    baseRadius: number;
}

export const ProjectileSystem: React.FC<ProjectileSystemProps> = ({ buildings, trigger, tension, baseRadius }) => {
    const [projectiles, setProjectiles] = useState<{id: number, tx: number, ty: number, icon: string, color: string}[]>([]);

    useEffect(() => {
        const activeBuildings = buildings.filter(b => b.count > 0);
        if (activeBuildings.length === 0) return;

        const countToSpawn = Math.min(8, Math.ceil(activeBuildings.length / 2)); 
        const newProjectiles = [];

        for(let i=0; i<countToSpawn; i++) {
            const randomIdx = Math.floor(Math.random() * activeBuildings.length);
            const sourceBuilding = activeBuildings[randomIdx];
            const color = ASSET_COLORS[sourceBuilding.id] || '#00ff41';

            const angle = (randomIdx * 45 + (Date.now() / 80)) * (Math.PI / 180); 
            // Radius matches the Helix contraction, based on dynamic baseRadius
            const radius = baseRadius - (tension * 30);
            const startX = Math.cos(angle) * radius;
            const startY = (randomIdx - activeBuildings.length / 2) * 25;

            newProjectiles.push({
                id: Math.random(),
                tx: -startX, // Target center
                ty: -startY,
                icon: sourceBuilding.icon,
                color: color
            });
        }
        setProjectiles(prev => [...prev.slice(-25), ...newProjectiles]); 
    }, [trigger, buildings, tension, baseRadius]);

    return (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
            {projectiles.map(p => {
                const startX = -p.tx;
                const startY = -p.ty;
                return (
                    <div 
                        key={p.id}
                        className="projectile"
                        style={{
                            left: `calc(50% + ${startX}px)`,
                            top: `calc(50% + ${startY}px)`,
                            '--tx': `${p.tx}px`,
                            '--ty': `${p.ty}px`,
                            color: p.color,
                        } as React.CSSProperties}
                    >
                        <div className="projectile-inner">{p.icon}</div>
                    </div>
                )
            })}
        </div>
    );
};

export const Explosion: React.FC<{ x: number, y: number, radius: number, color: string }> = ({ x, y, radius, color }) => {
    return (
        <div 
            className="absolute rounded-full border-4 opacity-0 pointer-events-none z-[60]"
            style={{
                left: '50%',
                top: '50%',
                width: `${radius * 2}px`,
                height: `${radius * 2}px`,
                borderColor: color,
                backgroundColor: `${color}33`, // 20% opacity background
                transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                animation: 'shockwave-expand 0.4s ease-out forwards'
            }}
        >
            <style>{`
                @keyframes shockwave-expand {
                    0% { transform: translate(${x}px, ${y}px) translate(-50%, -50%) scale(0.1); opacity: 1; border-width: 10px; }
                    100% { transform: translate(${x}px, ${y}px) translate(-50%, -50%) scale(1); opacity: 0; border-width: 0px; }
                }
            `}</style>
        </div>
    );
};

export const Shockwave: React.FC<{ id: number }> = () => {
    return (
        <div className="shockwave absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32" />
    );
};
