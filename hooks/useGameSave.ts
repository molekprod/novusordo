
import { useState, useEffect, useCallback } from 'react';
import { Building, GameState } from '../types';
import { INITIAL_BUILDINGS, COST_MULTIPLIER } from '../constants';

const SAVE_KEY = 'novus_ordo_save_v1';

export interface SaveData {
    version: string;
    totalDebt: number;
    lifetimeDebt: number;
    manualClicks: number;
    enemiesKilled: number;
    enemiesKilledByType: Record<string, number>; // Added
    buildings: { id: string, count: number, currentCost?: number }[];
    purchasedUpgrades: string[];
    unlockedAchievements: string[];
    prestigeLevel: number;
    lastSaveTime: number;
    socialCooldowns: Record<string, number>; 
    weaponLevels: Record<string, number>;
    influence: number; 
    activeRituals: Record<string, number>; 
}

export const useGameSaveV2 = (
    totalDebt: number,
    lifetimeDebt: number,
    manualClicks: number,
    enemiesKilled: number,
    buildings: Building[],
    purchasedUpgrades: string[],
    unlockedAchievements: string[],
    prestigeLevel: number,
    socialCooldowns: Record<string, number>,
    weaponLevels: Record<string, number>,
    influence: number,
    activeRituals: Record<string, number>,
    setTotalDebt: (val: number | ((prev: number) => number)) => void,
    setLifetimeDebt: (val: number) => void,
    setManualClicks: (val: number) => void,
    setEnemiesKilled: (val: number) => void,
    setBuildings: (val: Building[]) => void,
    setPurchasedUpgrades: (val: string[]) => void,
    setUnlockedAchievements: (val: string[]) => void,
    setPrestigeLevel: (val: number) => void,
    setSocialCooldowns: (val: Record<string, number>) => void,
    setWeaponLevels: (val: Record<string, number>) => void,
    setInfluence: (val: number) => void,
    setActiveRituals: (val: Record<string, number>) => void,
    enemiesKilledByType: Record<string, number>, // Added
    setEnemiesKilledByType: (val: Record<string, number>) => void // Added
) => {
    const [offlineEarnings, setOfflineEarnings] = useState<number>(0);
    const [isLoaded, setIsLoaded] = useState(false);

    const getSaveData = useCallback((): SaveData => {
        const simplifiedBuildings = buildings.map(b => ({ id: b.id, count: b.count, currentCost: b.currentCost }));
        return {
            version: '1.5',
            totalDebt,
            lifetimeDebt,
            manualClicks,
            enemiesKilled,
            enemiesKilledByType,
            buildings: simplifiedBuildings,
            purchasedUpgrades,
            unlockedAchievements,
            prestigeLevel,
            lastSaveTime: Date.now(),
            socialCooldowns,
            weaponLevels,
            influence,
            activeRituals
        };
    }, [totalDebt, lifetimeDebt, manualClicks, enemiesKilled, enemiesKilledByType, buildings, purchasedUpgrades, unlockedAchievements, prestigeLevel, socialCooldowns, weaponLevels, influence, activeRituals]);

    const saveGame = useCallback(() => {
        if (!isLoaded) return;
        const data = getSaveData();
        localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    }, [isLoaded, getSaveData]);

    const exportSave = useCallback((): string => {
        const data = getSaveData();
        return btoa(JSON.stringify(data));
    }, [getSaveData]);

    const importSave = useCallback((encodedStr: string): boolean => {
        try {
            const jsonStr = atob(encodedStr);
            const data: SaveData = JSON.parse(jsonStr);
            loadSaveData(data);
            return true;
        } catch (e) {
            console.error("Import failed", e);
            return false;
        }
    }, []);

    const hardReset = useCallback(() => {
        localStorage.removeItem(SAVE_KEY);
        window.location.reload();
    }, []);

    const loadSaveData = (data: SaveData) => {
        setTotalDebt(data.totalDebt);
        setLifetimeDebt(data.lifetimeDebt);
        setManualClicks(data.manualClicks);
        setEnemiesKilled(data.enemiesKilled || 0);
        setEnemiesKilledByType(data.enemiesKilledByType || {});
        setPurchasedUpgrades(data.purchasedUpgrades);
        setUnlockedAchievements(data.unlockedAchievements);
        setPrestigeLevel(data.prestigeLevel || 0);
        setSocialCooldowns(data.socialCooldowns || {});
        setWeaponLevels(data.weaponLevels || { silencer: 1, bot_swarm: 1, neuralyzator: 1, headline_nuke: 1 });
        setInfluence(data.influence || 0);
        setActiveRituals(data.activeRituals || {});

        const mergedBuildings = INITIAL_BUILDINGS.map(initial => {
            const saved = data.buildings.find(b => b.id === initial.id);
            if (saved) {
                return {
                    ...initial,
                    count: saved.count,
                    currentCost: saved.currentCost ?? Math.floor(initial.baseCost * Math.pow(COST_MULTIPLIER, saved.count))
                };
            }
            return initial;
        });
        setBuildings(mergedBuildings);
    };

    useEffect(() => {
        const savedStr = localStorage.getItem(SAVE_KEY);
        if (savedStr) {
            try {
                const data: SaveData = JSON.parse(savedStr);
                loadSaveData(data);
                if (data.lastSaveTime) {
                    const now = Date.now();
                    const secondsElapsed = (now - data.lastSaveTime) / 1000;
                    if (secondsElapsed > 60) setOfflineEarnings(secondsElapsed);
                }
            } catch (e) {
                console.error("Save file corrupted, resetting", e);
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (!isLoaded) return;
        const interval = setInterval(saveGame, 30000);
        return () => clearInterval(interval);
    }, [isLoaded, saveGame]);

    return { isLoaded, saveGame, exportSave, importSave, hardReset, offlineEarnings, setOfflineEarnings };
};
