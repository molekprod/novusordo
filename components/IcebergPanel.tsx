
import React from 'react';
import { Building, Upgrade } from '../types';
import { TIER_INFOS, ICEBERG_UPGRADES } from '../constants';
import { LockClosed } from './Icons';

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

interface IcebergPanelProps {
    buildings: Building[];
    purchasedUpgrades: string[];
    activeTier: number;
    setActiveTier: (id: number) => void;
    totalDebt: number;
    buyUpgrade: (u: Upgrade) => void;
}

export const IcebergPanel: React.FC<IcebergPanelProps> = ({
    buildings, purchasedUpgrades, activeTier, setActiveTier, totalDebt, buyUpgrade
}) => {
    return (
        <div className="p-0 flex flex-col min-h-full bg-black/40">
            {TIER_INFOS.map((tier) => {
                const isUnlocked = tier.id === 1 || buildings.some(b => b.tier === tier.id - 1 && b.count > 0);
                const isActive = activeTier === tier.id;
                const tierUpgrades = ICEBERG_UPGRADES.filter(u => u.tier === tier.id);

                if (!isUnlocked) {
                        return (
                        <div key={tier.id} className="border-b border-gray-900 bg-[#050505]/80 opacity-50 p-6 flex items-center justify-between cursor-not-allowed select-none transition-all hover:bg-red-950/5">
                            <div className="flex items-center gap-4">
                                <div className="p-2 border border-gray-800 bg-black rounded">
                                    <LockClosed className="w-5 h-5 text-gray-700" />
                                </div>
                                <div>
                                    <h3 className="text-gray-600 font-bold uppercase tracking-[0.2em] text-xs">Research Level {tier.id}: [CLASSIFIED]</h3>
                                    <p className="text-[9px] text-red-900 font-mono tracking-widest mt-1 uppercase">Insufficient Clearance // Higher Tier Required</p>
                                </div>
                            </div>
                            <div className="text-gray-800 font-mono text-[10px] uppercase tracking-tighter">Encrypted</div>
                        </div>
                        );
                }

                return (
                    <div key={tier.id} className="border-b border-[#1a3320]">
                        <button 
                            onClick={() => setActiveTier(isActive ? 0 : tier.id)}
                            className={`w-full p-4 flex items-center justify-between transition-all duration-500 ${isActive ? 'bg-[#0a1f0a] border-l-4 border-[#d4af37] shadow-[inset_0_0_20px_rgba(212,175,55,0.05)]' : 'bg-[#050505] hover:bg-[#111] border-l-4 border-transparent'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-2.5 h-2.5 rounded-sm transition-all duration-700 ${isActive ? 'bg-[#d4af37] rotate-45 shadow-[0_0_10px_#d4af37]' : 'bg-gray-700 rotate-0'}`}></div>
                                <div className="text-left">
                                    <h3 className={`font-bold uppercase tracking-[0.2em] text-xs transition-colors ${isActive ? 'text-[#d4af37]' : 'text-gray-400'}`}>
                                        Level {tier.id}: {tier.name}
                                    </h3>
                                    {!isActive && <p className="text-[9px] text-gray-600 font-mono mt-0.5 uppercase tracking-widest">{tierUpgrades.length} Programs Found</p>}
                                </div>
                            </div>
                            <span className="text-[10px] font-mono text-gray-500 group-hover:text-white transition-colors">{isActive ? '[ COLLAPSE ]' : '[ DECRYPT ]'}</span>
                        </button>
                        
                        {isActive && (
                            <div className="p-4 space-y-4 bg-black/60 border-t border-[#1a3320] animate-fade-in">
                                {tierUpgrades.length === 0 ? (
                                    <div className="py-8 text-center">
                                        <p className="text-gray-600 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse">No Research Programs Available at this Depth...</p>
                                    </div>
                                ) : (
                                    tierUpgrades.map((upgrade) => {
                                        const isPurchased = purchasedUpgrades.includes(upgrade.id);
                                        const canAfford = totalDebt >= upgrade.cost && !isPurchased;
                                        const isVisible = isPurchased || (upgrade.dependency && purchasedUpgrades.includes(upgrade.dependency)) || totalDebt >= upgrade.cost * 0.3;
                                        
                                        const targetBuilding = buildings.find(b => b.id === upgrade.targetId);
                                        let effectText = `Multiplier x${upgrade.multiplier}`;
                                        if (upgrade.type === 'global') effectText = `Global Production x${upgrade.multiplier}`;
                                        if (upgrade.type === 'click') effectText = `Click Power x${upgrade.multiplier}`;
                                        if (upgrade.type === 'auto_click') effectText = `Drone Speed x${upgrade.multiplier}`;
                                        if (upgrade.type === 'building' && targetBuilding) effectText = `${targetBuilding.name} Production x${upgrade.multiplier}`;
                                            
                                        const isSynergy = upgrade.id.startsWith('syn-');
                                        const isDrone = upgrade.type === 'auto_click';
                                        
                                        let cardStyle = 'border-l-4 border-purple-900 bg-purple-950/10 text-purple-400';
                                        if (isSynergy) cardStyle = 'border-l-4 border-cyan-500 bg-cyan-950/10 text-cyan-400';
                                        if (isDrone) cardStyle = 'border-l-4 border-blue-500 bg-blue-950/10 text-blue-400';

                                        if (!isVisible) return (
                                            <div key={upgrade.id} className="p-3 border-l-4 border-gray-900 bg-black/40 opacity-30 text-[9px] font-mono tracking-widest uppercase text-gray-700">
                                                [ REDACTED PROGRAM ] - COST: ???
                                            </div>
                                        );

                                        return (
                                            <button 
                                                key={upgrade.id} 
                                                onClick={() => buyUpgrade(upgrade)} 
                                                disabled={!canAfford || isPurchased} 
                                                className={`w-full text-left p-4 transition-all duration-300 ${cardStyle} ${isPurchased ? 'opacity-40 grayscale pointer-events-none' : (canAfford ? 'hover:bg-white/5 hover:translate-x-1 cursor-pointer' : 'opacity-80 cursor-not-allowed')}`}
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className={`font-black uppercase text-xs tracking-wider ${isPurchased ? 'line-through text-gray-500' : ''}`}>
                                                            {isSynergy ? `[SYN] ${upgrade.name}` : upgrade.name}
                                                        </h4>
                                                        <p className="text-[10px] italic opacity-70 mt-1 leading-relaxed">{upgrade.description}</p>
                                                    </div>
                                                    {!isPurchased && (
                                                        <span className={`font-mono text-xs font-bold ${canAfford ? 'text-[#d4af37] animate-pulse' : 'text-red-900'}`}>
                                                            {formatNumber(upgrade.cost)}
                                                        </span>
                                                    )}
                                                </div>
                                                {!isPurchased && (
                                                    <div className={`text-[9px] font-black mt-3 uppercase tracking-widest border-t border-white/5 pt-2 flex justify-between ${isSynergy ? 'text-cyan-300' : 'text-[#00ff41]'}`}>
                                                        <span>{isSynergy ? "Logic Chain" : `Output Mod: ${effectText}`}</span>
                                                        {canAfford && <span className="animate-pulse">Click to Execute</span>}
                                                    </div>
                                                )}
                                                {isPurchased && (
                                                    <div className="text-[9px] font-mono text-gray-500 mt-2 flex items-center gap-1">
                                                        <div className="w-1.5 h-1.5 bg-[#00ff41] rounded-full"></div> PROGRAM INSTALLED
                                                    </div>
                                                )}
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    );
};
