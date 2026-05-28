
import { Ritual } from '../types';

export const RITUALS: Ritual[] = [
    { id: 'blood_tax', name: 'Blood Tax', description: 'Reduces the base cost of ALL buildings.', cost: 10, effectType: 'cost_reduction', value: 0.05, icon: '🩸', maxLevel: 10 },
    { id: 'dark_empowerment', name: 'Dark Empowerment', description: 'Vastly increases Click Power.', cost: 15, effectType: 'global_mult', value: 0.25, icon: '⚡', maxLevel: 100 },
    { id: 'void_whisper', name: 'Void Whisper', description: 'Increases Global Production Multiplier.', cost: 25, effectType: 'global_mult', value: 0.10, icon: '👻', maxLevel: 100 },
    { id: 'crit_ritual', name: 'Chaos Theory', description: 'Increases Critical Click Chance & Multiplier.', cost: 50, effectType: 'click_crit', value: 0.05, icon: '👁️', maxLevel: 20 },
    { id: 'fear_aura', name: 'False Idols', description: 'Mesmerize the masses with celebrity puppets. Truth seekers are too distracted by the spectacle to move fast.', cost: 100, effectType: 'enemy_slow_aura', value: 0.02, icon: '🎤', maxLevel: 10 },
    { id: 'soul_harvest', name: 'Soul Siphon', description: 'Gain more Influence when sacrificing buildings.', cost: 200, effectType: 'sacrifice_bonus', value: 0.20, icon: '⚖️', maxLevel: 5 }
];
