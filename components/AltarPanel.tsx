
import React from 'react';
import { Building, Ritual } from '../types';
import { RITUALS } from '../constants';
import { FireIcon, Skull } from './Icons';

// Helper interne
const formatNumber = (num: number): string => {
  if (num === 0) return '0';
  if (num >= 1e63) return (num / 1e63).toFixed(2) + ' Vigintillion';
  if (num >= 1e60) return (num / 1e60).toFixed(2) + ' Novemdecillion';
  if (num >= 1e57) return (num / 1e57).toFixed(2) + ' Octodecillion';
  if (num >= 1e54) return (num / 1e54).toFixed(2) + ' Septendecillion';
  if (num >= 1e51) return (num / 1e51).toFixed(2) + ' Sexdecillion';
  if (num >= 1e48) return (num / 1e48).toFixed(2) + ' Quindecillion';
  if (num >= 1e45) return (num / 1e45).toFixed(2) + ' Quattuordecillion';
  if (num >= 1e42) return (num / 1e42).toFixed(2) + ' Tredecillion';
  if (num >= 1e39) return (num / 1e39).toFixed(2) + ' Duodecillion';
  if (num >= 1e36) return (num / 1e36).toFixed(2) + ' Undecillion';
  if (num >= 1e33) return (num / 1e33).toFixed(2) + ' Decillion';
  if (num >= 1e30) return (num / 1e30).toFixed(2) + ' Nonillion';
  if (num >= 1e27) return (num / 1e27).toFixed(2) + ' Octillion';
  if (num >= 1e24) return (num / 1e24).toFixed(2) + ' Septillion';
  if (num >= 1e21) return (num / 1e21).toFixed(2) + ' Sextillion';
  if (num >= 1e18) return (num / 1e18).toFixed(2) + ' Quintillion';
  if (num >= 1e15) return (num / 1e15).toFixed(2) + ' Quadrillion';
  if (num >= 1e12) return (num / 1e12).toFixed(2) + ' Trillion';
  if (num >= 1e9) return (num / 1e9).toFixed(2) + ' Billion';
  if (num >= 1e6) return (num / 1e6).toFixed(2) + ' Million';
  return Math.floor(num).toLocaleString();
};

interface AltarPanelProps {
    influence: number;
    buildings: Building[];
    activeRituals: Record<string, number>;
    performSacrifice: (buildingId: string) => void;
    buyRitual: (ritualId: string) => void;
    sacrificeBonusMult: number;
}

export const AltarPanel: React.FC<AltarPanelProps> = ({ 
    influence, buildings, activeRituals, performSacrifice, buyRitual, sacrificeBonusMult 
}) => {
    
    // Sort buildings by Tier descending
    const sortedBuildings = [...buildings].sort((a, b) => b.tier - a.tier).filter(b => b.count > 0);

    return (
        <div className="bg-[#050005]">
            {/* Header / Influence Display */}
            <div className="p-6 bg-gradient-to-b from-purple-950 to-[#050005] border-b border-purple-900 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500 via-transparent to-transparent"></div>
                <div className="relative z-10">
                    <h3 className="text-purple-400 font-bold uppercase tracking-[0.3em] text-xs mb-2">Dark Influence</h3>
                    <div className="text-4xl md:text-5xl font-black text-white drop-shadow-[0_0_15px_rgba(168,85,247,0.5)] flex items-center justify-center gap-2">
                        <FireIcon className="w-8 h-8 text-purple-500 animate-pulse" />
                        {formatNumber(influence)}
                    </div>
                    <p className="text-[10px] text-purple-300/60 mt-2 font-mono">Sacrifice assets to gain power.</p>
                </div>
            </div>

            <div className="p-4">
                {/* RITUALS SHOP */}
                <div className="mb-8">
                    <h4 className="text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-4 border-b border-[#d4af37]/30 pb-2">Dark Pacts</h4>
                    <div className="grid grid-cols-1 gap-3">
                        {RITUALS.map(ritual => {
                            const currentLevel = activeRituals[ritual.id] || 0;
                            const isMaxed = currentLevel >= ritual.maxLevel;
                            // Linear cost scaling for rituals for now: Base * (Level + 1)
                            const nextCost = Math.floor(ritual.cost * Math.pow(1.5, currentLevel));
                            const canAfford = influence >= nextCost && !isMaxed;

                            return (
                                <button 
                                    key={ritual.id} 
                                    onClick={() => buyRitual(ritual.id)}
                                    disabled={!canAfford && !isMaxed}
                                    className={`relative border p-3 flex items-center gap-4 transition-all group overflow-hidden ${isMaxed ? 'border-yellow-600 bg-yellow-900/10' : canAfford ? 'border-purple-500 bg-purple-900/20 hover:bg-purple-900/40' : 'border-gray-800 bg-gray-900 opacity-60 cursor-not-allowed'}`}
                                >
                                    <div className="text-2xl z-10">{ritual.icon}</div>
                                    <div className="flex-1 text-left z-10">
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-sm text-purple-200 uppercase">{ritual.name}</span>
                                            <span className="text-[10px] font-mono text-gray-400">Lvl {currentLevel}/{ritual.maxLevel}</span>
                                        </div>
                                        <p className="text-[10px] text-gray-400 italic">{ritual.description}</p>
                                        <div className="flex justify-between items-center mt-1">
                                            <span className="text-[10px] text-[#00ff41]">Current: +{(currentLevel * ritual.value * 100).toFixed(0)}%</span>
                                            {!isMaxed ? (
                                                <span className={`text-xs font-bold ${canAfford ? 'text-purple-400' : 'text-red-500'}`}>{formatNumber(nextCost)} Inf</span>
                                            ) : (
                                                <span className="text-xs font-bold text-yellow-500">MAXED</span>
                                            )}
                                        </div>
                                    </div>
                                    {canAfford && <div className="absolute inset-0 bg-purple-500/5 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* SACRIFICE LIST */}
                <div>
                    <h4 className="text-red-500 text-xs font-bold uppercase tracking-widest mb-4 border-b border-red-900/30 pb-2">Sacrificial Lambs</h4>
                    {sortedBuildings.length === 0 ? (
                        <div className="text-center text-gray-600 text-xs italic py-4">No assets available to sacrifice. Buy more.</div>
                    ) : (
                        <div className="space-y-2">
                            {sortedBuildings.map(b => {
                                // Influence Gain Formula: Count * Tier * 0.1 * Bonus
                                const gain = Math.floor(b.count * b.tier * 0.5 * sacrificeBonusMult);
                                if (gain < 1) return null;

                                return (
                                    <button 
                                        key={b.id}
                                        onClick={() => performSacrifice(b.id)}
                                        className="w-full flex items-center justify-between p-3 border border-red-900/50 bg-red-950/10 hover:bg-red-900/30 hover:border-red-500 transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-xl grayscale group-hover:grayscale-0 transition-all">{b.icon}</span>
                                            <div className="text-left">
                                                <div className="text-xs font-bold text-red-400 uppercase group-hover:text-red-200">Sacrifice {b.count} {b.name}</div>
                                                <div className="text-[9px] text-red-800 uppercase tracking-widest">Lose all production</div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="text-purple-400 font-bold font-mono text-sm group-hover:scale-110 transition-transform">+{formatNumber(gain)} INF</span>
                                            <Skull className="w-3 h-3 text-red-900 group-hover:text-red-500" />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
