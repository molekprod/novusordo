
import React from 'react';
import { Building, Enemy } from '../types';
import { EyePyramid } from './Icons';
import { EnemyUnit } from './EnemyUnit';
import { ProjectileSystem, Explosion, Shockwave } from './VisualEffects';

interface GameArenaProps {
    buildings: Building[];
    enemies: Enemy[];
    tick: number;
    tension: number;
    shockwaves: {id: number}[];
    droneConfig: any;
    droneHeat: number;
    isOverheated: boolean;
    isHoveringPyramid: boolean;
    setIsHoveringPyramid: (val: boolean) => void;
    handleManualClick: (e: React.MouseEvent) => void;
    handleEnemyClick: (e: React.MouseEvent, enemy: Enemy) => void;
    debtPerSecond: number;
    getTilt: () => string;
    explosions: {id: number, x: number, y: number, radius: number, color: string}[];
    setHoveredEnemyId: (id: number | null) => void;
}

export const GameArena: React.FC<GameArenaProps> = ({
    buildings, enemies, tick, tension, shockwaves, droneConfig, droneHeat, 
    isOverheated, isHoveringPyramid, setIsHoveringPyramid, handleManualClick, 
    handleEnemyClick, debtPerSecond, getTilt, explosions, setHoveredEnemyId,
}) => {
    // Fixed base radius for projectiles visualization
    const orbitRadius = 140;

    return (
        // MAIN CONTAINER
        <div className="relative w-full h-[360px] md:h-[400px] flex items-center justify-center mt-4 perspective-[1000px] group select-none z-0">
            
            {/* EXPLOSION LAYER */}
            {explosions.map(exp => (
                <Explosion key={exp.id} x={exp.x} y={exp.y} radius={exp.radius} color={exp.color} />
            ))}

            {/* ENEMY LAYER */}
            {enemies.map(enemy => (
                <EnemyUnit 
                    key={enemy.uniqueId}
                    enemy={enemy}
                    onClick={handleEnemyClick}
                    onMouseEnter={setHoveredEnemyId}
                    onMouseLeave={() => setHoveredEnemyId(null)}
                />
            ))}

             <ProjectileSystem buildings={buildings} trigger={tick} tension={tension} baseRadius={orbitRadius} />
             {shockwaves.map(sw => <Shockwave key={sw.id} id={sw.id} />)}

            {/* DRONE OVERLAY */}
            {droneConfig.unlocked && (
                <div className="absolute inset-0 pointer-events-none z-40 flex items-center justify-center">
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-black border border-gray-800 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-100 ${isOverheated ? 'bg-red-500 animate-pulse' : 'bg-cyan-500 shadow-[0_0_10px_#06b6d4]'}`} style={{ width: `${droneHeat}%` }}></div>
                    </div>
                    {isOverheated && <div className="absolute top-4 text-[10px] font-bold text-red-500 animate-bounce tracking-widest">DRONE OVERHEAT</div>}
                    {!isOverheated && isHoveringPyramid && <div className="absolute top-4 text-[10px] font-bold text-cyan-400 animate-pulse tracking-widest">COLLECTING...</div>}
                    
                    {isHoveringPyramid && !isOverheated && (
                        <div className="w-80 h-80 rounded-full border border-cyan-500/30 animate-spin-slow" style={{ animationDuration: '4s' }}>
                            <div className="absolute inset-0 border-t-2 border-cyan-500/50 rounded-full"></div>
                        </div>
                    )}
                </div>
            )}

            <button 
                onMouseEnter={() => setIsHoveringPyramid(true)}
                onMouseLeave={() => setIsHoveringPyramid(false)}
                onClick={handleManualClick} 
                className={`pyramid-btn group relative w-56 h-56 md:w-80 md:h-80 flex items-center justify-center outline-none focus:outline-none z-30 transition-all duration-300 ${isHoveringPyramid && !isOverheated ? 'scale-105' : ''}`}
                style={{ transform: getTilt() }}
            >
                <div className={`absolute inset-0 bg-[#d4af37] rounded-full blur-[80px] transition-opacity duration-100 ${debtPerSecond > 0 ? 'opacity-40' : 'opacity-10'}`}></div>
                <div className={`absolute inset-0 bg-cyan-500/20 rounded-full blur-[40px] transition-opacity duration-300 ${isHoveringPyramid && !isOverheated ? 'opacity-100' : 'opacity-0'}`}></div>
                <EyePyramid className={`w-40 h-40 md:w-64 md:h-64 text-[#1a1a1a] stroke-[#d4af37] stroke-2 drop-shadow-2xl transition-transform duration-75 group-hover:scale-105 group-active:scale-95 ${isHoveringPyramid && !isOverheated ? 'stroke-cyan-400' : ''}`} />
            </button>
            
            {/* INSTRUCTION MESSAGE */}
            <div className="absolute bottom-6 md:bottom-2 pointer-events-none z-20 animate-pulse opacity-80">
                <div className="text-[#d4af37] text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] bg-black/60 px-3 py-1 rounded border border-[#d4af37]/30 backdrop-blur-sm shadow-[0_0_10px_#d4af37]">
                    Click to Indebt Souls
                </div>
            </div>
        </div>
    );
};
