
import { useEffect } from 'react';
import { Achievement, Building } from '../types';
import { ACHIEVEMENTS } from '../constants';
import { soundManager } from '../components/SoundManager';

export const useAchievements = (
    lifetimeDebt: number,
    manualClicks: number,
    buildings: Building[],
    purchasedUpgrades: string[],
    unlockedAchievements: string[],
    setUnlockedAchievements: React.Dispatch<React.SetStateAction<string[]>>,
    setLastUnlockedAchievement: React.Dispatch<React.SetStateAction<Achievement | null>>
) => {
    useEffect(() => {
        const newUnlocks: string[] = [];
        let latestUnlock: Achievement | null = null;
        
        const totalBuildingCount = buildings.reduce((acc, b) => acc + b.count, 0);

        ACHIEVEMENTS.forEach(ach => {
            if (unlockedAchievements.includes(ach.id)) return;
            
            let unlocked = false;
            switch(ach.triggerType) {
                case 'debt':
                    if (lifetimeDebt >= ach.threshold) unlocked = true;
                    break;
                case 'click_count':
                    if (manualClicks >= ach.threshold) unlocked = true;
                    break;
                case 'total_buildings':
                    if (totalBuildingCount >= ach.threshold) unlocked = true;
                    break;
                case 'building_count':
                    const target = buildings.find(b => b.id === ach.targetId);
                    if (target && target.count >= ach.threshold) unlocked = true;
                    break;
                case 'upgrade_count':
                    if (purchasedUpgrades.length >= ach.threshold) unlocked = true;
                    break;
            }

            if (unlocked) {
                newUnlocks.push(ach.id);
                latestUnlock = ach;
            }
        });

        if (newUnlocks.length > 0) {
            soundManager.playAchievement();
            setUnlockedAchievements(prev => [...prev, ...newUnlocks]);
            setLastUnlockedAchievement(latestUnlock);
            setTimeout(() => setLastUnlockedAchievement(null), 4000);
        }
    }, [lifetimeDebt, manualClicks, buildings, purchasedUpgrades, unlockedAchievements, setUnlockedAchievements, setLastUnlockedAchievement]);
};
