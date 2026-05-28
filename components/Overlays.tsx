
import React, { useState, useEffect } from 'react';
import { ChatBubble, RobotIcon, TrophyIcon } from './Icons';
import { ELITE_MESSAGES, SUBLIMINAL_WORDS, HOTLINE_EVENTS } from '../constants';
import { Achievement } from '../types';

export const BossModeOverlay: React.FC<{ active: boolean; toggle: () => void }> = ({ active, toggle }) => {
    if (!active) return null;
    return (
        <div className="fixed inset-0 z-[100] bg-white text-black font-sans flex flex-col cursor-default select-none" onClick={toggle}>
            <div className="bg-[#e6e6e6] px-3 py-1 flex items-center gap-2 border-b border-[#ccc]">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#d89e24]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29]"></div>
                </div>
                <div className="flex-1 text-center text-xs font-semibold text-gray-500">Q3_Financial_Projections.xlsx</div>
            </div>
            <div className="flex-1 bg-white p-1 overflow-hidden relative">
                <div className="absolute inset-0 overflow-auto">
                    <div className="grid grid-cols-[40px_1fr_1fr_1fr_1fr_1fr] text-xs border-t border-l border-gray-300 w-full min-w-[600px]">
                        <div className="bg-gray-100 border-r border-b border-gray-300 font-bold text-gray-500 flex items-center justify-center"></div>
                        {['A', 'B', 'C', 'D', 'E'].map(c => <div key={c} className="bg-gray-100 border-r border-b border-gray-300 font-bold text-gray-500 text-center py-1">{c}</div>)}
                        {Array.from({ length: 40 }).map((_, i) => (
                            <React.Fragment key={i}>
                                <div className="bg-gray-100 border-r border-b border-gray-300 font-bold text-gray-500 text-center py-1">{i + 1}</div>
                                {Array.from({ length: 5 }).map((_, j) => (
                                    <div key={j} className="border-r border-b border-gray-300 p-1 text-right font-mono text-gray-700">
                                        {(Math.random() * 10000).toFixed(2)}
                                    </div>
                                ))}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const Anomaly: React.FC<{ onSilence: () => void }> = ({ onSilence }) => {
    const [pos, setPos] = useState({ top: '20%', left: '20%' });
    useEffect(() => setPos({ top: `${Math.random()*80+10}%`, left: `${Math.random()*80+10}%` }), []);
    return (
        <button onClick={(e) => { e.stopPropagation(); onSilence(); }} className="absolute z-50 animate-bounce cursor-pointer group" style={{ top: pos.top, left: pos.left }}>
            <div className="relative p-3 rounded-md border-2 bg-blue-900/80 border-cyan-400 text-cyan-300 shadow-[0_0_20px_currentColor] hover:scale-125 transition-transform">
                <div className="text-3xl">👁️</div>
            </div>
        </button>
    );
};

export const EliteChat: React.FC = () => {
    const [message, setMessage] = useState<{name: string, text: string} | null>(null);
    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.7) {
                const msg = ELITE_MESSAGES[Math.floor(Math.random() * ELITE_MESSAGES.length)];
                setMessage(msg);
                setTimeout(() => setMessage(null), 5000);
            }
        }, 15000);
        return () => clearInterval(interval);
    }, []);
    if (!message) return null;
    return (
        <div className="fixed bottom-4 right-4 z-50 animate-bounce">
            <div className="bg-[#111] border-l-4 border-[#d4af37] text-white p-4 rounded shadow-[0_0_20px_rgba(0,0,0,0.8)] max-w-xs">
                <div className="flex items-center gap-2 mb-1">
                    <ChatBubble className="w-4 h-4 text-[#d4af37]" />
                    <span className="font-bold text-[#d4af37] text-sm">{message.name}</span>
                </div>
                <p className="text-xs text-gray-300">"{message.text}"</p>
            </div>
        </div>
    );
};

export const SubliminalFlash: React.FC = () => {
    const [word, setWord] = useState<string | null>(null);
    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.6) {
                setWord(SUBLIMINAL_WORDS[Math.floor(Math.random() * SUBLIMINAL_WORDS.length)]);
                setTimeout(() => setWord(null), 200);
            }
        }, 8000);
        return () => clearInterval(interval);
    }, []);
    if (!word) return null;
    return (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-[60] animate-flash">
            <h1 className="text-[10vw] font-black text-white tracking-tighter uppercase opacity-40 rotate-12">{word}</h1>
        </div>
    );
};

