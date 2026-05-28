
import React, { useState, memo } from 'react';
import { Building, Upgrade } from '../types';
import { LockClosed, Beaker, TrophyIcon, ChartBar, TargetIcon, FireIcon } from './Icons';
import { AssetsPanel } from './AssetsPanel';
import { IcebergPanel } from './IcebergPanel';
import { BadgesPanel } from './BadgesPanel';
import { StatisticsPanel } from './StatisticsPanel';
import { BlackMarketPanel } from './BlackMarketPanel';
import { AltarPanel } from './AltarPanel';

interface ControlPanelProps {
    buildings: Building[];
    purchasedUpgrades: string[];
    unlockedAchievements: string[];
    totalDebt: number;
    lifetimeDebt: number; 
    debtPerSecond: number; 
    manualClicks: number; 
    prestigeLevel: number; 
    enemiesKilled: number; 
    paradigm: string;
    globalMultiplier: number;
    buildingMultipliers: Record<string, number>;
    isSellMode: boolean; // Ajouté
    buyBuilding: (id: string) => void;
    buyUpgrade: (u: Upgrade) => void;
    
    // Black Market Props
    weaponLevels: Record<string, number>;
    buyWeaponUpgrade: (id: string) => void;

    // Altar Props
    influence: number;
    activeRituals: Record<string, number>;
    performSacrifice: (buildingId: string) => void;
    buyRitual: (ritualId: string) => void;
    sacrificeBonusMult: number;
}

export const ControlPanel: React.FC<ControlPanelProps> = memo(({
    buildings, purchasedUpgrades, unlockedAchievements, totalDebt, paradigm, 
    globalMultiplier, buildingMultipliers, isSellMode, buyBuilding, buyUpgrade,
    lifetimeDebt, debtPerSecond, manualClicks, prestigeLevel, enemiesKilled,
    weaponLevels, buyWeaponUpgrade,
    influence, activeRituals, performSacrifice, buyRitual, sacrificeBonusMult
}) => {
    const [activeTab, setActiveTab] = useState<'buildings' | 'research' | 'black_market' | 'altar' | 'achievements' | 'stats'>('buildings');
    const [activeTier, setActiveTier] = useState<number>(1);

    return (
        <section className="lg:col-span-7 flex flex-col h-[600px] lg:h-full lg:max-h-[800px] bg-[#030303] border border-[#1a3320] relative shadow-2xl z-20">
          <div className="flex border-b border-[#1a3320] overflow-x-auto custom-scrollbar">
             <button onClick={() => setActiveTab('buildings')} className={`flex-1 min-w-[60px] p-3 flex items-center justify-center gap-2 uppercase tracking-widest text-xs lg:text-sm transition-colors ${activeTab === 'buildings' ? 'bg-[#0a1f0a] text-[#00ff41] border-b-2 border-[#00ff41]' : 'text-[#555] hover:text-[#888]'}`} title="Assets"><LockClosed className="w-4 h-4" /> <span className="hidden md:inline">Assets</span></button>
             <button onClick={() => setActiveTab('research')} className={`flex-1 min-w-[60px] p-3 flex items-center justify-center gap-2 uppercase tracking-widest text-xs lg:text-sm transition-colors ${activeTab === 'research' ? 'bg-[#0a1f0a] text-[#d4af37] border-b-2 border-[#d4af37]' : 'text-[#555] hover:text-[#888]'}`} title="Iceberg"><Beaker className="w-4 h-4" /> <span className="hidden md:inline">Iceberg</span></button>
             <button onClick={() => setActiveTab('black_market')} className={`flex-1 min-w-[60px] p-3 flex items-center justify-center gap-2 uppercase tracking-widest text-xs lg:text-sm transition-colors ${activeTab === 'black_market' ? 'bg-[#1a0505] text-red-500 border-b-2 border-red-500' : 'text-[#555] hover:text-red-900'}`} title="Armory"><TargetIcon className="w-4 h-4" /> <span className="hidden md:inline">Armory</span></button>
             <button onClick={() => setActiveTab('altar')} className={`flex-1 min-w-[60px] p-3 flex items-center justify-center gap-2 uppercase tracking-widest text-xs lg:text-sm transition-colors ${activeTab === 'altar' ? 'bg-[#1a0505] text-purple-500 border-b-2 border-purple-500' : 'text-[#555] hover:text-purple-900'}`} title="Altar"><FireIcon className="w-4 h-4" /> <span className="hidden md:inline">Altar</span></button>
             <button onClick={() => setActiveTab('achievements')} className={`flex-1 min-w-[60px] p-3 flex items-center justify-center gap-2 uppercase tracking-widest text-xs lg:text-sm transition-colors ${activeTab === 'achievements' ? 'bg-[#0a1f0a] text-purple-400 border-b-2 border-purple-400' : 'text-[#555] hover:text-[#888]'}`} title="Badges"><TrophyIcon className="w-4 h-4" /> <span className="hidden md:inline">Badges</span></button>
             <button onClick={() => setActiveTab('stats')} className={`flex-1 min-w-[60px] p-3 flex items-center justify-center gap-2 uppercase tracking-widest text-xs lg:text-sm transition-colors ${activeTab === 'stats' ? 'bg-[#0a1f0a] text-cyan-400 border-b-2 border-cyan-400' : 'text-[#555] hover:text-[#888]'}`} title="Data"><ChartBar className="w-4 h-4" /> <span className="hidden md:inline">Data</span></button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar relative">
            {activeTab === 'buildings' && (
                <AssetsPanel 
                    buildings={buildings}
                    activeTier={activeTier}
                    setActiveTier={setActiveTier}
                    paradigm={paradigm}
                    totalDebt={totalDebt}
                    buildingMultipliers={buildingMultipliers}
                    globalMultiplier={globalMultiplier}
                    isSellMode={isSellMode}
                    buyBuilding={buyBuilding}
                    onSacrifice={performSacrifice}
                    sacrificeBonusMult={sacrificeBonusMult}
                />
            )}
            {activeTab === 'research' && (
                <IcebergPanel 
                    buildings={buildings}
                    purchasedUpgrades={purchasedUpgrades}
                    activeTier={activeTier}
                    setActiveTier={setActiveTier}
                    totalDebt={totalDebt}
                    buyUpgrade={buyUpgrade}
                />
            )}
            {activeTab === 'black_market' && (
                <BlackMarketPanel
                    weaponLevels={weaponLevels}
                    totalDebt={totalDebt}
                    buyWeaponUpgrade={buyWeaponUpgrade}
                />
            )}
            {activeTab === 'altar' && (
                <AltarPanel
                    influence={influence}
                    buildings={buildings}
                    activeRituals={activeRituals}
                    performSacrifice={performSacrifice}
                    buyRitual={buyRitual}
                    sacrificeBonusMult={sacrificeBonusMult}
                />
            )}
            {activeTab === 'achievements' && (
                <BadgesPanel 
                    unlockedAchievements={unlockedAchievements}
                />
            )}
            {activeTab === 'stats' && (
                <StatisticsPanel 
                    totalDebt={totalDebt}
                    lifetimeDebt={lifetimeDebt}
                    debtPerSecond={debtPerSecond}
                    manualClicks={manualClicks}
                    buildings={buildings}
                    purchasedUpgrades={purchasedUpgrades}
                    unlockedAchievements={unlockedAchievements}
                    prestigeLevel={prestigeLevel}
                    globalMultiplier={globalMultiplier}
                    enemiesKilled={enemiesKilled}
                />
            )}
          </div>
        </section>
    );
});
