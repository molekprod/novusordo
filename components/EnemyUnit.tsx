
import React from 'react';
import { Enemy } from '../types';
import { ENEMY_TIERS } from '../constants';

interface EnemyUnitProps {
    enemy: Enemy;
    onClick: (e: React.MouseEvent, enemy: Enemy) => void;
    onMouseEnter: (id: number) => void;
    onMouseLeave: () => void;
}

export const EnemyUnit: React.FC<EnemyUnitProps> = ({ enemy, onClick, onMouseEnter, onMouseLeave }) => {
    const tier = ENEMY_TIERS.find(t => t.id === enemy.tierId) || ENEMY_TIERS[0];
    
    return (
        <div 
            onClick={(e) => onClick(e, enemy)}
            onMouseEnter={() => onMouseEnter(enemy.uniqueId)}
            onMouseLeave={onMouseLeave}
            className={`absolute w-12 h-12 z-50 flex items-center justify-center cursor-crosshair transition-transform ${enemy.isAttacking ? 'animate-bounce' : ''}`}
            style={{ 
                left: '50%', 
                top: '50%', 
                // Transform handles the offset from center (0,0)
                transform: `translate(${enemy.x}px, ${enemy.y}px) translate(-50%, -50%) scale(${enemy.isAttacking ? 1.2 : 1})` 
            }}
        >
            {/* Level Badge (NEW) */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[8px] bg-black/80 text-white px-1 rounded border border-gray-700 whitespace-nowrap">
                LVL {enemy.level}
            </div>

            {/* Health Bar */}
            <div className="absolute -top-4 left-0 w-full h-1 bg-gray-700 rounded-full overflow-hidden border border-black pointer-events-none">
                <div className="h-full bg-red-500" style={{ width: `${(enemy.currentHp / enemy.maxHp) * 100}%` }}></div>
            </div>
            
            {/* Icon */}
            <div className="text-3xl drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] select-none hover:scale-125 transition-transform" style={{ color: tier.color }}>
                {tier.icon}
            </div>
            
            {/* Attacking Warning */}
            {enemy.isAttacking && (
                <div className="absolute -bottom-6 w-32 text-center bg-black/80 text-red-500 text-[9px] font-bold px-1 uppercase border border-red-500 rounded pointer-events-none whitespace-nowrap">
                    LEAKING TRUTH
                </div>
            )}
        </div>
    );
};