export const ReverseCaptcha: React.FC<{ onSolve: () => void }> = ({ onSolve }) => {
    return (
        <div className="fixed inset-0 z-[70] bg-black/90 flex items-center justify-center p-4">
            <div className="bg-white text-black p-6 max-w-md w-full rounded shadow-2xl relative">
                <div className="bg-[#4285f4] text-white p-4 -mx-6 -mt-6 mb-6 flex justify-between items-center rounded-t"><h2 className="font-bold">Security Check</h2><RobotIcon className="w-6 h-6" /></div>
                <p className="mb-4 text-sm font-bold">Please prove you are a ROBOT.</p>
                <div className="grid grid-cols-2 gap-4 mb-4"><button onClick={onSolve} className="p-4 bg-gray-100 hover:bg-red-100 border text-center text-xs">"Fire the intern"</button><button className="p-4 bg-gray-100 hover:bg-gray-200 border text-center text-xs opacity-50 cursor-not-allowed">"Give a raise"</button></div>
            </div>
        </div>
    );
};

export const Hotline: React.FC<{ active: boolean; event: typeof HOTLINE_EVENTS[0] | null; onOption: (type: 'A' | 'B') => void }> = ({ active, event, onOption }) => {
    if (!active || !event) return null;
    return (
        <div className="fixed inset-0 z-[80] bg-black/80 flex items-center justify-center p-4">
             <div className="bg-red-950 border-4 border-red-600 p-6 max-w-lg w-full rounded-lg animate-pulse">
                <h3 className="text-white font-bold text-lg mb-2">{event.title}</h3>
                <p className="text-red-200 mb-8 font-mono">{event.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button onClick={() => onOption('A')} className="p-4 bg-black border border-red-500 hover:bg-red-900/50 text-left transition-colors relative group">
                        <div className="relative z-10">
                            <div className="text-red-500 font-bold mb-1">OPTION A</div>
                            <div className="text-white text-sm font-bold">{event.options.A.label}</div>
                            {/* Added Cost and Effect Descriptions */}
                            <div className="text-xs text-red-300 mt-2 border-t border-red-800 pt-1">Cost: {event.options.A.costDesc}</div>
                            <div className="text-xs text-[#00ff41] mt-1">Effect: {event.options.A.effectDesc}</div>
                        </div>
                    </button>
                    <button onClick={() => onOption('B')} className="p-4 bg-black border border-gray-600 hover:bg-gray-800/50 text-left transition-colors relative group">
                        <div className="relative z-10">
                            <div className="text-gray-400 font-bold mb-1">OPTION B</div>
                            <div className="text-white text-sm font-bold">{event.options.B.label}</div>
                            {/* Added Cost and Effect Descriptions */}
                            <div className="text-xs text-gray-400 mt-2 border-t border-gray-700 pt-1">Cost: {event.options.B.costDesc}</div>
                            <div className="text-xs text-gray-300 mt-1">Effect: {event.options.B.effectDesc}</div>
                        </div>
                    </button>
                </div>
             </div>
        </div>
    );
};

export const AchievementToast: React.FC<{ achievement: Achievement | null }> = ({ achievement }) => {
    if (!achievement) return null;
    return (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[90] animate-bounce pointer-events-none">
            <div className="bg-black border-2 border-[#d4af37] text-[#d4af37] px-6 py-4 rounded shadow-[0_0_30px_#d4af37] flex flex-col items-center gap-1">
                <TrophyIcon className="w-8 h-8 mb-1 animate-pulse" />
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Achievement Unlocked</h4>
                <div className="text-lg font-bold serif-font">{achievement.name}</div>
            </div>
        </div>
    );
};

export const BuffToast: React.FC<{ buff: { name: string, val: number } | null }> = ({ buff }) => {
    if (!buff) return null;
    return (
        <div className="fixed top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none animate-ping">
            <div className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] text-center">
                {buff.name}<br/><span className="text-2xl md:text-4xl">x{buff.val} ACTIVE</span>
            </div>
        </div>
    );
}
