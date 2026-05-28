
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Building, Upgrade, Achievement, Enemy, Ritual } from './types';
import { INITIAL_BUILDINGS, COST_MULTIPLIER, ICEBERG_UPGRADES, HOTLINE_EVENTS, ACHIEVEMENTS, ACTIVE_SKILLS, RANKS, ASSET_SYNERGIES, ENEMY_TIERS, CENSOR_WORDS, WEAPONS, RITUALS } from './constants';
import { GlobeAmericas, TableCells, FloppyDisk, ShareIcon, SpeakerWave, SpeakerXMark } from './components/Icons';
import { ParticleCanvas } from './components/ParticleCanvas';
import { NewsTicker } from './components/NewsTicker';
import { BossModeOverlay, Anomaly, EliteChat, SubliminalFlash, ReverseCaptcha, Hotline, AchievementToast, BuffToast } from './components/Overlays';
import { ControlPanel } from './components/ControlPanel';
import { Dashboard } from './components/Dashboard';
import { PropagandaBanner } from './components/AdSystem';
import { useGameSaveV2 } from './hooks/useGameSave'; 
import { useAchievements } from './hooks/useAchievements';
import { SaveManager } from './components/SaveManager';
import { WelcomeModal } from './components/WelcomeModal';
import { SocialModal } from './components/SocialModal';
import { AD_CONFIG } from './adConfig'; 
import { soundManager } from './components/SoundManager'; 

// --- HELPERS ---
const formatNumber = (num: number): string => {
  if (num === 0) return '0';
  if (num >= 1e63) return (num / 1e63).toFixed(2) + ' Vigintillion';
  if (num >= 1e60) return (num / 1e60).toFixed(2) + ' Novemdecillion';
  if (num >= 1e57) return (num / 1e57).toFixed(2) + ' Octodecillion';
  if (num >= 1e54) return (num / 1e54).toFixed(2) + ' Septendecillion';
  if (num >= 1e51) return (num / 1e51).toFixed(2) + ' Sexdecillion';
  if (num >= 1e48) return (num / 1e48).toFixed(2) + ' Quindecillion';
  if (num >= 1e45) return (num / 1e45).toFixed(2) + ' Quattuordecillion';
  if (num >= 1e42) return (num / 1e42).toFixed(2) + ' Tredecillion';
  if (num >= 1e39) return (num / 1e39).toFixed(2) + ' Duodecillion';
  if (num >= 1e36) return (num / 1e36).toFixed(2) + ' Undecillion';
  if (num >= 1e33) return (num / 1e33).toFixed(2) + ' Decillion';
  if (num >= 1e30) return (num / 1e30).toFixed(2) + ' Nonillion';
  if (num >= 1e27) return (num / 1e27).toFixed(2) + ' Octillion';
  if (num >= 1e24) return (num / 1e24).toFixed(2) + ' Septillion';
  if (num >= 1e21) return (num / 1e21).toFixed(2) + ' Sextillion';
  if (num >= 1e18) return (num / 1e18).toFixed(2) + ' Quintillion';
  if (num >= 1e15) return (num / 1e15).toFixed(2) + ' Quadrillion';
  if (num >= 1e12) return (num / 1e12).toFixed(2) + ' Trillion';
  if (num >= 1e9) return (num / 1e9).toFixed(2) + ' Billion';
  if (num >= 1e6) return (num / 1e6).toFixed(2) + ' Million';
  return Math.floor(num).toLocaleString();
};

const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = (ev: MouseEvent) => {
      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);
  return mousePosition;
};

type Paradigm = 'balanced' | 'austerity' | 'inflation' | 'panic';

