
// =========================================================================================
// CONFIGURATION DE LA RÉGIE PUBLICITAIRE
// =========================================================================================

export const AD_CONFIG = {
    GAME_URL: "https://novus-ordo.vercel.app",

    // 'MONETAG' ou 'NONE'
    PROVIDER: 'MONETAG', 

    MONETAG: {
        // Direct Link pour le bouton "Brainwash" (x2 Production)
        DIRECT_LINK_REWARDED: "https://otieu.com/4/10362695",
        
        // Direct Link pour le "Sellout Protocol" (Bannière Propaganda +20%)
        DIRECT_LINK_BANNER: "https://otieu.com/4/10362710",
        
        // Liens de secours et nouveaux liens fournis
        DIRECT_LINK_WELCOME: "https://otieu.com/4/10362695",
        DIRECT_LINK_SKILL_PROPAGANDA: "https://otieu.com/4/10362746",
        DIRECT_LINK_SKILL_INSIDER: "https://otieu.com/4/10362747",
        
        BANNER_ZONE_ID: "10362616",
        BANNER_SCRIPT_URL: "https://nap5k.com/tag.min.js",
    },

    BANNER: {
        ENABLED: true,
        DURATION: 5 * 60 * 1000,    // Le bonus dure 5 minutes
        COOLDOWN: 2 * 60 * 1000,    // Recharge de 2 minutes après la fin du bonus
        CUSTOM_SCRIPT_URL: "//thubanoa.com/1/10362519" 
    },

    REWARDED: {
        ENABLED: true,
        SIMULATION_DURATION: 2000, 
        DURATION_PER_AD: 2 * 60 * 60 * 1000, 
        MAX_STACK: 8 * 60 * 60 * 1000,       
    }
};
