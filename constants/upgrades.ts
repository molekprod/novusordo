
import { Upgrade } from '../types';

export const ICEBERG_UPGRADES: Upgrade[] = [
    // TIER 1: SURFACE
    { id: 'u1-click', name: 'Subliminal Mouse', cost: 500, multiplier: 2.0, type: 'click', tier: 1, description: 'Your clicks are now suggestions.' },
    { id: 'drone-unlock', name: 'Surveillance Drone', cost: 5000, multiplier: 1.0, type: 'auto_click', tier: 1, description: 'Unlocks the Pyramid Drone.' },
    { id: 'u1-grandma-1', name: 'Steel Needles', cost: 1000, multiplier: 2.0, type: 'building', targetId: 'grandma', tier: 1, description: 'Grandmas knit 2x faster.' },
    { id: 'u1-maid-1', name: 'Speed Tickets', cost: 2500, multiplier: 2.0, type: 'building', targetId: 'meter-maid', tier: 1, description: 'Digital ticket issuance.' },
    { id: 'u1-intern-1', name: 'Cold Brew', cost: 10000, multiplier: 2.0, type: 'building', targetId: 'intern', tier: 1, description: 'Sleep is for the weak.' },

    // TIER 2: SHALLOW STATE
    { id: 'u2-global', name: 'Standardized Education', cost: 500000, multiplier: 1.1, type: 'global', tier: 2, description: 'Uniform thinking for uniform debt.' },
    { id: 'u2-click-2', name: 'Algorithmic Reflex', cost: 1000000, multiplier: 2.0, type: 'click', tier: 2, description: 'Predictive clicking.' },
    { id: 'u2-clickbait-1', name: 'Red Circles', cost: 2500000, multiplier: 2.0, type: 'building', targetId: 'clickbait', tier: 2, description: 'Arrows everywhere.' },

    // TIER 3: DEEP STATE
    { id: 'u3-printer-1', name: 'Infinite Ink', cost: 1e13, multiplier: 2.0, type: 'building', targetId: 'money-printer', tier: 3, description: 'The paper is worthless anyway.' },
    { id: 'u3-global-2', name: 'Shadow Cabinet', cost: 5e13, multiplier: 1.25, type: 'global', tier: 3, description: 'Decisions made in the dark.' },

    // TIER 4: THE ABYSS
    { id: 'u4-drone-1', name: 'Face Scanning', cost: 1e17, multiplier: 2.0, type: 'building', targetId: 'surveillance-drone', tier: 4, description: 'Know them better than they know themselves.' },
    { id: 'u4-click-3', name: 'Neural Link', cost: 5e17, multiplier: 3.0, type: 'click', tier: 4, description: 'The computer is an extension of your soul.' },

    // TIER 5: THE VOID
    { id: 'u5-area51-1', name: 'Antigravity Knits', cost: 1e23, multiplier: 2.0, type: 'building', targetId: 'area-51', tier: 5, description: 'Floating factories.' },
    { id: 'u5-global-3', name: 'Reality Patch 1.1', cost: 5e23, multiplier: 1.5, type: 'global', tier: 5, description: 'Removing pesky features like "freedom".' },

    // TIER 6: COSMIC HORROR
    { id: 'u6-lizard-1', name: 'Cold Blood Serum', cost: 1e29, multiplier: 2.0, type: 'building', targetId: 'lizard-hatcher', tier: 6, description: 'Warm hearts are a weakness.' },
    { id: 'u6-global-4', name: 'Sun Dimming', cost: 1e30, multiplier: 2.0, type: 'global', tier: 6, description: 'They thrive in the shadows.' },

    // TIER 7: DIMENSIONAL
    { id: 'u7-star-1', name: 'Fusion Siphon', cost: 1e48, multiplier: 2.0, type: 'building', targetId: 'star-eater', tier: 7, description: 'Wringing out the last drops of light.' },
    { id: 'u7-click-4', name: 'Temporal Clicking', cost: 1e50, multiplier: 5.0, type: 'click', tier: 7, description: 'Clicking yesterday, today.' },

    // TIER 8: OMNISCIENCE
    { id: 'u8-ouroboros-1', name: 'Tail Taster', cost: 1e81, multiplier: 2.0, type: 'building', targetId: 'ouroboros', tier: 8, description: 'The snake is hungry.' },
    { id: 'u8-global-final', name: 'The Final Reset', cost: 1e85, multiplier: 10.0, type: 'global', tier: 8, description: 'Delete the source code.' }
];