const App: React.FC = () => {
  const [totalDebt, setTotalDebt] = useState<number>(0);
  const [lifetimeDebt, setLifetimeDebt] = useState<number>(0); 
  const [manualClicks, setManualClicks] = useState<number>(0);
  const [enemiesKilled, setEnemiesKilled] = useState<number>(0); 
  const [enemiesKilledByType, setEnemiesKilledByType] = useState<Record<string, number>>({});
  const [buildings, setBuildings] = useState<Building[]>(INITIAL_BUILDINGS);
  const [purchasedUpgrades, setPurchasedUpgrades] = useState<string[]>([]);
  const [clickPower] = useState<number>(1);
  const [paradigm, setParadigm] = useState<Paradigm>('balanced');
  const [influence, setInfluence] = useState<number>(0);
  const [activeRituals, setActiveRituals] = useState<Record<string, number>>({});
  const [weaponLevels, setWeaponLevels] = useState<Record<string, number>>({ silencer: 1, bot_swarm: 1, neuralyzator: 1, headline_nuke: 1 });
  const [isHoveringPyramid, setIsHoveringPyramid] = useState(false);
  const [droneHeat, setDroneHeat] = useState(0);
  const [isOverheated, setIsOverheated] = useState(false);
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [selectedWeaponId, setSelectedWeaponId] = useState<string>('silencer');
  const [hoveredEnemyId, setHoveredEnemyId] = useState<number | null>(null);
  const [shockwaves, setShockwaves] = useState<{id: number}[]>([]);
  const [explosions, setExplosions] = useState<{id: number, x: number, y: number, radius: number, color: string}[]>([]);
  const [canvasBurst, setCanvasBurst] = useState<{x: number, y: number, color: string, count: number} | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [floatingTexts, setFloatingTexts] = useState<{id: number, x: number, y: number, text: string, isCrit: boolean, isCensor?: boolean, color?: string}[]>([]);
  const [tension, setTension] = useState(0);
  const [prestigeLevel, setPrestigeLevel] = useState(0);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [tick, setTick] = useState(0);
  const [tempClickBuff, setTempClickBuff] = useState(1);
  const [tempPassiveBuff, setTempPassiveBuff] = useState(1);
  const [tempGlobalBuff, setTempGlobalBuff] = useState(1);
  const [activeBuffName, MapActiveBuffName] = useState<{name: string, val: number} | null>(null);
  const [activeSkills, setActiveSkills] = useState<Record<string, number>>({}); 
  const [skillCooldowns, setSkillCooldowns] = useState<Record<string, number>>({}); 
  const [adBonusEndTime, setAdBonusEndTime] = useState(0);
  const [lastUnlockedAchievement, setLastUnlockedAchievement] = useState<Achievement | null>(null);
  const [isSellMode, setIsSellMode] = useState(false); 

  const [sponsoringEndTime, setSponsoringEndTime] = useState(0);
  const [sponsoringCooldownEndTime, setSponsoringCooldownEndTime] = useState(0);

  // Refs for stable game loop access
  const stateRef = useRef({
    debtPerSecond: 0,
    effectiveClickPower: 0,
    droneUnlocked: false,
    isHoveringPyramid: false,
    isOverheated: false,
    prestigeLevel: 0,
    enemySlowAura: 0,
    mousePos: { x: 0, y: 0 }
  });

  const { isLoaded, offlineEarnings, setOfflineEarnings } = useGameSaveV2(
      totalDebt, lifetimeDebt, manualClicks, enemiesKilled, buildings, purchasedUpgrades, unlockedAchievements, prestigeLevel, {}, weaponLevels, influence, activeRituals,
      setTotalDebt, setLifetimeDebt, setManualClicks, setEnemiesKilled, setBuildings, setPurchasedUpgrades, setUnlockedAchievements, setPrestigeLevel, () => {}, setWeaponLevels, setInfluence, setActiveRituals,
      enemiesKilledByType, setEnemiesKilledByType
  );

  useAchievements(lifetimeDebt, manualClicks, buildings, purchasedUpgrades, unlockedAchievements, setUnlockedAchievements, setLastUnlockedAchievement);

  const mousePos = useMousePosition();

  const currentRank = useMemo(() => {
    return [...RANKS].reverse().find(r => lifetimeDebt >= r.threshold) || RANKS[0];
  }, [lifetimeDebt]);

  const nextRank = useMemo(() => {
    return RANKS.find(r => r.threshold > lifetimeDebt) || null;
  }, [lifetimeDebt]);

  const rankProgress = useMemo(() => {
    if (!nextRank) return 100;
    const currentThreshold = currentRank.threshold;
    const nextThreshold = nextRank.threshold;
    return Math.min(100, Math.max(0, ((lifetimeDebt - currentThreshold) / (nextThreshold - currentThreshold)) * 100));
  }, [lifetimeDebt, currentRank, nextRank]);

  const droneConfig = useMemo(() => ({ unlocked: purchasedUpgrades.includes('drone-unlock') }), [purchasedUpgrades]);

  const ritualEffects = useMemo(() => {
      let ritualGlobalMult = 1; let sacrificeBonus = 1; let clickPowerRitual = 1; let enemySlowAura = 0;
      Object.entries(activeRituals).forEach(([ritualId, level]) => {
          const ritual = RITUALS.find(r => r.id === ritualId);
          if (ritual && level > 0) {
              const totalVal = level * ritual.value;
              if (ritual.id === 'dark_empowerment') clickPowerRitual *= (1 + totalVal);
              else if (ritual.effectType === 'global_mult') ritualGlobalMult *= (1 + totalVal);
              else if (ritual.effectType === 'sacrifice_bonus') sacrificeBonus *= (1 + totalVal);
              else if (ritual.effectType === 'enemy_slow_aura') enemySlowAura += totalVal;
          }
      });
      return { ritualGlobalMult, sacrificeBonus, clickPowerRitual, enemySlowAura };
  }, [activeRituals]);

  const buildingMultipliers = useMemo(() => {
      const mults: Record<string, number> = {};
      buildings.forEach(b => mults[b.id] = 1);
      ICEBERG_UPGRADES.filter(u => purchasedUpgrades.includes(u.id)).forEach(u => {
          if (u.type === 'building' && u.targetId) mults[u.targetId] = (mults[u.targetId] || 1) * u.multiplier;
      });
      return mults;
  }, [purchasedUpgrades, buildings]);

  const truthLeakPenalty = useMemo(() => Math.min(0.9, enemies.filter(e => e.isAttacking).length * 0.1), [enemies]);

  const globalMultiplier = useMemo(() => {
    let mult = 1;
    mult *= (1 + (prestigeLevel * 0.5));
    mult *= tempGlobalBuff * ritualEffects.ritualGlobalMult;
    if (paradigm === 'austerity') mult *= 0.8; if (paradigm === 'inflation') mult *= 1.5; if (paradigm === 'panic') mult *= 0.5; 
    if (Date.now() < sponsoringEndTime) mult *= 1.2;
    if (activeSkills['propaganda'] && activeSkills['propaganda'] > Date.now()) mult *= 2;
    if (adBonusEndTime > Date.now()) mult *= 2.0; 
    mult *= (1 - truthLeakPenalty);
    return Math.max(0.1, mult);
  }, [prestigeLevel, tempGlobalBuff, activeSkills, paradigm, sponsoringEndTime, adBonusEndTime, truthLeakPenalty, ritualEffects]);

  const rawDPS = useMemo(() => buildings.reduce((acc, b) => acc + (b.baseDPS * b.count * (buildingMultipliers[b.id] || 1)), 0), [buildings, buildingMultipliers]);
  const debtPerSecond = rawDPS * globalMultiplier * tempPassiveBuff; 

  const clickMultiplier = useMemo(() => {
    let mult = 1;
    ICEBERG_UPGRADES.filter(u => purchasedUpgrades.includes(u.id) && u.type === 'click').forEach(u => mult *= u.multiplier);
    mult *= ritualEffects.clickPowerRitual; 
    if (Date.now() < sponsoringEndTime) mult *= 1.2;
    if (paradigm === 'panic') mult *= 3.0; if (paradigm === 'austerity') mult *= 0.5; 
    return mult * tempClickBuff;
  }, [purchasedUpgrades, tempClickBuff, paradigm, sponsoringEndTime, ritualEffects]);

  const effectiveClickPower = useMemo(() => {
      let power = clickPower * globalMultiplier * clickMultiplier * (1 + (buildings.reduce((acc, b) => acc + b.count, 0) * 0.01));
      if (activeSkills['insider-trading'] && activeSkills['insider-trading'] > Date.now()) power *= 2;
      return power;
  }, [clickPower, globalMultiplier, clickMultiplier, buildings, activeSkills]);

  // Sync ref for the game loop
  useEffect(() => {
    stateRef.current = {
      debtPerSecond,
      effectiveClickPower,
      droneUnlocked: droneConfig.unlocked,
      isHoveringPyramid,
      isOverheated,
      prestigeLevel,
      enemySlowAura: ritualEffects.enemySlowAura,
      mousePos
    };
  }, [debtPerSecond, effectiveClickPower, droneConfig.unlocked, isHoveringPyramid, isOverheated, prestigeLevel, ritualEffects.enemySlowAura, mousePos]);

  const triggerClick = useCallback((x: number, y: number) => {
    setTotalDebt(d => d + effectiveClickPower);
    setLifetimeDebt(l => l + effectiveClickPower);
    setManualClicks(c => c + 1);
    setCanvasBurst({ x, y, color: '#d4af37', count: 12 });
    setFloatingTexts(prev => [...prev, { id: Date.now(), x, y: y - 30, text: `+${formatNumber(effectiveClickPower)}`, isCrit: false }]);
    setShockwaves(prev => [...prev, { id: Date.now() }]);
    soundManager.playClick();
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 50);
  }, [effectiveClickPower]);

  const handleEnemyClick = useCallback((e: React.MouseEvent, targetEnemy: Enemy) => {
    e.stopPropagation();
    const weapon = WEAPONS.find(w => w.id === selectedWeaponId) || WEAPONS[0];
    const weaponLevel = weaponLevels[selectedWeaponId] || 1;
    const damage = weapon.damage * Math.pow(1.5, weaponLevel - 1);
    const cost = debtPerSecond * weapon.costMult;
    
    if (totalDebt < cost) return;
    setTotalDebt(d => d - cost);
    soundManager.playShoot();

    const effectiveRadius = weapon.radius * Math.pow(1.1, weaponLevel - 1);
    const impactX = targetEnemy.x;
    const impactY = targetEnemy.y;

    setExplosions(ex => [...ex, { id: Date.now(), x: impactX, y: impactY, radius: Math.max(20, effectiveRadius), color: weapon.color }]);

    setEnemies(prevEnemies => {
        let anyDeath = false;
        const newEnemies = prevEnemies.map(en => {
            const dist = Math.sqrt(Math.pow(en.x - impactX, 2) + Math.pow(en.y - impactY, 2));
            if (dist <= effectiveRadius || en.uniqueId === targetEnemy.uniqueId) {
                const newHp = en.currentHp - damage;
                if (newHp <= 0) {
                    anyDeath = true;
                    const tier = ENEMY_TIERS.find(t => t.id === en.tierId) || ENEMY_TIERS[0];
                    const reward = debtPerSecond * tier.rewardMult;
                    setTotalDebt(d => d + reward);
                    setLifetimeDebt(l => l + reward);
                    setEnemiesKilled(k => k + 1);
                    setEnemiesKilledByType(prevKills => ({
                        ...prevKills,
                        [en.tierId]: (prevKills[en.tierId] || 0) + 1
                    }));

                    const screenX = window.innerWidth / 2 + en.x;
                    const screenY = window.innerHeight / 2 + en.y;
                    const randomCensor = CENSOR_WORDS[Math.floor(Math.random() * CENSOR_WORDS.length)];
                    setFloatingTexts(ft => [...ft, 
                        { id: Date.now() + Math.random(), x: screenX, y: screenY - 20, text: `+${formatNumber(reward)}`, isCrit: true, color: '#00ff41' },
                        { id: Date.now() + Math.random(), x: screenX, y: screenY + 20, text: randomCensor, isCrit: false, isCensor: true }
                    ]);
                    setExplosions(ex => [...ex, { id: Date.now() + Math.random(), x: en.x, y: en.y, radius: 30, color: tier.color }]);
                    return null;
                }
                return { ...en, currentHp: newHp };
            }
            return en;
        }).filter(Boolean) as Enemy[];
        if (anyDeath) soundManager.playExplosion();
        return newEnemies;
    });
  }, [selectedWeaponId, weaponLevels, totalDebt, debtPerSecond]);

  const buyBuilding = (id: string) => {
      const bIdx = buildings.findIndex(b => b.id === id);
      const b = buildings[bIdx];
      let cost = b.currentCost;
      if (paradigm === 'austerity') cost *= 0.8;
      if (paradigm === 'inflation') cost *= 1.2;
      if (totalDebt >= cost) {
          setTotalDebt(d => d - cost);
          soundManager.playBuy();
          const newB = [...buildings];
          newB[bIdx].count += 1;
          newB[bIdx].currentCost = Math.floor(b.baseCost * Math.pow(COST_MULTIPLIER, newB[bIdx].count));
          setBuildings(newB);
      }
  };

  const buyUpgrade = (u: Upgrade) => {
      if (totalDebt >= u.cost && !purchasedUpgrades.includes(u.id)) {
          setTotalDebt(d => d - u.cost);
          setPurchasedUpgrades(p => [...p, u.id]);
          soundManager.playUpgrade();
      }
  };

  const activateSkill = (id: string) => {
      const s = ACTIVE_SKILLS.find(s => s.id === id);
      if (!s) return;
      const now = Date.now();
      if (now < (skillCooldowns[id] || 0)) return;
      if (id === 'propaganda') window.open(AD_CONFIG.MONETAG.DIRECT_LINK_SKILL_PROPAGANDA, '_blank');
      else if (id === 'insider-trading') window.open(AD_CONFIG.MONETAG.DIRECT_LINK_SKILL_INSIDER, '_blank');
      setActiveSkills(prev => ({ ...prev, [id]: now + s.duration * 1000 }));
      setSkillCooldowns(prev => ({ ...prev, [id]: now + s.cooldown * 1000 }));
      soundManager.playUpgrade();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const { debtPerSecond, droneUnlocked, isHoveringPyramid, isOverheated, effectiveClickPower, prestigeLevel, enemySlowAura, mousePos } = stateRef.current;

      let extraDebt = debtPerSecond / 10;
      
      // DRONE LOGIC
      if (droneUnlocked && isHoveringPyramid && !isOverheated) {
          const droneYield = effectiveClickPower * 1; // 40% of click power per tick (10 times per sec)
          extraDebt += droneYield;
          
          setDroneHeat(h => {
              const next = h + 1.2; 
              if (next >= 100) setIsOverheated(true);
              return next;
          });

          // Visual feedback for drone (every 4 ticks to avoid spam)
          if (Math.random() > 0.75) {
            setFloatingTexts(prev => [...prev, { 
                id: Date.now() + Math.random(), 
                x: mousePos.x + (Math.random() * 20 - 10), 
                y: mousePos.y - 20, 
                text: `+${formatNumber(droneYield)}`, 
                isCrit: false, 
                color: '#06b6d4' 
            }]);
          }
      } else {
          setDroneHeat(h => {
              const next = Math.max(0, h - 0.7);
              if (isOverheated && next === 0) setIsOverheated(false);
              return next;
          });
      }

      setTotalDebt(d => d + extraDebt);
      setLifetimeDebt(l => l + extraDebt);
      
      setTick(t => {
          const newTick = t + 1;
          setEnemies(prev => {
              const moved = prev.map(en => {
                  const dist = Math.sqrt(en.x * en.x + en.y * en.y);
                  if (dist < 15) return { ...en, isAttacking: true, x: 0, y: 0 };
                  const tier = ENEMY_TIERS.find(t => t.id === en.tierId) || ENEMY_TIERS[0];
                  const slowFactor = 1 - (enemySlowAura || 0);
                  const speed = (tier.speed * slowFactor) / 2.5; 
                  const vx = (en.x / dist) * speed;
                  const vy = (en.y / dist) * speed;
                  return { ...en, x: en.x - vx, y: en.y - vy };
              });
              if (newTick % 30 === 0 && moved.length < 10) {
                  const angle = Math.random() * Math.PI * 2;
                  const radius = 280;
                  let tierIdx = 0;
                  if (lifetimeDebt > 1e40) tierIdx = 3;
                  else if (lifetimeDebt > 1e20) tierIdx = 2;
                  else if (lifetimeDebt > 1e10) tierIdx = 1;
                  const tier = ENEMY_TIERS[tierIdx] || ENEMY_TIERS[0];
                  const level = 1 + Math.floor((enemiesKilledByType[tier.id] || 0) / 100) + prestigeLevel;
                  moved.push({
                      uniqueId: Date.now() + Math.random(),
                      tierId: tier.id,
                      level, x: Math.cos(angle) * radius, y: Math.sin(angle) * radius,
                      currentHp: tier.hp * Math.pow(1.8, level - 1),
                      maxHp: tier.hp * Math.pow(1.8, level - 1),
                      isAttacking: false
                  });
              }
              return moved;
          });
          return newTick;
      });
      
      setFloatingTexts(prev => prev.filter(t => Date.now() - t.id < 1500));
      setExplosions(prev => prev.filter(e => Date.now() - e.id < 800));
      setShockwaves(prev => prev.filter(s => Date.now() - s.id < 600));
    }, 100);
    return () => clearInterval(interval);
  }, [isLoaded]);

  if (!isLoaded) return <div className="min-h-screen bg-black text-[#d4af37] flex items-center justify-center font-mono uppercase tracking-widest">Waking up the simulation...</div>;

  return (
    <div className={`min-h-screen bg-black text-[#e2e8f0] flex flex-col font-mono relative overflow-hidden crt ${isShaking ? 'shake' : ''}`}>
      <ParticleCanvas triggerBurst={canvasBurst} />
      <NewsTicker buildings={buildings} />
      <AchievementToast achievement={lastUnlockedAchievement} />
      {activeBuffName && <BuffToast buff={activeBuffName} />}
      <PropagandaBanner active={Date.now() < sponsoringEndTime} onToggle={() => {}} />
      
      <div className="fixed inset-0 pointer-events-none z-[60]">
          {floatingTexts.map(ft => (
              <div key={ft.id} className={`absolute font-black animate-float-up shadow-sm pointer-events-none whitespace-nowrap transition-all ${ft.isCensor ? 'bg-red-600 text-black px-2 py-0.5 text-sm uppercase' : ft.isCrit ? 'text-2xl scale-125' : 'text-lg'}`} style={{ left: ft.x, top: ft.y, color: ft.isCensor ? 'black' : (ft.color || '#d4af37'), textShadow: ft.isCrit ? '0 0 10px rgba(0,255,65,0.5)' : 'none' }}>
                  {ft.text}
              </div>
          ))}
      </div>

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Dashboard 
            totalDebt={totalDebt} 
            lifetimeDebt={lifetimeDebt} 
            debtPerSecond={debtPerSecond} 
            globalMultiplier={globalMultiplier} 
            truthLeakPenalty={truthLeakPenalty} 
            adBonusEndTime={adBonusEndTime} 
            handleAdWatch={() => setAdBonusEndTime(Date.now() + AD_CONFIG.REWARDED.DURATION_PER_AD)} 
            sponsoringEndTime={sponsoringEndTime}
            sponsoringCooldownEndTime={sponsoringCooldownEndTime}
            handleSelloutActivation={() => {
                const now = Date.now();
                setSponsoringEndTime(now + AD_CONFIG.BANNER.DURATION);
                setSponsoringCooldownEndTime(now + AD_CONFIG.BANNER.DURATION + AD_CONFIG.BANNER.COOLDOWN);
            }}
            currentRank={currentRank} 
            nextRank={nextRank} 
            rankProgress={rankProgress} 
            tempClickBuff={tempClickBuff} 
            tempPassiveBuff={tempPassiveBuff} 
            tempGlobalBuff={tempGlobalBuff} 
            activeSkills={activeSkills} 
            skillCooldowns={skillCooldowns} 
            activateSkill={activateSkill} 
            buildings={buildings} 
            enemies={enemies} 
            tick={tick} 
            tension={tension} 
            shockwaves={shockwaves} 
            droneConfig={droneConfig} 
            droneHeat={droneHeat} 
            isOverheated={isOverheated} 
            isHoveringPyramid={isHoveringPyramid} 
            setIsHoveringPyramid={setIsHoveringPyramid} 
            handleManualClick={(e: React.MouseEvent) => triggerClick(e.clientX, e.clientY)} 
            handleEnemyClick={handleEnemyClick} 
            getTilt={() => `rotateX(${-( (mousePos.y-(window.innerHeight/2)) /(window.innerHeight/2))*15}deg) rotateY(${((mousePos.x-(window.innerWidth/2)) /(window.innerWidth/2))*15}deg)`} 
            explosions={explosions} 
            setHoveredEnemyId={setHoveredEnemyId} 
            selectedWeaponId={selectedWeaponId} 
            setSelectedWeaponId={setSelectedWeaponId} 
            paradigm={paradigm} 
            setParadigm={(p: any) => setParadigm(p)} 
            isSellMode={isSellMode} 
            setIsSellMode={setIsSellMode} 
            handlePrestige={() => {
                if (totalDebt >= 1e9) {
                    setPrestigeLevel(p => p + 1); setTotalDebt(0); setBuildings(INITIAL_BUILDINGS); setPurchasedUpgrades([]);
                }
            }} 
            clickPowerValue={effectiveClickPower} 
        />
        <ControlPanel 
            buildings={buildings} purchasedUpgrades={purchasedUpgrades} unlockedAchievements={unlockedAchievements} totalDebt={totalDebt} paradigm={paradigm} 
            globalMultiplier={globalMultiplier} buildingMultipliers={buildingMultipliers} isSellMode={isSellMode} 
            buyBuilding={buyBuilding} buyUpgrade={buyUpgrade} lifetimeDebt={lifetimeDebt} debtPerSecond={debtPerSecond} manualClicks={manualClicks} 
            prestigeLevel={prestigeLevel} enemiesKilled={enemiesKilled} weaponLevels={weaponLevels} buyWeaponUpgrade={(id) => {
                const w = WEAPONS.find(x => x.id === id); if(!w) return;
                const cost = Math.floor(w.baseUpgradeCost * Math.pow(2.5, (weaponLevels[id]||1) - 1));
                if(totalDebt >= cost) { setTotalDebt(d => d - cost); setWeaponLevels(prev => ({...prev, [id]: (prev[id]||1) + 1})); }
            }} 
            influence={influence} activeRituals={activeRituals} 
            performSacrifice={(id) => {
                const b = buildings.find(x => x.id === id); if(!b || b.count === 0) return;
                const gain = Math.floor(b.count * b.tier * 0.5 * ritualEffects.sacrificeBonus);
                setInfluence(i => i + gain); setBuildings(buildings.map(x => x.id === id ? {...x, count: 0, currentCost: x.baseCost} : x));
            }} 
            buyRitual={(id) => {
                const r = RITUALS.find(x => x.id === id); if(!r) return;
                const lvl = activeRituals[id] || 0; const cost = Math.floor(r.cost * Math.pow(1.5, lvl));
                if(influence >= cost && lvl < r.maxLevel) { setInfluence(i => i - cost); setActiveRituals(prev => ({...prev, [id]: lvl + 1})); }
            }} 
            sacrificeBonusMult={ritualEffects.sacrificeBonus} 
        />
      </main>
      <footer className="relative z-10 p-2 text-center border-t border-[#1a3320] bg-[#020202]"><p className="text-[10px] text-[#333] uppercase tracking-[0.5em] serif-font">Novus Ordo Seclorum &bull; {new Date().getFullYear()}</p></footer>

      <style>{`
        @keyframes float-up {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(-100px); opacity: 0; }
        }
        .animate-float-up {
            animation: float-up 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
