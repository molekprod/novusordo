
export const ASSET_SYNERGIES = [
    // TIER 1 & 2
    { source: 'grandma', target: 'meter-maid', amount: 0.01, type: 'passive', desc: "Grandmas report neighbors for +1% Meter Maid speed." },
    { source: 'clickbait', target: 'scalper', amount: 0.02, type: 'passive', desc: "Clickbait drives hype: +2% Scalper profit." },
    { source: 'vape-shop', target: 'intern', amount: 0.05, type: 'passive', desc: "Nicotine keeps Interns awake: +5% production." },

    // TIER 3 & 5
    { source: 'crypto-bro', target: 'nft-scam', amount: 0.10, type: 'passive', desc: "Crypto bros pump: +10% NFT value." },
    { source: 'money-printer', target: 'loan-shark', amount: 0.01, type: 'passive', desc: "Inflation helps debts grow: +1% Loan Shark output." },

    // COMBAT SYNERGIES
    { source: 'troll-bot', target: 'headline_nuke', amount: 0.005, type: 'weapon_damage', desc: "Trolls fuel Nuke: +0.5% DMG per Troll Bot." },
    { source: 'surveillance-drone', target: 'silencer', amount: 0.01, type: 'weapon_radius', desc: "Drones guide Silencer: +1% Radius per Drone." }
];

export const ACTIVE_SKILLS = [
  { id: 'propaganda', name: 'Mass Propaganda', description: 'Doubles all production for 30s.', duration: 30, cooldown: 300, icon: '📢' },
  { id: 'insider-trading', name: 'Insider Trading', description: 'Doubles click power for 30s.', duration: 30, cooldown: 300, icon: '📈' }
];

export const HOTLINE_EVENTS = [
    {
        id: 'market_crash',
        title: 'Global Market Crash',
        description: 'The stock market is plummeting! How shall we profit from the misery?',
        options: {
            A: { label: 'Bail out Banks', costPercent: 0.2, bonusType: 'production', bonusValue: 0.5, costDesc: '20% Current Debt', effectDesc: '+50% Passive Production' },
            B: { label: 'Short the World', costPercent: 0, bonusType: 'flat_debt', bonusValue: 1000000, costDesc: 'Free', effectDesc: 'Gain 1M Instant Debt' }
        }
    }
];
