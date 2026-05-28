
import React from 'react';
import { Building } from '../types';

export const SlotSelectionModal: React.FC<{ 
    active: boolean; 
    onClose: () => void; 
    onSelect: (buildingId: string) => void; 
    buildings: Building[] 
}> = ({ active, onClose, onSelect, buildings }) => {
    if (!active) return null;
    
    // Filter buildings that the player owns
    const ownedBuildings = buildings.filter(b => b.count > 0);

    return (
        <div className="fixed inset-0 z-[150] bg-black/90 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-[#050505] border-2 border-[#d4af37] w-full max-w-md p-6 relative rounded-lg shadow-[0_0_30px_rgba(212,175,55,0.3)]" onClick={e => e.stopPropagation()}>
                <h3 className="text-[#d4af37] text-lg font-bold uppercase mb-4 text-center tracking-widest border-b border-[#333] pb-2">Assign Defense Asset</h3>
                
                {ownedBuildings.length === 0 ? (
                    <div className="text-center text-gray-500 py-8">
                        <p>No assets available.</p>
                        <p className="text-xs mt-2">Buy buildings to equip them as defenses.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-4 gap-2 max-h-[300px] overflow-y-auto custom-scrollbar p-2">
                        {ownedBuildings.map(b => (
                            <button 
                                key={b.id} 
                                onClick={() => onSelect(b.id)}
                                className="aspect-square bg-black border border-[#333] hover:border-[#00ff41] hover:bg-[#0a1f0a] rounded flex flex-col items-center justify-center p-2 gap-1 group transition-all"
                            >
                                <div className="text-2xl group-hover:scale-110 transition-transform">{b.icon}</div>
                                <div className="text-[8px] text-center text-gray-400 group-hover:text-white uppercase leading-tight">{b.name}</div>
                            </button>
                        ))}
                    </div>
                )}
                
                <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-white">X</button>
            </div>
        </div>
    );
};
