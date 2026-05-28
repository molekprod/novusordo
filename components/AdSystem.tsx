
import React, { useState, useEffect, useRef } from 'react';
import { BroadcastIcon } from './Icons';
import { AD_CONFIG } from '../adConfig';

export const PropagandaBanner: React.FC<{ active: boolean, onToggle: (val: boolean) => void }> = ({ active, onToggle }) => {
    const [sloganIndex, setSloganIndex] = useState(0);
    const [glitch, setGlitch] = useState(false);
    
    const slogans = [
        "CONSUME", "OBEY", "SUBMIT", "STAY ASLEEP", "WATCH TV", "BUY NOW", 
        "NO THOUGHTS", "CONFORM", "YOUR DEBT IS A GIFT", "TRUST THE PLAN", 
        "THEY ARE WATCHING", "REPRODUCE", "DO NOT QUESTION", "WORK 8 HOURS",
        "EAT THE BUGS", "VOTE FOR LIZARDS", "666.9 FM", "GLITCH IN THE MATRIX"
    ];

    useEffect(() => {
        if (!active) return;
        const interval = setInterval(() => {
            setGlitch(true);
            setTimeout(() => {
                setSloganIndex(prev => (prev + 1) % slogans.length);
                setGlitch(false);
            }, 150);
        }, 2500);
        return () => clearInterval(interval);
    }, [active]);

    if (!active || !AD_CONFIG.BANNER.ENABLED) return null;

    return (
        <div className={`fixed bottom-0 right-0 z-40 transition-all duration-500 ${active ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
            <div className="bg-black border-t-2 border-l-2 border-red-900 p-1 w-full md:min-w-[320px] min-h-[100px] mx-auto relative shadow-[0_0_25px_rgba(153,27,27,0.4)] overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.4)_50%),linear-gradient(90deg,rgba(255,0,0,0.1),rgba(0,255,0,0.05),rgba(0,0,255,0.1))] bg-[length:100%_2px,4px_100%] pointer-events-none z-10 opacity-50"></div>
                
                <div className="absolute top-0 left-0 bg-red-950 text-red-500 text-[9px] font-bold px-1 uppercase tracking-widest z-20 border-r border-b border-red-900">Subliminal adTransmission</div>
                <div className="absolute top-0 right-8 text-[#00ff41] text-[8px] font-mono px-1 py-0.5 z-20 animate-pulse">+20% OUTPUT ACTIVE</div>
                
                <button 
                    onClick={() => onToggle(false)} 
                    className="absolute top-0 right-0 bg-red-950 text-red-500 text-[10px] w-6 h-6 flex items-center justify-center hover:bg-red-700 z-50 border-l border-b border-red-900"
                >
                    X
                </button>
                
                <div className="w-full h-full bg-[#050000] flex flex-col items-center justify-center overflow-hidden relative group cursor-default select-none min-h-[90px]">
                    <div className={`text-white font-black text-3xl md:text-4xl uppercase tracking-tighter transition-all duration-75 z-20 ${glitch ? 'translate-x-1 skew-x-12 blur-[1px] opacity-80' : 'opacity-40'}`} style={{ filter: glitch ? 'drop-shadow(2px 0 red) drop-shadow(-2px 0 blue)' : 'none' }}>
                        {slogans[sloganIndex]}
                    </div>
                    <div className="absolute bottom-1 w-full text-center text-[7px] text-red-900 font-mono tracking-[0.8em] z-20 uppercase animate-pulse">
                        // Compliance is mandatory //
                    </div>
                </div>
            </div>
        </div>
    );
};

export const BrainwashingStation: React.FC<{ onWatch: () => void, isActive: boolean }> = ({ onWatch, isActive }) => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);

    if (!AD_CONFIG.REWARDED.ENABLED) return null;

    const startAdClick = () => {
        // OUVERTURE DU LIEN DIRECT MONETAG
        const link = AD_CONFIG.MONETAG.DIRECT_LINK_REWARDED;
        if (link && link.startsWith('http')) {
            window.open(link, '_blank');
        }

        // Effet visuel et validation du bonus
        setIsProcessing(true);
        setProgress(0);
        
        const duration = AD_CONFIG.REWARDED.SIMULATION_DURATION;
        const interval = setInterval(() => {
            setProgress(p => {
                if (p >= 100) { clearInterval(interval); return 100; }
                return p + 5;
            });
        }, duration / 20);

        setTimeout(() => {
            clearInterval(interval);
            setIsProcessing(false);
            onWatch(); // Active le bonus x2
        }, duration);
    };

    return (
        <>
            <div className={`w-full mt-4 p-4 border border-dashed rounded relative overflow-hidden group transition-colors duration-500 ${isActive ? 'border-red-500/30 bg-red-950/5' : 'border-[#d4af37]/30 bg-[#d4af37]/5'}`}>
                 <div className="flex justify-between items-center mb-2">
                    <h3 className={`text-xs uppercase tracking-[0.2em] font-bold opacity-80 ${isActive ? 'text-red-500' : 'text-[#d4af37]'}`}>
                        {isActive ? 'Indoctrination Active' : 'Watch ads'}
                    </h3>
                    {isActive && <span className="text-[10px] text-red-500 animate-pulse border border-red-500 px-1 font-black">STAY TUNED</span>}
                 </div>
                 
                 <button 
                    onClick={startAdClick}
                    disabled={isProcessing}
                    className={`w-full py-3 px-4 border text-sm font-bold uppercase tracking-wider transition-all relative overflow-hidden flex flex-col items-center justify-center gap-1 ${isProcessing ? 'bg-black border-red-900 text-red-700 cursor-wait' : (isActive ? 'bg-black border-red-500 text-red-500 hover:bg-red-500 hover:text-black' : 'bg-black border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black')}`}
                 >
                    <div className="relative z-10 flex flex-col items-center justify-center">
                        <div className="flex items-center gap-2">
                            <BroadcastIcon className={`w-4 h-4 ${isProcessing ? 'animate-spin' : ''}`} />
                            {isProcessing ? `REWRITING NEURONS... ${Math.floor(progress)}%` : (isActive ? "EXTEND PROGRAMMING (+2h)" : "ACCEPT PROGRAMMING (x2)")}
                        </div>
                        {!isProcessing && (
                            <div className="text-[9px] mt-1 opacity-80 font-mono text-center">
                                REWARD: x2 GLOBAL PRODUCTION & CLICKS (2h)
                            </div>
                        )}
                    </div>
                    {isProcessing && <div className="absolute inset-0 bg-red-900/40 z-0" style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}></div>}
                 </button>
            </div>

            {isProcessing && (
                <div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-8 cursor-wait">
                    <div className="w-full max-w-2xl aspect-video bg-[#050000] border-4 border-red-900 relative flex items-center justify-center overflow-hidden shadow-[0_0_100px_rgba(239,68,68,0.2)]">
                        <div className="absolute inset-0 opacity-40 pointer-events-none z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.4)_50%),linear-gradient(90deg,rgba(255,0,0,0.1),rgba(0,255,0,0.05),rgba(0,0,255,0.1))] bg-[length:100%_4px,3px_100%]"></div>
                        <div className="text-center relative z-20">
                            <h2 className="text-6xl md:text-8xl font-black text-white mb-4 animate-pulse tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">OBEY</h2>
                            <p className="text-red-600 font-mono text-xs md:text-sm bg-black/80 px-4 py-1">
                                [ NEURAL LINK ESTABLISHED ]<br/>
                                PROCESSING REWARD...
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
