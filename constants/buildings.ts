
import { Building } from '../types';

export const INITIAL_BUILDINGS: Building[] = [
  // TIER 1: SURFACE (Public Knowledge)
  { id: 'grandma', name: 'Citizen Grandmother', baseCost: 15, currentCost: 15, baseDPS: 1, count: 0, description: 'Knits conspiracy theories into sweaters.', icon: '👵', tier: 1 },
  { id: 'meter-maid', name: 'Meter Maid', baseCost: 100, currentCost: 100, baseDPS: 4, count: 0, description: 'Tickets cars 1 second after expiration.', icon: '👮', tier: 1 },
  { id: 'intern', name: 'Unpaid Intern', baseCost: 1100, currentCost: 1100, baseDPS: 12, count: 0, description: 'Paid in "exposure" and anxiety.', icon: '☕', tier: 1 },
  { id: 'water-bottler', name: 'Tap Water Bottler', baseCost: 12000, currentCost: 12000, baseDPS: 45, count: 0, description: 'Selling your own resource back to you.', icon: '🚰', tier: 1 },
  { id: 'loot-box', name: 'Loot Box Vendor', baseCost: 130000, currentCost: 130000, baseDPS: 150, count: 0, description: 'Surprise mechanics for children.', icon: '📦', tier: 1 },

  // TIER 2: SHALLOW STATE (Media & Influence)
  { id: 'scalper', name: 'Ticket Scalper Bot', baseCost: 1.4e6, currentCost: 1.4e6, baseDPS: 800, count: 0, description: 'The middleman nobody asked for.', icon: '🎟️', tier: 2 },
  { id: 'vape-shop', name: 'Subliminal Vape Shop', baseCost: 2e7, currentCost: 2e7, baseDPS: 3500, count: 0, description: 'Strawberry flavored compliance.', icon: '💨', tier: 2 },
  { id: 'telemarketer', name: 'Robocall Center', baseCost: 1.5e8, currentCost: 1.5e8, baseDPS: 12000, count: 0, description: "We've been trying to reach you.", icon: '📞', tier: 2 },
  { id: 'clickbait', name: 'Clickbait Farm', baseCost: 1e9, currentCost: 1e9, baseDPS: 45000, count: 0, description: 'Number 7 will SHOCK you.', icon: '🖱️', tier: 2 },
  { id: 'fast-fashion', name: 'Toxic Fast Fashion', baseCost: 1.2e10, currentCost: 1.2e10, baseDPS: 180000, count: 0, description: 'Wear it once, pollute forever.', icon: '👕', tier: 2 },

  // TIER 3: DEEP STATE (Financial & Political)
  { id: 'money-printer', name: 'The Money Printer', baseCost: 1.5e11, currentCost: 1.5e11, baseDPS: 1.2e6, count: 0, description: 'Brrr. Inflation is a tax.', icon: '💵', tier: 3 },
  { id: 'loan-shark', name: 'Payday Loan Shark', baseCost: 2e12, currentCost: 2e12, baseDPS: 8e6, count: 0, description: 'Interest rates that defy physics.', icon: '🦈', tier: 3 },
  { id: 'hoa', name: 'HOA Dictatorship', baseCost: 2.5e13, currentCost: 2.5e13, baseDPS: 5e7, count: 0, description: 'Fine: Grass is 0.1 inch too high.', icon: '🏘️', tier: 3 },
  { id: 'private-prison', name: 'Private Prison', baseCost: 3e14, currentCost: 3e14, baseDPS: 3e8, count: 0, description: 'Turning citizens into line items.', icon: '⛓️', tier: 3 },
  { id: 'troll-bot', name: 'Political Troll Farm', baseCost: 4e15, currentCost: 4e15, baseDPS: 2e9, count: 0, description: 'Arguments provided by the state.', icon: '🤖', tier: 3 },

  // TIER 4: THE ABYSS (Surveillance & Control)
  { id: 'surveillance-drone', name: 'Surveillance Swarm', baseCost: 5e16, currentCost: 5e16, baseDPS: 1.5e10, count: 0, description: 'Birds were just the prototype.', icon: '🚁', tier: 4 },
  { id: 'haarp', name: 'HAARP Weather Array', baseCost: 6e17, currentCost: 6e17, baseDPS: 1e11, count: 0, description: 'Making it rain (literally and figuratively).', icon: '🌩️', tier: 4 },
  { id: 'mlm', name: 'Cosmic Pyramid Scheme', baseCost: 8e18, currentCost: 8e18, baseDPS: 8e11, count: 0, description: 'Be your own (astral) boss.', icon: '🔺', tier: 4 },
  { id: 'data-miner', name: 'Neural Data Miner', baseCost: 1e20, currentCost: 1e20, baseDPS: 6e12, count: 0, description: 'Your thoughts are our property.', icon: '🧠', tier: 4 },
  { id: 'dropshipper', name: 'Interstellar Dropshipper', baseCost: 1.2e21, currentCost: 1.2e21, baseDPS: 4e13, count: 0, description: 'Selling junk from the future.', icon: '📦', tier: 4 },

  // TIER 5: THE VOID (Glitches & New Wealth)
  { id: 'area-51', name: 'Area 51 Lab', baseCost: 2.5e22, currentCost: 2.5e22, baseDPS: 3e14, count: 0, description: 'Reverse engineering saucer tech.', icon: '👽', tier: 5 },
  { id: 'gacha-dev', name: 'Gacha Soul Dev', baseCost: 3e23, currentCost: 3e23, baseDPS: 2e15, count: 0, description: '0.001% drop rate for happiness.', icon: '🎰', tier: 5 },
  { id: 'crypto-bro', name: 'Crypto Citadel', baseCost: 4e24, currentCost: 4e24, baseDPS: 1.5e16, count: 0, description: 'Decentralized poverty.', icon: '🪙', tier: 5 },
  { id: 'nft-scam', name: 'Bored Ape Generator', baseCost: 5e25, currentCost: 5e25, baseDPS: 1e17, count: 0, description: 'Selling a link to a picture of air.', icon: '🐵', tier: 5 },
  { id: 'ai-art', name: 'Subconscious AI Art', baseCost: 6e26, currentCost: 6e26, baseDPS: 8e17, count: 0, description: 'Prompt: "Maximum Suffering".', icon: '🎨', tier: 5 },

  // TIER 6: COSMIC HORROR (Reptilians & Aliens)
  { id: 'lizard-hatcher', name: 'Reptilian Hatchery', baseCost: 2e28, currentCost: 2e28, baseDPS: 7e18, count: 0, description: 'Incubating future politicians.', icon: '🥚', tier: 6 },
  { id: 'chemtrail', name: 'Chemtrail Refiner', baseCost: 1e30, currentCost: 1e30, baseDPS: 5e19, count: 0, description: 'Tastes like heavy metals.', icon: '✈️', tier: 6 },
  { id: 'ufo-retrieval', name: 'UFO Salvage Yard', baseCost: 1e32, currentCost: 1e32, baseDPS: 4e20, count: 0, description: 'One man\'s crash is another man\'s conquest.', icon: '🛸', tier: 6 },
  { id: 'blue-beam', name: 'Project Blue Beam', baseCost: 1e34, currentCost: 1e34, baseDPS: 3e21, count: 0, description: 'The sky is a 4K screen.', icon: '📡', tier: 6 },
  { id: 'black-cube', name: 'Saturnian Black Cube', baseCost: 1e36, currentCost: 1e36, baseDPS: 2e22, count: 0, description: 'Prison of the material world.', icon: '⬛', tier: 6 },

  // TIER 7: DIMENSIONAL (Reality Warping)
  { id: 'star-eater', name: 'Star Eater', baseCost: 1e47, currentCost: 1e47, baseDPS: 1e35, count: 0, description: 'Fueling the machine.', icon: '✴️', tier: 7 },
  { id: 'demon-contract', name: 'Satanic Lobbyist', baseCost: 1e53, currentCost: 1e53, baseDPS: 5e40, count: 0, description: 'Sign in blood, fax in fire.', icon: '👿', tier: 7 },
  { id: 'dyson-swarm', name: 'Dyson Harvester', baseCost: 1e60, currentCost: 1e60, baseDPS: 8e48, count: 0, description: 'Solar energy for the 1%.', icon: '☀️', tier: 7 },
  { id: 'void-walker', name: 'Void Walker', baseCost: 1e68, currentCost: 1e68, baseDPS: 4e57, count: 0, description: 'Existing where there is nothing.', icon: '🚶', tier: 7 },

  // TIER 8: OMNISCIENCE (The Source Code)
  { id: 'ouroboros', name: 'The Ouroboros', baseCost: 1e80, currentCost: 1e80, baseDPS: 1e70, count: 0, description: 'The end is the beginning.', icon: '🐍', tier: 8 },
  { id: 'matrix-architect', name: 'Simulation Lead', baseCost: 1e95, currentCost: 1e95, baseDPS: 5e85, count: 0, description: 'Coding your suffering in C++.', icon: '🕶️', tier: 8 },
  { id: 'source-code', name: 'The Source Code', baseCost: 1e110, currentCost: 1e110, baseDPS: 9e99, count: 0, description: 'Root access to existence.', icon: '💾', tier: 8 }
];
