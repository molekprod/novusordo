
import React, { memo, useState, useEffect } from 'react';
import { ArrowTrendingUp, Skull, InfinityIcon, FireIcon, LightningIcon } from './Icons';
import { BrainwashingStation } from './AdSystem';
import { WeaponSelector } from './WeaponSelector';
import { GameArena } from './GameArena';
import { ACTIVE_SKILLS, RANKS } from '../constants';
import { AD_CONFIG } from '../adConfig';
import { Building, Enemy } from '../types';

// Formatting helper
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

interface DashboardProps {
    totalDebt: number;
    lifetimeDebt: number;
    debtPerSecond: number;
    globalMultiplier: number;
    truthLeakPenalty: number;
    adBonusEndTime: number;
    handleAdWatch: () => void;
    sponsoringEndTime: number;
    sponsoringCooldownEndTime: number;
    handleSelloutActivation: () => void;
    currentRank: any;
    nextRank: any;
    rankProgress: number;
    tempClickBuff: number;
    tempPassiveBuff: number;
    tempGlobalBuff: number;
    activeSkills: Record<string, number>;
    skillCooldowns: Record<string, number>;
    activateSkill: (id: string) => void;
    
    // Game Arena Props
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
    getTilt: () => string;
    explosions: {id: number, x: number, y: number, radius: number, color: string}[];
    setHoveredEnemyId: (id: number | null) => void;

    // Weapon/Controls
    selectedWeaponId: string;
    setSelectedWeaponId: (id: string) => void;
    paradigm: string;
    setParadigm: (p: any) => void;
    isSellMode: boolean;
    setIsSellMode: (val: boolean) => void;
    handlePrestige: () => void;
    clickPowerValue: number;
}

