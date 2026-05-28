
import React from 'react';
import { Building } from '../types';
import { TIER_INFOS, ASSET_SYNERGIES, COST_MULTIPLIER } from '../constants';
import { LockClosed, Skull } from './Icons';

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

interface AssetsPanelProps {
    buildings: Building[];
    activeTier: number;
    setActiveTier: (id: number) => void;
    paradigm: string;
    totalDebt: number;
    buildingMultipliers: Record<string, number>;
    globalMultiplier: number;
    isSellMode: boolean;
    buyBuilding: (id: string) => void;
    onSacrifice: (id: string) => void;
    sacrificeBonusMult: number;
}

export const AssetsPanel: React.FC<AssetsPanelProps> = ({
    buildings, activeTier, setActiveTier, paradigm, totalDebt, 
    buildingMultipliers, globalMultiplier, isSellMode, buyBuilding, onSacrifice, sacrificeBonusMult
}) => {
    return (
        <div className="bg-[#030303]">
            {TIER_INFOS.map((tier) => {
                const isUnlocked = tier.id === 1 || buildings.some(b => b.tier === tier.id - 1 && b.count > 0);
                const isActive = activeTier === tier.id;

                if (!isUnlocked) {
                        return (
                        <div key={tier.id} className="border-b border-gray-900 bg-[#050505] opacity-60 p-4 flex items-center justify-between cursor-not-allowed select-none">
                            <div className="flex items-center gap-3">
                                <LockClosed className="w-5 h-5 text-gray-700" />
                                <div>
                                    <h3 className="text-gray-600 font-bold uppercase tracking-widest text-xs">Clearance Level {tier.id}: {tier.name}</h3>
                                    <p className="text-[10px] text-red-900 font-mono tracking-wider mt-1">CLASSIFIED // EYES ONLY</p>
                                </div>
                            </div>
                            <div className="text-gray-800 text-xs font-mono">LOCKED</div>
                        </div>
                        );
                }

                return (
                    <div key={tier.id} className="border-b border-[#1a3320]">
                        <button 
                            onClick={() => setActiveTier(isActive ? 0 : tier.id)}
                            className={`w-full p-3 flex items-center justify-between transition-colors ${isActive ? 'bg-[#0a1f0a] border-l-4 border-[#00ff41]' : 'bg-[#050505] hover:bg-[#111] border-l-4 border-transparent'}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-[#00ff41] animate-pulse' : 'bg-gray-600'}`}></div>
                                <div className="text-left">
                                    <h3 className={`font-bold uppercase tracking-widest text-xs ${isActive ? 'text-[#00ff41]' : 'text-gray-400'}`}>Clearance {tier.id}: {tier.name}</h3>
                                    <p className="text-[10px] text-gray-600 font-mono mt-0.5">{tier.desc}</p>
                                </div>
                            </div>
                            <span className="text-xs text-gray-500">{isActive ? '[-]' : '[+]'}</span>
                        </button>

                        {isActive && (
                            <div className="p-4 space-y-3 bg-black/50 border-t border-[#1a3320]">
                                {buildings.filter(b => b.tier === tier.id).map((building) => {
                                    let displayCost = building.currentCost;
                                    if (paradigm === 'austerity') displayCost *= 0.8;
                                    if (paradigm === 'inflation') displayCost *= 1.2;

                                    const canAfford = totalDebt >= displayCost;
                                    const specificMult = buildingMultipliers[building.id] || 1;
                                    const currentDPS = building.baseDPS * specificMult * globalMultiplier;
                                    
                                    // Calcul gain influence en cas de sacrifice
                                    const influenceGain = Math.floor(building.count * building.tier * 0.5 * sacrificeBonusMult);

                                    if (isSellMode) {
                                        // Rendu en mode Sacrifice
                                        const canSacrifice = building.count > 0;
                                        return (
                                            <button 
                                                key={building.id} 
                                                onClick={() => onSacrifice(building.id)} 
                                                disabled={!canSacrifice} 
                                                className={`w-full group relative flex items-center gap-4 p-4 border transition-all duration-300 text-left ${canSacrifice ? 'bg-red-950/20 border-red-900 hover:bg-red-900/40 hover:border-red-500 hover:-translate-y-1 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'bg-black border-gray-900 opacity-40 grayscale cursor-not-allowed'}`}
                                            >
                                                <div className="text-3xl grayscale group-hover:grayscale-0 transition-all">{building.icon}</div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-center mb-1">
                                                        <h3 className="font-bold text-sm uppercase text-red-500 group-hover:text-red-300">Sacrifice {building.name}</h3>
                                                        <Skull className="w-4 h-4 text-red-700 animate-pulse" />
                                                    </div>
                                                    <div className="flex justify-between items-end">
                                                        <p className="text-[10px] text-red-800 uppercase font-bold tracking-tighter">Destroy all {building.count} units</p>
                                                        <div className="text-right">
                                                            <div className="text-[10px] text-gray-500 uppercase">Gain Influence:</div>
                                                            <div className="text-purple-400 font-black text-lg">+{formatNumber(influenceGain)}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    }

                                    // Rendu normal (Achat)
                                    const synergyOut = ASSET_SYNERGIES.find(s => s.source === building.id);
                                    return (
                                        <button key={building.id} onClick={() => buyBuilding(building.id)} disabled={!canAfford} className={`w-full group relative flex items-center gap-4 p-4 border transition-all duration-300 text-left ${canAfford ? 'bg-[#050505] border-[#1a3320] hover:border-[#00ff41] hover:bg-[#0a1f0a] hover:translate-x-1' : 'bg-[#000] border-[#111] opacity-60 grayscale cursor-not-allowed'}`}>
                                        <div className={`w-12 h-12 flex items-center justify-center text-2xl border ${canAfford ? 'border-[#d4af37]/30 bg-[#111]' : 'border-[#333] bg-[#000]'}`}>{building.icon}</div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-baseline mb-1"><h3 className={`font-bold text-sm uppercase tracking-wider serif-font ${canAfford ? 'text-[#e2e8f0] group-hover:text-[#d4af37]' : 'text-[#555]'}`}>{building.name}</h3><div className={`text-xl font-mono transition-colors ${canAfford ? 'text-[#333] group-hover:text-[#00ff41]' : 'text-gray-800'}`}>{String(building.count).padStart(3, '0')}</div></div>
                                            <div className="text-xs text-gray-500 italic mb-2 text-left">{building.description}</div>
                                            {synergyOut && (
                                                <div className="text-[10px] text-cyan-400 mb-2 font-bold tracking-wide">
                                                    SYNERGY: {synergyOut.desc}
                                                </div>
                                            )}
                                            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest">
                                                <div className={`flex items-center gap-2 ${canAfford ? 'text-[#d4af37]' : 'text-red-900'}`}>
                                                    <span>Cost:</span><span className="font-bold">{formatNumber(displayCost)}</span>
                                                </div>
                                                <div className="flex flex-col items-end">
                                                    <div className="text-[#00ff41] text-xs">+{formatNumber(currentDPS)}/s per unit</div>
                                                    {building.count > 0 && (
                                                        <div className="text-gray-400 text-[10px]">Total: {formatNumber(currentDPS * building.count)}/s</div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    );
};
