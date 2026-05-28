
import React from 'react';
import { Achievement } from '../types';
import { ACHIEVEMENTS } from '../constants';
import { TrophyIcon, LockClosed } from './Icons';

interface BadgesPanelProps {
    unlockedAchievements: string[];
}

export const BadgesPanel: React.FC<BadgesPanelProps> = ({ unlockedAchievements }) => {
    return (
        <div className="p-8 grid grid-cols-2 gap-4">
            {ACHIEVEMENTS.map(ach => {
                const unlocked = unlockedAchievements.includes(ach.id);
                return (
                    <div key={ach.id} className={`p-4 border rounded flex flex-col items-center text-center relative overflow-hidden transition-all duration-500 ${unlocked ? 'border-purple-500 bg-purple-900/20' : 'border-[#333] bg-[#050505]'}`}>
                        <div className={`mb-2 ${unlocked ? 'text-purple-400' : 'text-gray-700'}`}>{unlocked ? <TrophyIcon className="w-8 h-8" /> : <LockClosed className="w-8 h-8" />}</div>
                        {unlocked ? <><h4 className="font-bold text-xs uppercase text-purple-300">{ach.name}</h4><p className="text-[10px] text-gray-400 mt-1 italic">{ach.description}</p></> : <><h4 className="font-bold text-xs uppercase text-gray-700">Locked</h4><p className="text-[10px] text-gray-800 mt-1 tracking-widest">???</p></>}
                    </div>
                )
            })}
        </div>
    );
};