export const Dashboard: React.FC<DashboardProps> = memo(({
    totalDebt, lifetimeDebt, debtPerSecond, globalMultiplier, truthLeakPenalty,
    adBonusEndTime, handleAdWatch, 
    sponsoringEndTime, sponsoringCooldownEndTime, handleSelloutActivation,
    currentRank, nextRank, rankProgress, tempClickBuff, tempPassiveBuff, tempGlobalBuff,
    activeSkills, skillCooldowns, activateSkill,
    buildings, enemies, tick, tension, shockwaves, droneConfig, droneHeat, isOverheated,
    isHoveringPyramid, setIsHoveringPyramid, handleManualClick, handleEnemyClick, getTilt,
    explosions, setHoveredEnemyId,
    selectedWeaponId, setSelectedWeaponId, paradigm, setParadigm, 
    isSellMode, setIsSellMode, handlePrestige, clickPowerValue
}) => {
    const [timeLeft, setTimeLeft] = useState(0);
    const [progress, setProgress] = useState(0);
    const now = Date.now();

    const isBonusActive = now < sponsoringEndTime;
    const isCooldownActive = now >= sponsoringEndTime && now < sponsoringCooldownEndTime;
    const canActivate = now >= sponsoringCooldownEndTime;

    useEffect(() => {
        const interval = setInterval(() => {
            const current = Date.now();
            if (current < sponsoringEndTime) {
                const total = AD_CONFIG.BANNER.DURATION;
                const rem = sponsoringEndTime - current;
                setTimeLeft(rem);
                setProgress((rem / total) * 100);
            } else if (current < sponsoringCooldownEndTime) {
                const total = AD_CONFIG.BANNER.COOLDOWN;
                const rem = sponsoringCooldownEndTime - current;
                setTimeLeft(rem);
                setProgress((1 - (rem / total)) * 100);
            } else {
                setTimeLeft(0);
                setProgress(100);
            }
        }, 100);
        return () => clearInterval(interval);
    }, [sponsoringEndTime, sponsoringCooldownEndTime]);

    const handleProtocolClick = () => {
        if (!canActivate) return;
        const link = AD_CONFIG.MONETAG.DIRECT_LINK_BANNER;
        if (link && link.startsWith('http')) {
            window.open(link, '_blank');
        }
        handleSelloutActivation();
    };

    const formatTimer = (ms: number) => {
        const totalSec = Math.ceil(ms / 1000);
        const m = Math.floor(totalSec / 60);
        const s = totalSec % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <section className="lg:col-span-5 flex flex-col gap-8 items-center justify-start pt-4 relative">
          <div className="w-full relative group z-20">
            <div className={`absolute -inset-1 bg-gradient-to-r transition duration-500 blur opacity-20 group-hover:opacity-40 ${truthLeakPenalty > 0 ? 'from-red-600 to-red-900 animate-pulse' : 'from-[#d4af37] to-[#00ff41]'}`}></div>
            <div className="relative bg-[#050505] border border-[#1a3320] p-6 text-center shadow-2xl">
              <h2 className="text-[#555] text-xs uppercase tracking-[0.3em] mb-4 serif-font">Total Global Indebtedness</h2>
              <div className="text-4xl md:text-6xl font-bold text-[#d4af37] font-mono tracking-tighter drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]">{formatNumber(totalDebt)}</div>
              <div className="text-[#00ff41] text-xs mt-2 uppercase tracking-widest opacity-80 animate-pulse">Souls Harvested</div>
            </div>
            {truthLeakPenalty > 0 && (
                <div className="absolute -bottom-6 left-0 w-full text-center">
                    <span className="bg-red-600 text-black font-black text-xs px-2 py-1 uppercase animate-pulse">
                        ⚠️ TRUTH LEAK: -{(truthLeakPenalty * 100).toFixed(0)}% PRODUCTION
                    </span>
                </div>
            )}
          </div>
          
          <BrainwashingStation onWatch={handleAdWatch} isActive={Date.now() < adBonusEndTime} />
          
          <div className={`w-full bg-[#050505] border border-dashed rounded p-3 group transition-all duration-500 ${isBonusActive ? 'border-[#00ff41] shadow-[0_0_15px_rgba(0,255,65,0.1)]' : isCooldownActive ? 'border-red-900' : 'border-gray-800 hover:border-[#00ff41]/50'}`}>
               <div className="flex justify-between items-center mb-1">
                    <div className="flex flex-col">
                        <span className={`text-[10px] uppercase font-bold tracking-widest ${isBonusActive ? 'text-[#00ff41]' : isCooldownActive ? 'text-red-900' : 'text-gray-500'}`}>
                            {isBonusActive ? 'SELLOUT ACTIVE (x1.2)' : isCooldownActive ? 'RECHARGING PROTOCOL' : 'SELLOUT PROTOCOL'}
                        </span>
                        <span className="text-[8px] text-gray-600 font-mono uppercase">watch ad=+20% Passive & Click Power</span>
                    </div>
                    <button 
                        onClick={handleProtocolClick}
                        disabled={!canActivate}
                        className={`text-[9px] px-3 py-1.5 border uppercase font-black transition-all ${canActivate ? 'bg-black border-[#00ff41] text-[#00ff41] hover:bg-[#00ff41] hover:text-black animate-pulse' : isBonusActive ? 'bg-[#00ff41] border-[#00ff41] text-black cursor-default' : 'bg-black border-gray-900 text-gray-800 cursor-not-allowed'}`}
                    >
                        {isBonusActive ? formatTimer(timeLeft) : isCooldownActive ? `WAIT ${formatTimer(timeLeft)}` : "ACTIVATE"}
                    </button>
               </div>
               
               {/* Barre de progression */}
               <div className="w-full h-1 bg-black rounded-full overflow-hidden mt-1">
                    <div 
                        className={`h-full transition-all duration-100 ${isBonusActive ? 'bg-[#00ff41]' : isCooldownActive ? 'bg-red-900' : 'bg-gray-800'}`} 
                        style={{ width: `${progress}%` }}
                    ></div>
               </div>
          </div>

          <div className="w-full px-4 z-20">
            <div className="flex justify-between text-[10px] uppercase text-[#555] mb-1 font-bold">
                <span className="text-[#d4af37]">{currentRank.title} (Lvl {currentRank.level})</span>
                <span>{nextRank ? 'Next Clearance' : 'Max Level'}</span>
            </div>
            <div className="h-3 bg-[#111] w-full rounded-full overflow-hidden border border-[#333] relative group">
                <div className="h-full bg-gradient-to-r from-[#1a3320] via-[#00ff41] to-[#d4af37] transition-all duration-300" style={{ width: `${rankProgress}%` }}></div>
                <div className="absolute inset-0 flex items-center justify-center text-[9px] text-black font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    {formatNumber(lifetimeDebt)} / {nextRank ? formatNumber(nextRank.threshold) : '∞'}
                </div>
            </div>
          </div>

          {/* BANNER SACRIFICE ACTIF */}
          {isSellMode && (
              <div className="w-full bg-red-900/20 border border-red-500 p-2 text-center animate-pulse z-30">
                  <span className="text-red-500 font-bold text-[10px] uppercase tracking-widest">⚠️ SACRIFICE MODE ACTIVE // OFFER ASSETS FOR INFLUENCE</span>
              </div>
          )}

          <div className="w-full px-4 z-20 flex items-center justify-center h-12">
            {adBonusEndTime > Date.now() ? (
                <div className="text-[#d4af37] font-black animate-pulse tracking-widest text-xs border-2 border-[#d4af37] bg-[#d4af37]/20 px-6 py-3 rounded shadow-[0_0_20px_rgba(212,175,55,0.4)] flex flex-col items-center">
                    <span className="uppercase">📺 Brainwashing Active</span>
                    <span className="text-[9px] text-white">Watch ad for X2 Global Production & Clicks</span>
                </div>
            ) : tempClickBuff > 1 ? (
                <div className="text-cyan-400 font-bold animate-pulse tracking-widest text-xs border border-cyan-500/30 bg-cyan-950/30 px-6 py-2 rounded shadow-[0_0_10px_rgba(34,211,238,0.2)]">⚡ HYPER CLICK ACTIVE (x{tempClickBuff})</div>
            ) : tempPassiveBuff > 1 ? (
                <div className="text-purple-400 font-bold animate-pulse tracking-widest text-xs border border-purple-500/30 bg-purple-950/30 px-6 py-2 rounded shadow-[0_0_10px_rgba(192,132,252,0.2)]">🌊 PASSIVE SURGE ACTIVE (x{tempPassiveBuff})</div>
            ) : tempGlobalBuff > 1 ? (
                <div className="text-yellow-400 font-bold animate-pulse tracking-widest text-xs border border-yellow-500/30 bg-yellow-950/30 px-6 py-2 rounded shadow-[0_0_10px_rgba(250,204,21,0.2)]">👁️ CONSPIRACY PEAK (x{tempGlobalBuff})</div>
            ) : (
                 <div className="text-[#333] text-[10px] tracking-[0.2em] uppercase animate-pulse">Signal Stable... Scanning</div>
            )}
        </div>

          <div className="w-full flex gap-2 justify-center z-20">
              {ACTIVE_SKILLS.map(skill => {
                  const now = Date.now();
                  const cooldownEnd = skillCooldowns[skill.id] || 0;
                  const isActive = activeSkills[skill.id] && activeSkills[skill.id] > now;
                  const isReady = now > cooldownEnd;
                  const cooldownRemaining = Math.max(0, Math.ceil((cooldownEnd - now) / 1000));
                  
                  return (
                      <button key={skill.id} onClick={() => activateSkill(skill.id)} disabled={!isReady} className={`relative flex items-center justify-center w-12 h-12 rounded border-2 transition-all ${isActive ? 'border-[#00ff41] bg-[#00ff41]/20 animate-pulse' : isReady ? 'border-[#d4af37] bg-black hover:bg-[#111]' : 'border-gray-800 bg-black opacity-50 cursor-not-allowed'}`} title={`${skill.name}: ${skill.description}`}>
                          <span className="text-lg">{skill.icon}</span>{!isReady && (<div className="absolute inset-0 flex items-center justify-center bg-black/80 text-[10px] font-bold">{cooldownRemaining}</div>)}
                      </button>
                  )
              })}
          </div>

          <div className="w-full bg-[#0a0a0a] border-y border-[#1a3320] flex flex-col z-20">
            <div className="py-2 px-4 flex justify-between items-center text-xs font-mono border-b border-[#1a3320]/30">
                <span className="text-[#555] uppercase tracking-widest flex items-center gap-2"><ArrowTrendingUp className="w-4 h-4" /> Passive Intake</span>
                <div className="flex flex-col items-end">
                    <span className={`${truthLeakPenalty > 0 ? 'text-red-500 animate-pulse' : 'text-[#00ff41]'} transition-colors`}>+{formatNumber(debtPerSecond)} / SEC</span>
                </div>
            </div>
            <div className="py-2 px-4 flex justify-between items-center text-xs font-mono">
                <span className="text-[#555] uppercase tracking-widest flex items-center gap-2"><LightningIcon className="w-4 h-4" /> Click Power</span>
                <div className="flex flex-col items-end">
                    <span className="text-cyan-400">+{formatNumber(clickPowerValue)} / CLICK</span>
                </div>
            </div>
          </div>

          <GameArena 
            buildings={buildings}
            enemies={enemies}
            tick={tick}
            tension={tension}
            shockwaves={shockwaves}
            droneConfig={droneConfig}
            droneHeat={droneHeat}
            isOverheated={isOverheated}
            isHoveringPyramid={isHoveringPyramid}
            setIsHoveringPyramid={setIsHoveringPyramid}
            handleManualClick={handleManualClick}
            handleEnemyClick={handleEnemyClick}
            debtPerSecond={debtPerSecond}
            getTilt={getTilt}
            explosions={explosions}
            setHoveredEnemyId={setHoveredEnemyId}
          />

          <WeaponSelector 
              selectedWeaponId={selectedWeaponId} 
              onSelect={setSelectedWeaponId} 
              debtPerSecond={debtPerSecond} 
          />

          <div className="w-full px-4 mb-4 z-30">
            <div className="text-[10px] text-[#555] uppercase mb-1 text-center tracking-[0.2em]">Strategy Paradigm</div>
            <div className="flex bg-[#111] rounded border border-[#333] p-1">
                <button onClick={() => setParadigm('balanced')} className={`flex-1 text-[10px] py-2 uppercase font-bold transition-all ${paradigm === 'balanced' ? 'bg-[#333] text-white shadow' : 'text-gray-600 hover:text-gray-400'}`}>Balanced</button>
                <button onClick={() => setParadigm('austerity')} className={`flex-1 text-[10px] py-2 uppercase font-bold transition-all ${paradigm === 'austerity' ? 'bg-blue-900/50 text-blue-300 shadow border border-blue-800' : 'text-gray-600 hover:text-blue-500'}`} title="-20% Costs, -20% Production">Austerity</button>
                <button onClick={() => setParadigm('inflation')} className={`flex-1 text-[10px] py-2 uppercase font-bold transition-all ${paradigm === 'inflation' ? 'bg-green-900/50 text-green-300 shadow border border-green-800' : 'text-gray-600 hover:text-green-500'}`} title="+20% Costs, +50% Production">Inflation</button>
                <button onClick={() => setParadigm('panic')} className={`flex-1 text-[10px] py-2 uppercase font-bold transition-all ${paradigm === 'panic' ? 'bg-red-900/50 text-red-300 shadow border border-red-800' : 'text-gray-600 hover:text-red-500'}`} title="x3 Click Power, -50% Passive">Panic</button>
            </div>
          </div>

          <div className="flex gap-4 z-20">
             <button 
                onClick={() => setIsSellMode(!isSellMode)} 
                className={`flex flex-col items-center gap-1 p-2 border transition-all rounded ${isSellMode ? 'bg-red-600 border-white text-white shadow-[0_0_20px_#ef4444]' : 'bg-[#0a0505] border-red-900 text-red-700 hover:border-red-500 hover:text-red-500'}`}
                title="Toggle Sacrifice Mode"
             >
                 <FireIcon className={`w-5 h-5 ${isSellMode ? 'animate-pulse' : ''}`} />
                 <span className="text-[10px] uppercase font-bold">Sacrifice</span>
             </button>

             <button onClick={handlePrestige} className={`flex flex-col items-center gap-1 p-2 border border-purple-900 bg-purple-950/20 text-purple-500 transition-colors rounded ${totalDebt < 1000000000 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-purple-900/40'}`} title="The Great Reset (Requires 1B Debt)"><InfinityIcon className="w-5 h-5" /><span className="text-[10px] uppercase">Reset</span></button>
          </div>
        </section>
    );
});
