
import React from 'react';
import { Weapon } from '../types';
import { WEAPONS } from '../constants';
import { TargetIcon } from './Icons';

// Helper interne
const formatNumber = (num: number): string => {
  if (num >= 1e24) return (num / 1e24).toFixed(2) + 'S';
  if (num >= 1e21) return (num / 1e21).toFixed(2) + 's';
  if (num >= 1e18) return (num / 1e18).toFixed(2) + 'E';
  if (num >= 1e15) return (num / 1e15).toFixed(2) + 'Q';
  if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
  if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1) + 'k';
  return Math.floor(num).toLocaleString();
};

interface BlackMarketPanelProps {
    weaponLevels: Record<string, number>;
    totalDebt: number;
    buyWeaponUpgrade: (id: string) => void;
}

export const BlackMarketPanel: React.FC<BlackMarketPanelProps> = ({ weaponLevels, totalDebt, buyWeaponUpgrade }) => {
    return (
        <div className="p-0 bg-[#0a0505]">
            <div className="p-4 border-b border-red-900/50 bg-red-950/10">
                <div className="flex items-center gap-3">
                    <TargetIcon className="w-6 h-6 text-red-500" />
                    <div>
                        <h3 className="text-red-500 font-bold uppercase tracking-widest text-sm">Black Market Armory</h3>
                        <p className="text-[10px] text-red-900 font-mono tracking-wider mt-1">UNAUTHORIZED ACCESS DETECTED</p>
                    </div>
                </div>
            </div>

            <div className="p-4 space-y-4">
                {WEAPONS.map(weapon => {
                    const currentLevel = weaponLevels[weapon.id] || 1;
                    const nextLevel = currentLevel + 1;
                    
                    // Logic MUST match App.tsx
                    const cost = Math.floor(weapon.baseUpgradeCost * Math.pow(2.5, currentLevel - 1));
                    const currentDmg = Math.floor(weapon.damage * Math.pow(1.5, currentLevel - 1));
                    const nextDmg = Math.floor(weapon.damage * Math.pow(1.5, nextLevel - 1));
                    
                    const canAfford = totalDebt >= cost;

                    return (
                        <div key={weapon.id} className="border border-red-900/30 bg-[#110505] p-3 relative group">
                            <div className="absolute top-0 right-0 bg-red-950 text-red-500 text-[10px] px-2 py-0.5 font-mono border-l border-b border-red-900">
                                LVL {currentLevel}
                            </div>
                            
                            <div className="flex items-start gap-4 mb-3">
                                <div className="text-3xl bg-black border border-red-900/50 rounded p-2">{weapon.icon}</div>
                                <div>
                                    <h4 className="text-red-400 font-bold uppercase text-sm">{weapon.name}</h4>
                                    <p className="text-xs text-gray-500 italic mb-1">{weapon.description}</p>
                                    <div className="flex gap-4 text-[10px] font-mono text-gray-400">
                                        <div>DMG: <span className="text-red-400">{formatNumber(currentDmg)}</span> <span className="text-gray-600">→ {formatNumber(nextDmg)}</span></div>
                                        {weapon.radius > 0 && <div>RADIUS: {Math.floor(weapon.radius * Math.pow(1.1, currentLevel - 1))}px</div>}
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={() => buyWeaponUpgrade(weapon.id)}
                                disabled={!canAfford}
                                className={`w-full py-2 px-4 text-xs font-bold uppercase tracking-widest border transition-all flex justify-between items-center ${canAfford ? 'bg-red-900/20 border-red-600 text-red-500 hover:bg-red-600 hover:text-black' : 'bg-black border-gray-800 text-gray-600 cursor-not-allowed'}`}
                            >
                                <span>Upgrade Weapon</span>
                                <span>-{formatNumber(cost)} Debt</span>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
