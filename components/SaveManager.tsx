
import React, { useState } from 'react';
import { RobotIcon } from './Icons';
import { AD_CONFIG } from '../adConfig';

interface SaveManagerProps {
    active: boolean;
    onClose: () => void;
    onExport: () => string;
    onImport: (str: string) => boolean;
    onHardReset: () => void;
}

export const SaveManager: React.FC<SaveManagerProps> = ({ active, onClose, onExport, onImport, onHardReset }) => {
    const [exportString, setExportString] = useState('');
    const [importString, setImportString] = useState('');
    const [message, setMessage] = useState('');

    if (!active) return null;

    const handleExport = () => {
        const str = onExport();
        setExportString(str);
        navigator.clipboard.writeText(str).then(() => {
            setMessage("✓ Save code copied to clipboard!");
        });
    };

    const handleWhatsAppShare = () => {
        const str = onExport();
        // L'URL est placée en premier, suivie de deux sauts de ligne, puis du code de sauvegarde.
        const text = `Play Debt Clicker here: ${AD_CONFIG.GAME_URL}\n\nHere is my Novus Ordo Save Data:\n${str}`;
        const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
        setMessage("✓ WhatsApp opened!");
    };

    const handleImport = () => {
        if (!importString) return;
        const success = onImport(importString);
        if (success) {
            setMessage("✓ Save loaded successfully! Rebooting...");
            setTimeout(() => window.location.reload(), 1000);
        } else {
            setMessage("❌ Error: Invalid save code.");
        }
    };

    return (
        <div className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-[#0a0a0a] border-2 border-[#d4af37] w-full max-w-lg p-6 rounded relative shadow-[0_0_50px_rgba(212,175,55,0.2)]" onClick={e => e.stopPropagation()}>
                <div className="flex items-center gap-2 mb-6 border-b border-[#333] pb-4">
                    <RobotIcon className="w-6 h-6 text-[#d4af37]" />
                    <h2 className="text-xl font-bold uppercase tracking-widest text-[#d4af37]">Save & Transfer Data</h2>
                </div>

                <div className="space-y-8">
                    {/* EXPORT SECTION */}
                    <div>
                        <h3 className="text-sm font-bold text-[#00ff41] uppercase mb-1 flex items-center gap-2">
                            <span>📤 Export Save (Backup / Mobile)</span>
                        </h3>
                        <p className="text-[10px] text-gray-400 mb-3 leading-relaxed">
                            Generate a text code of your current progress. Copy this code to save it externally or paste it on another device.
                        </p>
                        <div className="flex gap-2 mb-2">
                            <button onClick={handleExport} className="flex-1 bg-[#1a3320] text-[#00ff41] px-4 py-3 text-xs uppercase font-bold border border-[#00ff41] hover:bg-[#00ff41] hover:text-black transition-colors whitespace-nowrap">
                                Copy Code
                            </button>
                            <button onClick={handleWhatsAppShare} className="flex-1 bg-green-900 text-green-300 px-4 py-3 text-xs uppercase font-bold border border-green-500 hover:bg-green-500 hover:text-black transition-colors whitespace-nowrap">
                                Send on WhatsApp 📱
                            </button>
                        </div>
                        {exportString && (
                            <input 
                                readOnly 
                                value={exportString} 
                                className="w-full bg-black border border-gray-700 text-gray-500 text-xs px-2 py-2 font-mono"
                                onClick={(e) => e.currentTarget.select()}
                            />
                        )}
                    </div>

                    {/* IMPORT SECTION */}
                    <div className="border-t border-[#333] pt-6">
                        <h3 className="text-sm font-bold text-cyan-400 uppercase mb-1 flex items-center gap-2">
                            <span>📥 Import Save</span>
                        </h3>
                        <p className="text-[10px] text-gray-400 mb-3 leading-relaxed">
                            Paste your save code here to restore your progress. <br/>
                            <span className="text-red-400">Warning: This will overwrite your current game.</span>
                        </p>
                        <div className="flex gap-2">
                            <input 
                                value={importString}
                                onChange={(e) => setImportString(e.target.value)}
                                placeholder="Paste your save code here..."
                                className="flex-1 bg-black border border-gray-700 text-white text-xs px-3 py-2 font-mono focus:border-cyan-400 outline-none placeholder-gray-600"
                            />
                            <button onClick={handleImport} className="bg-[#0e2a35] text-cyan-400 px-4 py-2 text-xs uppercase font-bold border border-cyan-400 hover:bg-cyan-400 hover:text-black transition-colors">
                                Load Save
                            </button>
                        </div>
                    </div>

                    {/* DANGER ZONE */}
                    <div className="pt-6 border-t border-[#333]">
                        <button 
                            onClick={() => { if(window.confirm("ARE YOU SURE? THIS WILL WIPE EVERYTHING AND RESTART FROM ZERO.")) onHardReset(); }}
                            className="w-full text-center text-[10px] text-red-700 hover:text-red-500 uppercase font-bold tracking-widest transition-colors"
                        >
                            [ DELETE ALL DATA & RESTART ]
                        </button>
                    </div>
                </div>

                {message && (
                    <div className="absolute bottom-4 left-0 w-full text-center">
                        <span className="bg-[#111] border border-[#d4af37] text-[#d4af37] px-4 py-2 text-xs font-bold rounded-full animate-bounce">
                            {message}
                        </span>
                    </div>
                )}

                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white font-bold p-2">✕</button>
            </div>
        </div>
    );
};