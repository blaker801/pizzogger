"use strict";

class AudioManager {
  constructor() {
    this.audioContext = null;
    this.sounds = {};
    this.initialized = false;
    this.masterVolume = 0.5;
    this.sfxVolume = 0.7;
    this.musicVolume = 0.3;
    this.setupInitializationTriggers();
  }

  setupInitializationTriggers() {
    // Initialize audio context on first user interaction (browser policy)
    const initAudio = () => {
      if (!this.initialized) {
        this.initialize();
        document.removeEventListener("click", initAudio);
        document.removeEventListener("keydown", initAudio);
        window.removeEventListener("touchstart", initAudio);
      }
    };

    document.addEventListener("click", initAudio);
    document.addEventListener("keydown", initAudio);
    window.addEventListener("touchstart", initAudio);
  }

  initialize() {
    if (this.initialized) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioContext();
      this.initialized = true;

      // Resume context if suspended (some browsers)
      if (this.audioContext.state === "suspended") {
        this.audioContext.resume();
      }
    } catch (error) {
      console.warn("Web Audio API not available:", error);
    }
  }

  // Play a sound effect by name
  playSound(name, volume = 1.0) {
    if (!this.initialized || !this.sounds[name]) return;

    const sound = this.sounds[name];
    const source = this.audioContext.createBufferSource();
    const gain = this.audioContext.createGain();

    source.buffer = sound;
    gain.gain.value = volume * this.sfxVolume * this.masterVolume;

    source.connect(gain);
    gain.connect(this.audioContext.destination);
    source.start(0);
  }

  // Generate collision sound (beep)
  playCollisionSound() {
    if (!this.initialized) return;

    const now = this.audioContext.currentTime;
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.frequency.value = 800; // High pitch beep
    osc.type = "sine";

    gain.gain.setValueAtTime(1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  // Generate success/complete sound
  playCompleteSound() {
    if (!this.initialized) return;

    const now = this.audioContext.currentTime;
    const notes = [880, 1100, 1320]; // Musical notes

    notes.forEach((freq, i) => {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.frequency.value = freq;
      osc.type = "sine";

      const startTime = now + i * 0.1;
      gain.gain.setValueAtTime(0.3, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.15);

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.15);
    });
  }

  // Generate game over sound
  playGameOverSound() {
    if (!this.initialized) return;

    const now = this.audioContext.currentTime;
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.frequency.setValueAtTime(400, now);
    osc.frequency.linearRampToValueAtTime(200, now + 0.5);
    osc.type = "sine";

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.start(now);
    osc.stop(now + 0.5);
  }

  // Set master volume (0.0 to 1.0)
  setMasterVolume(volume) {
    this.masterVolume = MathUtils.clamp(volume, 0, 1);
  }

  // Set SFX volume
  setSFXVolume(volume) {
    this.sfxVolume = MathUtils.clamp(volume, 0, 1);
  }

  // Set music volume
  setMusicVolume(volume) {
    this.musicVolume = MathUtils.clamp(volume, 0, 1);
  }
}

const audioManager = new AudioManager();
