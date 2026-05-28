
import { EnemyTier, Weapon } from '../types';

export const ENEMY_TIERS: EnemyTier[] = [
  { id: 'tinfoil', name: 'Tinfoil Hatter', icon: '🤪', hp: 2, speed: 2.5, rewardMult: 5, description: "Easily distracted.", color: '#a3a3a3' },
  { id: 'journalist', name: 'Indie Journalist', icon: '📸', hp: 35, speed: 4.0, rewardMult: 30, description: "Asking too many questions.", color: '#3b82f6' },
  { id: 'whistleblower', name: 'Whistleblower', icon: '📁', hp: 120, speed: 5.5, rewardMult: 100, description: "Carrying encrypted files.", color: '#ef4444' },
  { id: 'spirit', name: 'Truth Spirit', icon: '👁️', hp: 600, speed: 8.0, rewardMult: 300, description: "Pure light. Must be extinguished.", color: '#ffffff' }
];

export const WEAPONS: Weapon[] = [
    { id: 'silencer', name: 'The Silencer', description: 'Standard issue suppression.', costMult: 0, damage: 1, radius: 0, icon: '🔫', color: '#9ca3af', baseUpgradeCost: 1000 },
    { id: 'bot_swarm', name: 'Bot Swarm', description: 'Auto-fires when hovering targets.', costMult: 0.05, damage: 3, radius: 50, icon: '🤖', color: '#22c55e', baseUpgradeCost: 50000 },
    { id: 'neuralyzator', name: 'Flash Memory', description: 'Erases recent history.', costMult: 1, damage: 8, radius: 120, icon: '🕶️', color: '#3b82f6', baseUpgradeCost: 1000000 },
    { id: 'headline_nuke', name: 'Headline Nuke', description: 'Mass character assassination.', costMult: 100, damage: 80, radius: 250, icon: '☢️', color: '#ef4444', baseUpgradeCost: 50000000 }
];
