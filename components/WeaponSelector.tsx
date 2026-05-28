
import React from 'react';
import { WEAPONS } from '../constants';

interface WeaponSelectorProps {
    selectedWeaponId: string;
    onSelect: (id: string) => void;
    debtPerSecond: number;
}

export const WeaponSelector: React.FC<WeaponSelectorProps> = ({ selectedWeaponId, onSelect, debtPerSecond }) => {
    return (
        <div className="w-full px-4 mb-4 z-30">
            <div className="text-[10px] text-[#555] uppercase mb-1 text-center tracking-[0.2em]">Crowd Control Protocol</div>
            <div className="flex bg-[#111] rounded border border-[#333] p-1 gap-1 overflow-x-auto custom-scrollbar pb-2">
                {WEAPONS.map(weapon => {
                    const isSelected = selectedWeaponId === weapon.id;
                    const cost = Math.floor(debtPerSecond * weapon.costMult);
                    return (
                        <button 
                            key={weapon.id} 
                            onClick={() => onSelect(weapon.id)}
                            className={`flex-1 min-w-[80px] flex flex-col items-center justify-center py-2 px-1 transition-all rounded ${isSelected ? 'bg-gray-800 border border-gray-600' : 'hover:bg-gray-900 border border-transparent'}`}
                            title={weapon.description}
                        >
                            <div className="text-xl mb-1">{weapon.icon}</div>
                            <div className={`text-[9px] font-bold uppercase ${isSelected ? 'text-white' : 'text-gray-500'}`}>{weapon.name}</div>
                            <div className="text-[8px] text-[#00ff41]">Cost: {weapon.costMult > 0 ? `${weapon.costMult}s DPS` : 'Free'}</div>
                            <div className="text-[8px] text-red-400">DMG: {weapon.damage}</div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
