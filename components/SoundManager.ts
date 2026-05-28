
class SoundManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.25; // Volume global réduit pour la discrétion

  constructor() {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    } catch (e) {
      console.error("Web Audio API not supported");
    }
  }

  private getCtx() {
    if (!this.ctx) return null;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  // --- SOUND GENERATORS ---

  // Son de clic : Très court, grave, comme un switch mécanique de qualité ou un battement de coeur lointain
  playClick() {
    if (this.isMuted) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Onde sinusoïdale pure (douce)
    osc.type = 'sine';
    // Pitch très grave et subtil
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(50, t + 0.1);

    // Filtre pour étouffer le son (Plus sourd)
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, t);

    // Enveloppe très courte
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(this.volume * 0.8, t + 0.01); // Attaque douce
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(t + 0.1);
  }

  // Son d'achat : Un accord doux et vaporeux, pas une caisse enregistreuse agressive
  playBuy() {
    if (this.isMuted) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const t = ctx.currentTime;
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = 'lowpass';
    filter.frequency.value = 800; // Son feutré

    gain.connect(filter);
    filter.connect(ctx.destination);
    
    // Accord mineur subtil (plus mystérieux/classe)
    const freqs = [329.63, 440.00]; // E4, A4 (partie de A Minor)

    freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        
        osc.connect(gain);
        
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(this.volume * 0.3, t + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
        
        osc.start(t + i * 0.02); // Léger décalage pour l'effet "strum"
        osc.stop(t + 0.4);
    });
  }

  // Son de vente/sacrifice : Une basse profonde qui "aspire" le son
  playSell() {
    if (this.isMuted) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle'; // Un peu plus de texture que sine, mais filtrée
    osc.frequency.setValueAtTime(100, t);
    osc.frequency.exponentialRampToValueAtTime(30, t + 0.3); // Chute grave

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, t); // Très étouffé

    gain.gain.setValueAtTime(this.volume * 0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(t + 0.3);
  }

  // Son de tir : Un "thwip" étouffé (style silencieux)
  playShoot() {
    if (this.isMuted) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const t = ctx.currentTime;
    
    // Création de bruit blanc
    const bufferSize = ctx.sampleRate * 0.1; // 0.1 sec
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Filtre passe-bas dynamique pour l'effet "silencieux"
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.exponentialRampToValueAtTime(100, t + 0.1);

    gain.gain.setValueAtTime(this.volume * 0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  }

  // Son d'explosion : Un grondement lointain et sourd (Cinématique)
  playExplosion() {
    if (this.isMuted) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const t = ctx.currentTime;
    
    // Bruit rose/brun simulé (plus grave que le bruit blanc)
    const bufferSize = ctx.sampleRate * 0.8;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Simple brownian noise approx
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5; 
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Filtre très bas pour ne garder que les basses fréquences (le "Rumble")
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, t);
    filter.frequency.linearRampToValueAtTime(50, t + 0.6);

    gain.gain.setValueAtTime(this.volume * 0.8, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  }

  // Succès : Une nappe éthérée ("Pad") plutôt qu'un bip
  playAchievement() {
    if (this.isMuted) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const t = ctx.currentTime;
    const gain = ctx.createGain();
    gain.connect(ctx.destination);
    
    // Accord majeur riche et grave avec Sine waves
    // C3, E3, G3, B3 (C Major 7 - Jazzy/Classy)
    [130.81, 164.81, 196.00, 246.94].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.value = freq;
        
        osc.connect(oscGain);
        oscGain.connect(gain);

        // Attaque lente (Slow attack) = son "chaud"
        oscGain.gain.setValueAtTime(0, t);
        oscGain.gain.linearRampToValueAtTime(this.volume * 0.15, t + 0.5); 
        oscGain.gain.exponentialRampToValueAtTime(0.001, t + 2.0); // Longue queue (Release)

        osc.start(t);
        osc.stop(t + 2.0);
    });
  }
  
  // Upgrade : Un "Wooosh" inversé subtil ou une montée douce
  playUpgrade() {
      if (this.isMuted) return;
      const ctx = this.getCtx();
      if (!ctx) return;
      
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(110, t);
      osc.frequency.exponentialRampToValueAtTime(220, t + 0.4); // Montée d'une octave lente
      
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(200, t);
      filter.frequency.linearRampToValueAtTime(600, t + 0.4); // Le filtre s'ouvre doucement
      
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(this.volume * 0.4, t + 0.2);
      gain.gain.linearRampToValueAtTime(0, t + 0.4);
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(t + 0.4);
  }
}

export const soundManager = new SoundManager();
