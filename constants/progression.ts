
import { Rank, Achievement } from '../types';

export const TIER_INFOS: { id: number, name: string, desc: string }[] = [
    { id: 1, name: "Surface Level", desc: "Public Knowledge" },
    { id: 2, name: "Shallow State", desc: "Mainstream Media Manipulation" },
    { id: 3, name: "Deep State", desc: "Government Operations" },
    { id: 4, name: "The Abyss", desc: "Black Projects" },
    { id: 5, name: "The Void", desc: "Reality Anchors" },
    { id: 6, name: "Cosmic Horror", desc: "Off-World Interests" },
    { id: 7, name: "Dimensional", desc: "Timeline Management" },
    { id: 8, name: "Omniscience", desc: "Source Code Access" }
];

export const RANKS: Rank[] = [
  { level: 1, title: "Illuminati Intern", threshold: 0 },
  { level: 5, title: "Crop Circle Stomper", threshold: 100000 },
  { level: 10, title: "Central Bank Custodian", threshold: 250000000 },
  { level: 15, title: "Grey Alien Liaison", threshold: 500000000000 },
  { level: 20, title: "Archon of Greed", threshold: 1e15 },
  { level: 25, title: "Reality Architect", threshold: 1e20 },
  { level: 30, title: "Void Walker", threshold: 1e30 },
  { level: 35, title: "Timeline Pruner", threshold: 1e40 },
  { level: 40, title: "Multiverse Landlord", threshold: 1e50 },
  { level: 45, title: "Ouroboros Caretaker", threshold: 1e70 },
  { level: 50, title: "The End of Time", threshold: 1e80 }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_debt', name: 'Indebted Initiate', description: 'Accumulate 1,000 Total Debt.', bonus: 1.05, triggerType: 'debt', threshold: 1000 },
  { id: 'millionaire', name: 'The 1%', description: 'Reach 1,000,000 Lifetime Debt.', bonus: 1.10, triggerType: 'debt', threshold: 1e6 },
  { id: 'trillionaire', name: 'Global Sovereign', description: 'Accumulate 1 Trillion Debt.', bonus: 1.15, triggerType: 'debt', threshold: 1e12 },
  { id: 'quadrillionaire', name: 'Reality Owner', description: 'Accumulate 1 Quadrillion Debt.', bonus: 1.20, triggerType: 'debt', threshold: 1e15 },
  { id: 'septillionaire', name: 'Galaxy Consumer', description: 'Accumulate 1 Septillion Debt.', bonus: 1.30, triggerType: 'debt', threshold: 1e24 },
  { id: 'decillionaire', name: 'Dimensional Tycoon', description: 'Accumulate 1 Decillion Debt.', bonus: 1.50, triggerType: 'debt', threshold: 1e33 },
  { id: 'vigintillionaire', name: 'Entropy Master', description: 'Accumulate 1 Vigintillion Debt.', bonus: 2.00, triggerType: 'debt', threshold: 1e63 },
  { id: 'ouroboros_wealth', name: 'The Infinite Cycle', description: 'Accumulate 1 Octodecillion Debt.', bonus: 5.00, triggerType: 'debt', threshold: 1e80 },
  { id: 'first_steps', name: 'Subliminal Twitch', description: 'Click 100 times manually.', bonus: 1.05, triggerType: 'click_count', threshold: 100 },
  { id: 'click_worker', name: 'Manual Laborer', description: 'Click 1,000 times manually.', bonus: 1.10, triggerType: 'click_count', threshold: 1000 },
  { id: 'click_master', name: 'Neural Linker', description: 'Click 10,000 times manually.', bonus: 1.20, triggerType: 'click_count', threshold: 10000 },
  { id: 'middle_manager', name: 'Middle Manager', description: 'Own 50 Buildings.', bonus: 1.05, triggerType: 'total_buildings', threshold: 50 },
  { id: 'overseer', name: 'Grand Overseer', description: 'Own 1,000 Buildings.', bonus: 1.20, triggerType: 'total_buildings', threshold: 1000 },
  { id: 'conspirator', name: 'Novice Conspirator', description: 'Buy 5 Upgrades.', bonus: 1.05, triggerType: 'upgrade_count', threshold: 5 },
  { id: 'iceberg_master', name: 'Bottom of the Iceberg', description: 'Buy 75 Upgrades.', bonus: 2.00, triggerType: 'upgrade_count', threshold: 75 }
];
