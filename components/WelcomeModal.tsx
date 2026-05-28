
import React, { useState } from 'react';
import { Banknotes, BroadcastIcon } from './Icons';
import { AD_CONFIG } from '../adConfig';

// Helper for number formatting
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

interface WelcomeModalProps {
    secondsOffline: number;
    debtEarned: number;
    onClose: (multiplier?: number) => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ secondsOffline, debtEarned, onClose }) => {
    const [isWatching, setIsWatching] = useState(false);

    // Format time nicely
    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = Math.floor(seconds % 60);
        if (h > 0) return `${h}h ${m}m`;
        if (m > 0) return `${m}m ${s}s`;
        return `${s}s`;
    };

    const handleDouble = () => {
        if (isWatching) return;

        // --- MONETAG INTEGRATION ---
        if (AD_CONFIG.MONETAG.DIRECT_LINK_WELCOME && AD_CONFIG.MONETAG.DIRECT_LINK_WELCOME.startsWith('http')) {
            window.open(AD_CONFIG.MONETAG.DIRECT_LINK_WELCOME, '_blank');
        }

        setIsWatching(true);
        // Simulate ad watch duration for UX
        setTimeout(() => {
            setIsWatching(false);
            onClose(2); // Pass multiplier 2
        }, AD_CONFIG.REWARDED.SIMULATION_DURATION);
    };

    return (
        <div className="fixed inset-0 z-[150] bg-black/95 flex items-center justify-center p-4" onClick={() => !isWatching && onClose(1)}>
            <div className="bg-[#050505] border-2 border-[#00ff41] w-full max-w-md p-8 relative rounded-lg shadow-[0_0_50px_rgba(0,255,65,0.2)] animate-fade-in text-center" onClick={e => e.stopPropagation()}>
                
                {isWatching ? (
                    <div className="flex flex-col items-center justify-center min-h-[300px]">
                        <div className="text-4xl animate-spin mb-4">🌀</div>
                        <h3 className="text-white font-bold uppercase animate-pulse">Neural Rewiring in Progress...</h3>
                        <p className="text-xs text-[#00ff41] font-mono mt-2">DOUBLING YOUR HARVEST</p>
                    </div>
                ) : (
                    <>
                        <div className="mx-auto w-16 h-16 bg-[#0a1f0a] rounded-full flex items-center justify-center border border-[#00ff41] mb-6">
                            <Banknotes className="w-8 h-8 text-[#00ff41]" />
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-2 uppercase tracking-widest serif-font">Welcome Back, Overseer</h2>
                        <p className="text-gray-400 mb-6 text-sm">
                            While you were away, your machine generated:
                        </p>

                        <div className="text-4xl font-mono font-bold text-[#00ff41] mb-8 drop-shadow-[0_0_10px_rgba(0,255,65,0.5)]">
                            +{formatNumber(debtEarned)} Debt
                        </div>

                        <div className="space-y-3">
                            {AD_CONFIG.REWARDED.ENABLED && (
                                <button 
                                    onClick={handleDouble}
                                    className="w-full bg-[#d4af37] text-black font-black uppercase tracking-widest py-4 hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 border-2 border-white shadow-[0_0_15px_#d4af37] animate-pulse"
                                >
                                    <BroadcastIcon className="w-5 h-5" />
                                    WATCH AD TO DOUBLE (+{formatNumber(debtEarned)})
                                </button>
                            )}
                            
                            <button 
                                onClick={() => onClose(1)}
                                className="w-full bg-gray-900 border border-gray-700 text-gray-400 font-bold uppercase tracking-widest py-3 hover:bg-gray-800 transition-colors text-xs"
                            >
                                Collect Standard Amount
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
