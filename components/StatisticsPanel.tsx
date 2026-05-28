
import React from 'react';
import { Building } from '../types';
import { ICEBERG_UPGRADES, ACHIEVEMENTS } from '../constants';
import { GlobeAmericas, LightningIcon } from './Icons';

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

interface StatisticsPanelProps {
    totalDebt: number;
    lifetimeDebt: number;
    debtPerSecond: number;
    manualClicks: number;
    buildings: Building[];
    purchasedUpgrades: string[];
    unlockedAchievements: string[];
    prestigeLevel: number;
    globalMultiplier: number;
    enemiesKilled: number;
}

export const StatisticsPanel: React.FC<StatisticsPanelProps> = ({
    totalDebt, lifetimeDebt, debtPerSecond, manualClicks, buildings, 
    purchasedUpgrades, unlockedAchievements, prestigeLevel, globalMultiplier, enemiesKilled
}) => {
    // Calculated Stats
    const totalAssetsOwned = buildings.reduce((acc, b) => acc + b.count, 0);
    const upgradeCompletion = (purchasedUpgrades.length / ICEBERG_UPGRADES.length) * 100;
    const achievementCompletion = (unlockedAchievements.length / ACHIEVEMENTS.length) * 100;
    
    // Flavor text generation
    const getSocialCreditScore = () => {
        // Starts at 1000, decreases as debt increases
        const base = 1000;
        const deduction = Math.min(1500, Math.floor(Math.log10(Math.max(1, lifetimeDebt)) * 50));
        return base - deduction;
    };

    return (
        <div className="p-6 space-y-8 animate-fade-in text-[#e2e8f0]">
            {/* Header */}
            <div className="border-b border-[#1a3320] pb-4 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-[#d4af37] uppercase tracking-[0.2em] serif-font">Global Surveillance Report</h2>
                    <p className="text-[10px] text-gray-500 font-mono mt-1">SUB-ID: {Math.floor(Math.random() * 999999)}-X</p>
                </div>
                <GlobeAmericas className="w-10 h-10 text-[#1a3320]" />
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0a0a0a] border border-[#333] p-4 rounded flex flex-col items-center text-center">
                    <span className="text-[10px] uppercase text-gray-500 tracking-wider">Lifetime Indebtedness</span>
                    <span className="text-xl md:text-2xl font-mono text-[#d4af37] font-bold mt-1">{formatNumber(lifetimeDebt)}</span>
                </div>
                <div className="bg-[#0a0a0a] border border-[#333] p-4 rounded flex flex-col items-center text-center">
                    <span className="text-[10px] uppercase text-gray-500 tracking-wider">Current Efficiency</span>
                    <span className="text-xl md:text-2xl font-mono text-[#00ff41] font-bold mt-1">x{globalMultiplier.toFixed(2)}</span>
                </div>
                <div className="bg-[#0a0a0a] border border-[#333] p-4 rounded flex flex-col items-center text-center">
                    <span className="text-[10px] uppercase text-gray-500 tracking-wider">Manual Interactions</span>
                    <span className="text-xl md:text-2xl font-mono text-cyan-400 font-bold mt-1">{manualClicks.toLocaleString()}</span>
                </div>
                <div className="bg-[#0a0a0a] border border-[#333] p-4 rounded flex flex-col items-center text-center">
                    <span className="text-[10px] uppercase text-gray-500 tracking-wider">Clearance Level</span>
                    <span className="text-xl md:text-2xl font-mono text-purple-400 font-bold mt-1">{prestigeLevel + 1}</span>
                </div>
            </div>

            {/* Operational Data */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest border-l-2 border-[#d4af37] pl-3">Operational Data</h3>
                
                <div className="flex justify-between items-center bg-[#050505] p-3 border border-[#1a3320]">
                    <span className="text-xs text-gray-400">Total Asset Count</span>
                    <span className="text-sm font-bold font-mono">{totalAssetsOwned.toLocaleString()} Units</span>
                </div>

                <div className="flex justify-between items-center bg-[#050505] p-3 border border-[#1a3320]">
                    <span className="text-xs text-gray-400">Passive Intake Flow</span>
                    <span className="text-sm font-bold font-mono text-[#00ff41]">+{formatNumber(debtPerSecond)} / sec</span>
                </div>

                <div className="flex justify-between items-center bg-[#050505] p-3 border border-[#1a3320]">
                    <span className="text-xs text-gray-400">Threats Neutralized</span>
                    <span className="text-sm font-bold font-mono text-red-500">{enemiesKilled.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center bg-[#050505] p-3 border border-[#1a3320]">
                    <span className="text-xs text-gray-400">Social Credit Score (Est.)</span>
                    <span className={`text-sm font-bold font-mono ${getSocialCreditScore() < 0 ? 'text-red-500' : 'text-blue-400'}`}>{getSocialCreditScore()}</span>
                </div>
            </div>

            {/* Completion Progress */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest border-l-2 border-[#d4af37] pl-3">Project Completion</h3>

                <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                        <span>Research Database</span>
                        <span>{upgradeCompletion.toFixed(1)}%</span>
                    </div>
                    <div className="w-full h-2 bg-[#111] rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-600" style={{ width: `${upgradeCompletion}%` }}></div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                        <span>Badge Collection</span>
                        <span>{achievementCompletion.toFixed(1)}%</span>
                    </div>
                    <div className="w-full h-2 bg-[#111] rounded-full overflow-hidden">
                        <div className="h-full bg-purple-600" style={{ width: `${achievementCompletion}%` }}></div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="text-center pt-4 opacity-30">
                <LightningIcon className="w-8 h-8 mx-auto mb-2" />
                <p className="text-[9px] uppercase tracking-[0.5em]">Novus Ordo Seclorum</p>
            </div>
        </div>
    );
};
