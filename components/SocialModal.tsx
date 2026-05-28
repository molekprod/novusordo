
import React, { useState, useEffect } from 'react';
import { ShareIcon } from './Icons';
import { AD_CONFIG } from '../adConfig';

interface SocialModalProps {
    active: boolean;
    onClose: () => void;
    socialCooldowns: Record<string, number>;
    handleSocialShare: (networkId: string) => void;
    formattedDebt: string;
    currentRankTitle: string;
}

export const SocialModal: React.FC<SocialModalProps> = ({ 
    active, 
    onClose, 
    socialCooldowns, 
    handleSocialShare,
    formattedDebt,
    currentRankTitle
}) => {
    const [, setForceUpdate] = useState(0);

    // Force update every second to update timers
    useEffect(() => {
        if (!active) return;
        const interval = setInterval(() => setForceUpdate(n => n + 1), 1000);
        return () => clearInterval(interval);
    }, [active]);

    if (!active) return null;

    const getRemainingTime = (timestamp: number) => {
        const diff = timestamp - Date.now();
        if (diff <= 0) return null;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${minutes}m`;
    };

    // Use the URL from the configuration file
    const gameUrl = AD_CONFIG.GAME_URL;

    // DYNAMIC MESSAGE GENERATORS
    const generateNetworks = () => [
        {
            id: 'twitter',
            name: 'Spread Misinformation',
            subtext: 'Target Platform: X (Twitter)',
            // Twitter Intent automatically opens App on mobile if installed
            url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                `👁️ I have accumulated ${formattedDebt} in Global Debt.\n\nCurrent Clearance: ${currentRankTitle}.\n\nThe economy is fake. The reset is coming.\n\n#NovusOrdo #IdleGame`
            )}&url=${encodeURIComponent(gameUrl)}`,
            rewardDesc: '+20% Production Speed (4h)',
            color: 'border-blue-500 text-blue-400 bg-blue-950/20 hover:bg-blue-900/40',
            icon: '🐦'
        },
        {
            id: 'facebook',
            name: 'Recruit Boomers',
            subtext: 'Target Platform: Facebook',
            // Facebook generic sharer
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(gameUrl)}&quote=${encodeURIComponent(`I just reached the rank of ${currentRankTitle}. Join the inner circle.`)}`,
            rewardDesc: '+20% Click Power (4h)',
            color: 'border-blue-700 text-blue-200 bg-blue-900/20 hover:bg-blue-800/40',
            icon: '👥'
        },
        {
            id: 'whatsapp',
            name: 'Chain Mail Panic',
            subtext: 'Target Platform: WhatsApp',
            // api.whatsapp.com works on both Desktop (Web) and Mobile (Opens App)
            url: `https://api.whatsapp.com/send?text=${encodeURIComponent(
                `⚠️ *EMERGENCY BROADCAST* ⚠️\n\nI have hoarded *${formattedDebt}* in Shadow Debt.\nThey elevated me to *${currentRankTitle}*.\n\nWake up and start clicking before they delete this:\n${gameUrl}`
            )}`,
            rewardDesc: 'Grant 300s of Production (Instant)',
            color: 'border-green-500 text-green-400 bg-green-950/20 hover:bg-green-900/40',
            icon: '📱'
        },
        {
            id: 'linkedin',
            name: 'Corporate Espionage',
            subtext: 'Target Platform: LinkedIn',
            // LinkedIn generic sharer
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(gameUrl)}`,
            rewardDesc: '+10% All Output (12h)',
            color: 'border-sky-600 text-sky-300 bg-sky-950/20 hover:bg-sky-900/40',
            icon: '💼'
        },
        {
            id: 'tiktok',
            name: 'Brainrot Distribution',
            subtext: 'Target Platform: TikTok / Insta',
            // No direct text share API for TikTok web, sends to homepage as fallback
            url: 'https://www.tiktok.com', 
            rewardDesc: 'Grant 600s of Production (Instant)',
            color: 'border-pink-500 text-pink-400 bg-pink-950/20 hover:bg-pink-900/40',
            icon: '🎵'
        }
    ];

    const networks = generateNetworks();

    const handleClick = (network: typeof networks[0]) => {
        // Open in new window/tab - Mobile OS handles the deep linking via Intent URLs
        window.open(network.url, '_blank', 'width=600,height=400');
        handleSocialShare(network.id);
    };

    return (
        <div className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-[#050505] border-2 border-purple-500 w-full max-w-2xl p-6 rounded relative shadow-[0_0_50px_rgba(168,85,247,0.2)] flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
                
                <div className="flex items-center gap-4 mb-6 border-b border-[#333] pb-4">
                    <div className="p-2 border border-purple-500 bg-purple-900/20 rounded-full animate-pulse">
                        <ShareIcon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold uppercase tracking-widest text-purple-400">Social Engineering</h2>
                        <p className="text-[10px] text-gray-500 font-mono">INFLUENCE THE MASSES. REAP THE REWARDS.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto custom-scrollbar p-1">
                    {networks.map(net => {
                        const cooldownEnd = socialCooldowns[net.id] || 0;
                        const remaining = getRemainingTime(cooldownEnd);
                        const isLocked = !!remaining;

                        return (
                            <button 
                                key={net.id}
                                onClick={() => !isLocked && handleClick(net)}
                                disabled={isLocked}
                                className={`relative p-4 border text-left transition-all group overflow-hidden ${isLocked ? 'border-gray-800 bg-gray-900 opacity-50 cursor-not-allowed' : net.color}`}
                            >
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="text-2xl">{net.icon}</div>
                                        {isLocked && (
                                            <div className="text-[10px] font-mono bg-black/50 px-2 py-1 rounded text-gray-300">
                                                COOLDOWN: {remaining}
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-sm uppercase tracking-wider mb-1">{net.name}</h3>
                                    <div className="text-[10px] opacity-70 mb-3 font-mono">{net.subtext}</div>
                                    <div className="text-xs font-bold bg-black/30 p-2 rounded border border-white/10 flex items-center gap-2">
                                        <span className="text-[#00ff41]">REWARD:</span>
                                        {net.rewardDesc}
                                    </div>
                                </div>
                                {!isLocked && <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-6 text-center text-[10px] text-gray-600 italic border-t border-[#333] pt-4">
                    "Truth is just a consensus hallucination."
                </div>

                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white font-bold p-2">✕</button>
            </div>
        </div>
    );
};
