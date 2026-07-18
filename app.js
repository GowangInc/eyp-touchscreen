window.isGitHubPages = location.hostname === 'gowanginc.github.io';

  // ===================================
  // SOUND EFFECTS GENERATOR (Web Audio API)
  // ===================================
  class SoundFX {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.compressor = null;
      this.animalSounds = {
        dog: new Audio("assets/sounds/dog.wav"),
        cat: new Audio("assets/sounds/cat.wav"),
        frog: new Audio("assets/sounds/frog.oga"),
        bird: new Audio("assets/sounds/bird.wav"),
        monkey: new Audio("assets/sounds/monkey.ogg"),
        cow: new Audio("assets/sounds/cow.wav"),
      };
      Object.values(this.animalSounds).forEach(audio => {
        audio.preload = "auto";
        audio.volume = 0.9;
      });
    }
    init() {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.85;
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -18;
        this.compressor.knee.value = 6;
        this.compressor.ratio.value = 6;
        this.compressor.attack.value = 0.005;
        this.compressor.release.value = 0.1;
        this.masterGain.connect(this.compressor);
        this.compressor.connect(this.ctx.destination);
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }
    destination() {
      this.init();
      return this.masterGain || this.ctx?.destination;
    }
    playChime() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.25);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.connect(gain);
      gain.connect(this.destination());
      osc.start(now);
      osc.stop(now + 0.25);
    }
    playCelebration() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.12, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.4);
        osc.connect(gain);
        gain.connect(this.destination());
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.41);
      });
    }
    playBuzzer() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.linearRampToValueAtTime(70, now + 0.45);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      osc.connect(gain);
      gain.connect(this.destination());
      osc.start(now);
      osc.stop(now + 0.45);
    }
    playRandomError() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const errors = [
        // low sawtooth drop
        { type: 'sawtooth', freq: 120, ramp: 70, dur: 0.4, vol: 0.18 },
        // short square buzz
        { type: 'square', freq: 200, ramp: 180, dur: 0.25, vol: 0.12 },
        // mid sawtooth
        { type: 'sawtooth', freq: 300, ramp: 250, dur: 0.3, vol: 0.14 },
        // low triangle drone
        { type: 'triangle', freq: 90, ramp: 85, dur: 0.5, vol: 0.15 },
        // two-tone descending
        { type: 'sawtooth', freq: 180, ramp: 100, dur: 0.35, vol: 0.16 },
      ];
      const e = errors[Math.floor(Math.random() * errors.length)];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = e.type;
      osc.frequency.setValueAtTime(e.freq, now);
      osc.frequency.linearRampToValueAtTime(e.ramp, now + e.dur);
      gain.gain.setValueAtTime(e.vol, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + e.dur);
      osc.connect(gain);
      gain.connect(this.destination());
      osc.start(now);
      osc.stop(now + e.dur + 0.01);
    }
    playTick() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, now); // D5
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      osc.connect(gain);
      gain.connect(this.destination());
      osc.start(now);
      osc.stop(now + 0.08);
    }
    playWin() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.1);
        gain.gain.setValueAtTime(0.15, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.1 + 0.25);
        osc.connect(gain);
        gain.connect(this.destination());
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.25);
      });
    }
    playAnimal(type) {
      const audio = this.animalSounds[type];
      if (!audio) { this.playSyntheticAnimal(type); return; }
      
      // Stop and reset all other animal sounds
      Object.values(this.animalSounds).forEach(other => {
        if (other.stopTimeout) {
          clearTimeout(other.stopTimeout);
          other.stopTimeout = null;
        }
        other.pause();
        other.currentTime = 0;
      });

      audio.currentTime = 0;
      audio.play().catch(error => {
        console.warn("Animal sound failed", type, error);
      });

      // Limit to 5 seconds
      audio.stopTimeout = setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
        audio.stopTimeout = null;
      }, 5000);
    }
    playSyntheticAnimal(type) {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const settings = {
        sheep: { notes: [620, 520], type: 'sawtooth', duration: .28 },
        lion: { notes: [120, 92, 76], type: 'sawtooth', duration: .5 },
        elephant: { notes: [100, 125], type: 'sine', duration: .55 },
        duck: { notes: [720, 820, 700], type: 'square', duration: .14 }
      }[type];
      if (!settings) return;
      settings.notes.forEach((freq, index) => {
        const start = now + index * (settings.duration * .75);
        const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
        osc.type = settings.type; osc.frequency.setValueAtTime(freq, start);
        osc.frequency.exponentialRampToValueAtTime(Math.max(45, freq * .74), start + settings.duration);
        gain.gain.setValueAtTime(type === 'lion' ? .18 : .12, start);
        gain.gain.exponentialRampToValueAtTime(.01, start + settings.duration);
        osc.connect(gain); gain.connect(this.destination()); osc.start(start); osc.stop(start + settings.duration);
      });
    }
    playColorTone(color) {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const freq = COLOR_TONES[color]?.freq ?? 440;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
      osc.connect(gain);
      gain.connect(this.destination());
      osc.start(now);
      osc.stop(now + 0.18);
    }
    playTrainSound(type) {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (type === 'clap') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1000, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        osc.connect(gain);
        gain.connect(this.destination());
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'stomp') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(90, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.15);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.connect(gain);
        gain.connect(this.destination());
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'spin') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(600, now + 0.2);
        osc.frequency.linearRampToValueAtTime(300, now + 0.4);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.connect(gain);
        gain.connect(this.destination());
        osc.start(now);
        osc.stop(now + 0.4);
      }
    }
    playWeather(key) {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (key === 'sun') {
        this.playChime();
      } else if (key === 'cloud') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(196, now + 0.35);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.connect(gain);
        gain.connect(this.destination());
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (key === 'rain') {
        const buffer = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.35), this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const source = this.ctx.createBufferSource();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        source.buffer = buffer;
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1200, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.destination());
        source.start(now);
      } else if (key === 'snow') {
        [880, 1174.66, 1318.51].forEach((freq, idx) => {
          const start = now + idx * 0.1;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.08, start);
          gain.gain.exponentialRampToValueAtTime(0.01, start + 0.22);
          osc.connect(gain);
          gain.connect(this.destination());
          osc.start(start);
          osc.stop(start + 0.22);
        });
      }
    }
    playInstrument(key) {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (key === 'drum') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(48, now + 0.45);
        gain.gain.setValueAtTime(0.58, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        osc.connect(gain);
        gain.connect(this.destination());
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (key === 'bell') {
        [880, 1320].forEach(freq => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.16, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
          osc.connect(gain);
          gain.connect(this.destination());
          osc.start(now);
          osc.stop(now + 0.6);
        });
      } else if (key === 'shaker') {
        for (let burst = 0; burst < 4; burst++) {
          const start = now + burst * 0.07;
          const buffer = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.05), this.ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
          const source = this.ctx.createBufferSource();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();
          source.buffer = buffer;
          filter.type = 'highpass';
          filter.frequency.setValueAtTime(2500, start);
          gain.gain.setValueAtTime(0.14, start);
          gain.gain.exponentialRampToValueAtTime(0.01, start + 0.05);
          source.connect(filter);
          filter.connect(gain);
          gain.connect(this.destination());
          source.start(start);
        }
      } else if (key === 'trumpet') {
        [392, 523.25, 659.25].forEach((freq, idx) => {
          const start = now + idx * 0.12;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.12, start);
          gain.gain.exponentialRampToValueAtTime(0.01, start + 0.12);
          osc.connect(gain);
          gain.connect(this.destination());
          osc.start(start);
          osc.stop(start + 0.12);
        });
      } else if (key === 'piano') {
        const chord = [261.63, 329.63, 392.00, 523.25]; // C major chord
        chord.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.005, now + 1.2);
          osc.connect(gain);
          gain.connect(this.destination());
          osc.start(now);
          osc.stop(now + 1.2);
        });
      } else if (key === 'guitar') {
        const notes = [196.00, 246.94, 293.66]; // G3, B3, D4 pluck
        notes.forEach((freq, idx) => {
          const t = now + idx * 0.08;
          const osc = this.ctx.createOscillator();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, t);
          
          filter.type = 'lowpass';
          filter.Q.setValueAtTime(8, t);
          filter.frequency.setValueAtTime(1000, t);
          filter.frequency.exponentialRampToValueAtTime(100, t + 0.8);
          
          gain.gain.setValueAtTime(0.18, t);
          gain.gain.exponentialRampToValueAtTime(0.005, t + 0.8);
          
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.destination());
          osc.start(t);
          osc.stop(t + 0.8);
        });
      } else if (key === 'violin') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(440, now); // A4
        
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.value = 6; // 6 Hz vibrato
        lfoGain.gain.value = 8; // pitch depth
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.16, now + 0.15); // soft attack
        gain.gain.setValueAtTime(0.16, now + 0.6);
        gain.gain.exponentialRampToValueAtTime(0.005, now + 1.0); // decay
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        osc.connect(gain);
        gain.connect(this.destination());
        
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + 1.0);
        osc.stop(now + 1.0);
      } else if (key === 'flute') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now); // D5
        
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.value = 5; // 5 Hz vibrato
        lfoGain.gain.value = 5; // pitch depth
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.1);
        gain.gain.setValueAtTime(0.14, now + 0.6);
        gain.gain.exponentialRampToValueAtTime(0.005, now + 0.9);
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        osc.connect(gain);
        gain.connect(this.destination());
        
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + 0.9);
        osc.stop(now + 0.9);
      }
    }
    
    playTone(freq, duration = 0.6) {
      this.playPianoVoice('piano', freq, duration);
    }

    playPianoVoice(voice, freq, duration = 0.6) {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const dest = this.destination();
      if (voice === 'xylophone') {
        // bright mallet tone: triangle + quick attack/decay
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.005, now + duration * 0.55);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + duration * 0.6 + 0.05);
      } else if (voice === 'harmonica') {
        // reedy tone: sawtooth with mild vibrato and lowpass
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        filter.type = 'lowpass';
        filter.frequency.value = 1800;
        filter.Q.value = 3;
        lfo.frequency.value = 6;
        lfoGain.gain.value = 8;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.005, now + duration);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + duration);
        osc.stop(now + duration);
      } else if (voice === 'saxophone') {
        // brassy reed: square with filtered envelope and slight growl
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, now);
        filter.frequency.exponentialRampToValueAtTime(700, now + duration);
        filter.Q.value = 4;
        lfo.frequency.value = 4;
        lfoGain.gain.value = 12;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.2, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.005, now + duration);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + duration);
        osc.stop(now + duration);
      } else if (voice === 'kazoo') {
        // buzzing membrane: sawtooth with fast vibrato and nasal filter
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        filter.type = 'bandpass';
        filter.frequency.value = 1200;
        filter.Q.value = 2;
        lfo.frequency.value = 18;
        lfoGain.gain.value = 35;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.2, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.005, now + duration * 0.7);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + duration * 0.75);
        osc.stop(now + duration * 0.75);
      } else if (voice === 'accordion') {
        // bellows reed: two detuned sawtooths through a mild lowpass
        const detune = [-5, 5];
        detune.forEach((cents, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const filter = this.ctx.createBiquadFilter();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now);
          osc.detune.value = cents;
          filter.type = 'lowpass';
          filter.frequency.value = 1600;
          filter.Q.value = 2;
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.11, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.005, now + duration);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(dest);
          osc.start(now);
          osc.stop(now + duration);
        });
      } else {
        // default piano: triangle with quick attack and natural decay
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.005, now + duration);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + duration);
      }
    }
    
    playVehicle(key) {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (key === 'train') {
        const frequencies = [600, 650];
        frequencies.forEach(freq => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const lfo = this.ctx.createOscillator();
          const lfoGain = this.ctx.createGain();
          
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now);
          
          lfo.frequency.value = 8;
          lfoGain.gain.value = 10;
          
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.12, now + 0.1);
          gain.gain.setValueAtTime(0.12, now + 0.9);
          gain.gain.exponentialRampToValueAtTime(0.005, now + 1.2);
          
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);
          osc.connect(gain);
          gain.connect(this.destination());
          
          lfo.start(now);
          osc.start(now);
          lfo.stop(now + 1.2);
          osc.stop(now + 1.2);
        });
      } else if (key === 'car') {
        const frequencies = [400, 440];
        const pulses = [0, 0.35];
        pulses.forEach(startOffset => {
          const t = now + startOffset;
          frequencies.forEach(freq => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t);
            
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.15, t + 0.03);
            gain.gain.setValueAtTime(0.15, t + 0.22);
            gain.gain.exponentialRampToValueAtTime(0.005, t + 0.26);
            
            osc.connect(gain);
            gain.connect(this.destination());
            
            osc.start(t);
            osc.stop(t + 0.26);
          });
        });
      } else if (key === 'fire-truck') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(650, now);
        
        osc.frequency.linearRampToValueAtTime(950, now + 0.4);
        osc.frequency.linearRampToValueAtTime(650, now + 0.8);
        osc.frequency.linearRampToValueAtTime(950, now + 1.2);
        osc.frequency.linearRampToValueAtTime(650, now + 1.6);
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.05);
        gain.gain.setValueAtTime(0.18, now + 1.55);
        gain.gain.exponentialRampToValueAtTime(0.005, now + 1.7);
        
        osc.connect(gain);
        gain.connect(this.destination());
        
        osc.start(now);
        osc.stop(now + 1.7);
      } else if (key === 'helicopter') {
        for (let thud = 0; thud < 10; thud++) {
          const t = now + thud * 0.18;
          const buffer = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.08), this.ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
          
          const source = this.ctx.createBufferSource();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();
          
          source.buffer = buffer;
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(250, t);
          
          gain.gain.setValueAtTime(0.3, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);
          
          source.connect(filter);
          filter.connect(gain);
          gain.connect(this.destination());
          
          source.start(t);
        }
      } else if (key === 'rocket') {
        const buffer = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 1.8), this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        
        const source = this.ctx.createBufferSource();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        
        source.buffer = buffer;
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(100, now);
        filter.frequency.linearRampToValueAtTime(180, now + 1.8);
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.4, now + 0.4);
        gain.gain.setValueAtTime(0.4, now + 1.4);
        gain.gain.exponentialRampToValueAtTime(0.005, now + 1.8);
        
        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.destination());
        
        source.start(now);
      } else if (key === 'boat') {
        const frequencies = [100, 115];
        frequencies.forEach(freq => {
          const osc = this.ctx.createOscillator();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();
          
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now);
          
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(300, now);
          
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.1);
          gain.gain.setValueAtTime(0.2, now + 1.2);
          gain.gain.exponentialRampToValueAtTime(0.005, now + 1.5);
          
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.destination());
          
          osc.start(now);
          osc.stop(now + 1.5);
        });
      }
    }
    
    playPop(scale = 1.0) {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      
      const rand = 0.92 + Math.random() * 0.16;
      const pitchFactor = (1.0 / scale) * rand;
      const duration = (0.075 + Math.random() * 0.025) * Math.min(1.35, scale);
      
      const triggerSinglePop = (time, volScale = 1.0) => {
        const buffer = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * duration), this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        
        const source = this.ctx.createBufferSource();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        
        source.buffer = buffer;
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(Math.min(3000, 1000 * pitchFactor), time);
        filter.Q.setValueAtTime(4, time);
        
        gain.gain.setValueAtTime(0.36 * volScale, time);
        gain.gain.exponentialRampToValueAtTime(0.005, time + duration);
        
        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.destination());
        
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(205 * pitchFactor, time);
        osc.frequency.exponentialRampToValueAtTime(Math.max(24, 42 * pitchFactor), time + duration);
        
        oscGain.gain.setValueAtTime(0.48 * volScale, time);
        oscGain.gain.exponentialRampToValueAtTime(0.005, time + duration);
        
        osc.connect(oscGain);
        oscGain.connect(this.destination());
        
        source.start(time);
        osc.start(time);
        osc.stop(time + duration);
      };
      
      triggerSinglePop(now, 1.0);
      
      const echoDelay = 0.05 + Math.random() * 0.03;
      triggerSinglePop(now + echoDelay, 0.33);

      // A tiny bright sparkle makes the impact easier to hear in a busy room.
      const sparkle = this.ctx.createOscillator();
      const sparkleGain = this.ctx.createGain();
      sparkle.type = 'triangle';
      sparkle.frequency.setValueAtTime(1250 * pitchFactor, now + 0.015);
      sparkle.frequency.exponentialRampToValueAtTime(520 * pitchFactor, now + 0.16);
      sparkleGain.gain.setValueAtTime(0.001, now);
      sparkleGain.gain.linearRampToValueAtTime(0.13, now + 0.015);
      sparkleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      sparkle.connect(sparkleGain);
      sparkleGain.connect(this.destination());
      sparkle.start(now);
      sparkle.stop(now + 0.19);
    }
    
    playGoldenPop(scale = 1.0) {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      
      this.playPop(scale * 1.35);
      
      const chord = [659.25, 783.99, 987.77, 1174.66, 1479.98];
      chord.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.035);
        
        gain.gain.setValueAtTime(0.14, now + idx * 0.035);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.48);
        
        osc.connect(gain);
        gain.connect(this.destination());
        
        osc.start(now + idx * 0.035);
        osc.stop(now + idx * 0.035 + 0.49);
      });
    }
  }

  const sfx = new SoundFX();
  window.sfx = sfx;

  // ===================================
  // TAB NAVIGATION
  // ===================================
  function switchTab(tabId) {
    sfx.init();
    sfx.playTick();
    
    // Stop any piano playback whenever leaving the piano tab (or any tab)
    if (typeof stopPianoSong === 'function') stopPianoSong();
    if (tabId !== 'sing' && typeof stopSingAlong === 'function') stopSingAlong();
    if (tabId !== 'sing' && typeof stopSingVocalVideo === 'function') stopSingVocalVideo();
    if (tabId !== 'musicgames' && typeof stopMusicGames === 'function') stopMusicGames();
    if (tabId !== 'beats' && typeof stopBeatLoop === 'function') stopBeatLoop();
    if (tabId !== 'videoband' && typeof stopVideoBand === 'function') stopVideoBand();
    
    // Deactivate all tabs & views
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
      btn.setAttribute('tabindex', '-1');
    });
    document.querySelectorAll('.tab-view').forEach(view => view.classList.remove('active'));
    document.querySelectorAll('.control-content').forEach(ctrl => ctrl.style.display = 'none');
    
    // Activate clicked tab
    const btn = document.querySelector(`[onclick="switchTab('${tabId}')"]`);
    if (btn) {
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      btn.setAttribute('tabindex', '0');
    }
    
    const view = document.getElementById(`view-${tabId}`);
    if (view) view.classList.add('active');
    
    const ctrl = document.getElementById(`control-${tabId}`);
    if (ctrl) ctrl.style.display = 'flex';

    const status = document.getElementById('activity-status');
    if (status && btn) status.textContent = `${btn.textContent.trim()} activity selected.`;
    if (btn) document.getElementById('activity-menu-label').textContent = btn.textContent.trim();
    document.getElementById('activity-header')?.classList.remove('menu-open');
    document.getElementById('activity-menu-toggle')?.setAttribute('aria-expanded', 'false');

    clearAllIntervals();
    if (tabId === 'robot') startRotation();
    if (tabId === 'train') startPatternTimer();
    if (tabId === 'piano' && typeof initPiano === 'function') initPiano();
    if (tabId === 'memory' && typeof initMemoryGame === 'function') initMemoryGame();
    if (tabId === 'sing' && typeof initMusicTime === 'function') initMusicTime();
    if (tabId === 'musicgames' && typeof initMusicGames === 'function') initMusicGames();
    if (tabId === 'beats' && typeof initBeatBuilder === 'function') initBeatBuilder();
    if (tabId === 'actions' && typeof initActionDice === 'function') initActionDice();
    if (tabId === 'videoband' && typeof initVideoBand === 'function') initVideoBand();
  }

  function clearAllIntervals() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (patternTimerInterval) {
      clearInterval(patternTimerInterval);
      patternTimerInterval = null;
    }
    Object.values(teams).forEach(team => {
      if (team.interval) {
        clearInterval(team.interval);
        team.interval = null;
      }
      team.running = false;
    });
    if (rotationOverlayTimeout) {
      clearTimeout(rotationOverlayTimeout);
      rotationOverlayTimeout = null;
    }

    // Stop and reset all animal sounds when switching tabs/clearing
    if (sfx && sfx.animalSounds) {
      Object.values(sfx.animalSounds).forEach(audio => {
        if (audio.stopTimeout) {
          clearTimeout(audio.stopTimeout);
          audio.stopTimeout = null;
        }
        audio.pause();
        audio.currentTime = 0;
      });
    }
  }

  function toggleActivityMenu() {
    const header = document.getElementById('activity-header');
    const toggle = document.getElementById('activity-menu-toggle');
    if (!header || !toggle) return;
    const isOpen = header.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  }
  window.toggleActivityMenu = toggleActivityMenu;

  // ===================================
  // TAB 1: TWO-TEAM ROBOT RACE GAME
  // ===================================
  const ROUND_SECONDS = 60;
  const STEP_MS = 1000;
  const ROTATION_OVERLAY_MS = 3000;
  const TEAM_META = {
    1: { color: "🔵", label: "TEAM 1", css: "team1" },
    2: { color: "🔴", label: "TEAM 2", css: "team2" }
  };
  const GRID_LEVELS = [
    { size: 2, label: "2×2 · Warm-up",   obstacles: [] },
    { size: 3, label: "3×3 · Easy",       obstacles: [{x:0,y:1,type:"rock"}] },
    { size: 3, label: "3×3 · Detour",     obstacles: [{x:0,y:1,type:"water"},{x:2,y:1,type:"tree"}] },
    { size: 4, label: "4×4 · Zigzag",     obstacles: [{x:2,y:0,type:"rock"},{x:2,y:2,type:"tree"}] },
    { size: 4, label: "4×4 · Corridor",   obstacles: [{x:0,y:1,type:"water"},{x:1,y:2,type:"rock"},{x:3,y:2,type:"tree"}] },
    { size: 5, label: "5×5 · Spiral",     obstacles: [{x:2,y:0,type:"rock"},{x:4,y:1,type:"tree"},{x:1,y:2,type:"water"},{x:3,y:3,type:"rock"}] },
    { size: 5, label: "5×5 · Maze",       obstacles: [{x:0,y:1,type:"tree"},{x:1,y:2,type:"rock"},{x:3,y:0,type:"water"},{x:4,y:3,type:"tree"},{x:2,y:4,type:"rock"}] },
    { size: 6, label: "6×6 · Challenge",  obstacles: [{x:0,y:2,type:"rock"},{x:1,y:4,type:"tree"},{x:2,y:1,type:"water"},{x:3,y:3,type:"rock"},{x:4,y:0,type:"water"},{x:4,y:5,type:"tree"}] }
  ];
  let currentGridLevel = 0;
  let gridSize = () => GRID_LEVELS[currentGridLevel].size;
  function activeLevel() { return GRID_LEVELS[currentGridLevel]; }

  function createTeamState() {
    return { col: 0, row: -1, angle: 180, commands: [], interval: null, running: false, finished: false, crashed: false };
  }

  let teams = { 1: createTeamState(), 2: createTeamState() };
  let scores = [0, 0];
  let round = 1;
  let rotation = 1;
  let timerSeconds = ROUND_SECONDS;
  let timerInterval = null;
  let timerActive = false;
  let roundSolved = false;
  let rotationOverlayTimeout = null;
  let pendingBugTeam = null;

  function buildGrids() { buildGridForTeam(1); buildGridForTeam(2); updateScoreboard(); updateControlsEnabled(); }

  function buildGridForTeam(tn) {
    const board = document.getElementById('grid-team'+tn);
    if (!board) return;
    board.innerHTML = '';
    const sz = gridSize();
    const level = activeLevel();
    board.style.gridTemplateColumns = 'repeat('+sz+', 1fr)';
    board.style.gridTemplateRows = 'repeat('+(sz+2)+', 1fr)';
    for (let vr = 0; vr < sz + 2; vr++) {
      const lr = vr - 1;
      for (let c = 0; c < sz; c++) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell';
        cell.id = 'team'+tn+'-cell-'+c+'-'+lr;
        if (c === 0 && lr === -1) { cell.classList.add('start-gate'); cell.innerHTML = '<span class="cell-emoji">🟢</span><span>START</span>'; }
        else if (c === sz-1 && lr === sz) { cell.classList.add('exit-gate'); cell.innerHTML = '<span>🏁</span><span>EXIT</span>'; }
        else if (lr < 0 || lr >= sz) { cell.classList.add('outside'); }
        else { const obs = level.obstacles.find(o => o.x===c && o.y===lr); if (obs) { cell.classList.add('obstacle-'+obs.type); cell.innerHTML = obs.type==='water'?'<span class="cell-emoji">🌊</span>':obs.type==='rock'?'<span class="cell-emoji">🪨</span>':'<span class="cell-emoji">🌳</span>'; } }
        board.appendChild(cell);
      }
    }
    const robot = document.createElement('div');
    robot.className = 'robot-sprite';
    robot.id = 'robot-sprite-'+tn;
    robot.innerHTML = document.getElementById(tn===1?'svg-robot-blue':'svg-robot').innerHTML + '<div class="robot-direction-arrow"></div>';
    board.appendChild(robot);
    resetTeamPosition(tn);
  }

  function resetTeamPosition(tn) {
    const t = teams[tn]; t.col = 0; t.row = -1; t.angle = 180;
    updateRobotDOM(tn);
  }

  function updateRobotDOM(tn) {
    const robot = document.getElementById('robot-sprite-'+tn);
    const t = teams[tn];
    if (!robot || !t) return;
    const sz = gridSize();
    const cellW = 100/sz; const cellH = 100/(sz+2);
    robot.style.position = 'absolute';
    robot.style.left = (t.col * cellW + cellW*0.15) + '%';
    robot.style.top = ((t.row+1) * cellH + cellH*0.1) + '%';
    robot.style.width = (cellW*0.7) + '%';
    robot.style.height = (cellH*0.7) + '%';
    robot.style.transform = 'none';
    const arrow = robot.querySelector('.robot-direction-arrow');
    if (arrow) {
      const dir = directionMeta(t.angle);
      arrow.innerHTML = `<span class="robot-direction-go">GO</span><span class="robot-direction-symbol">${dir.arrow}</span>`;
      arrow.setAttribute("aria-label", `Robot will move ${dir.word.toLowerCase()} next`);
    }
  }

  function directionMeta(angle) {
    const n = ((angle % 360) + 360) % 360;
    if (n === 0) return { arrow: "↑", word: "UP" };
    if (n === 90) return { arrow: "→", word: "RIGHT" };
    if (n === 180) return { arrow: "↓", word: "DOWN" };
    if (n === 270) return { arrow: "←", word: "LEFT" };
    return { arrow: "•", word: "?" };
  }
  function updateScoreboard(extraTimerText = null) {
    const mazeLabel = activeLevel().label;
    const scoreText = document.getElementById("score-text");
    if (scoreText) {
      scoreText.textContent = `🔵 ${scores[0]} | ${mazeLabel} | ${scores[1]} 🔴`;
    }
    const timerLabel = extraTimerText || `⏱ ${timerSeconds}`;
    const topTimer = document.getElementById("top-timer");
    const centerTimer = document.getElementById("center-timer");
    const centerRotation = document.getElementById("center-rotation");
    if (topTimer) {
      topTimer.textContent = timerLabel;
      topTimer.className = "timer-pill";
      if (extraTimerText) topTimer.classList.add("finishing");
      else if (timerSeconds <= 10) topTimer.classList.add("urgent");
      else if (timerSeconds <= 30) topTimer.classList.add("warn");
    }
    if (centerTimer) centerTimer.textContent = extraTimerText ? "RUN" : timerSeconds;
    if (centerRotation) centerRotation.textContent = `Rotation ${rotation}`;
    const mazeName = document.getElementById("maze-name-label");
    if (mazeName) mazeName.textContent = activeLevel().label;
  }

  function updateControlsEnabled() {
    [1, 2].forEach(teamNumber => {
      const team = teams[teamNumber];
      const canEdit = timerActive && !team.running && !team.finished && !team.crashed && !roundSolved;
      document.querySelectorAll(`.team${teamNumber}-command`).forEach(btn => {
        btn.disabled = !canEdit;
        btn.style.opacity = canEdit ? "1" : "0.45";
      });
      const runBtn = document.getElementById(`btn-run-team${teamNumber}`);
      if (runBtn) {
        const canRun = canEdit && team.commands.length > 0;
        runBtn.disabled = !canRun;
        runBtn.style.opacity = canRun ? "1" : "0.45";
      }
    });
  }

  function startRotation() {
    if (!document.getElementById("view-robot")?.classList.contains("active")) return;
    if (roundSolved) return;
    if (timerInterval) clearInterval(timerInterval);
    timerSeconds = ROUND_SECONDS;
    timerActive = true;
    updateScoreboard();
    updateControlsEnabled();
    timerInterval = setInterval(() => {
      timerSeconds -= 1;
      if (timerSeconds <= 0) {
        timerSeconds = 0;
        updateScoreboard();
        handleTimerExpired();
        return;
      }
      updateScoreboard();
    }, 1000);
  }

  function handleTimerExpired() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (anyTeamRunning()) {
      timerActive = false;
      updateScoreboard("FINISHING RUN...");
      updateControlsEnabled();
      return;
    }
    rotateChallengers();
  }

  function rotateChallengers() {
    if (roundSolved) return;
    sfx.init();
    sfx.playChime();
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    stopTeamIntervals();
    rotation += 1;
    resetBothTeamsForRotation();
    updateScoreboard();
    showRotationOverlay();
  }

  function showRotationOverlay() {
    const overlay = document.getElementById("overlay-rotation-up");
    const title = document.getElementById("rotation-up-title");
    const desc = document.getElementById("rotation-up-desc");
    if (title) title.textContent = `⏰ TIME! NEW CHALLENGERS — ROTATION ${rotation}`;
    if (desc) desc.textContent = `Same maze. New students from each team come up and try the puzzle.`;
    if (overlay) overlay.classList.add("active");
    if (rotationOverlayTimeout) clearTimeout(rotationOverlayTimeout);
    rotationOverlayTimeout = setTimeout(() => dismissRotationOverlay(), ROTATION_OVERLAY_MS);
  }

  function dismissRotationOverlay() {
    const overlay = document.getElementById("overlay-rotation-up");
    if (overlay) overlay.classList.remove("active");
    if (rotationOverlayTimeout) {
      clearTimeout(rotationOverlayTimeout);
      rotationOverlayTimeout = null;
    }
    // Robot Race is archived from the live board; its original code is retained.
  }

  function stopTeamIntervals() {
    [1, 2].forEach(teamNumber => {
      const team = teams[teamNumber];
      if (team.interval) {
        clearInterval(team.interval);
        team.interval = null;
      }
      team.running = false;
    });
  }

  function anyTeamRunning() {
    return teams[1].running || teams[2].running;
  }

  function resetBothTeamsForRotation() {
    [1, 2].forEach(teamNumber => {
      const team = teams[teamNumber];
      team.commands = [];
      team.finished = false;
      team.crashed = false;
      team.running = false;
      renderQueue(teamNumber);
    });
    buildGrids();
  }

  function resetTeam(teamNumber) {
    sfx.init();
    sfx.playTick();
    const team = teams[teamNumber];
    if (team.interval) {
      clearInterval(team.interval);
      team.interval = null;
    }
    team.commands = [];
    team.running = false;
    team.finished = false;
    team.crashed = false;
    renderQueue(teamNumber);
    buildGridForTeam(teamNumber);
    updateControlsEnabled();
  }

  function toggleMaze() {
    sfx.init(); sfx.playChime();
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    stopTeamIntervals();
    currentGridLevel = (currentGridLevel + 1) % GRID_LEVELS.length;
    rotation = 1; roundSolved = false;
    resetBothTeamsForRotation();
    startRotation();
  }

  function newRound() {
    sfx.init(); sfx.playChime();
    stopConfetti();
    document.getElementById("overlay-race-win").classList.remove("active");
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    stopTeamIntervals();
    round += 1; rotation = 1;
    currentGridLevel = (currentGridLevel + 1) % GRID_LEVELS.length;
    roundSolved = false;
    resetBothTeamsForRotation();
    startRotation();
  }

  function addCommand(teamNumber, cmd) {
    sfx.init();
    sfx.playTick();
    const team = teams[teamNumber];
    if (!timerActive || roundSolved || team.running || team.finished || team.crashed) return;
    // no command limit — kids can enter as many as they need
    team.commands.push(cmd);
    renderQueue(teamNumber);
    updateControlsEnabled();
  }

  // ===================================
  // TAB 9: WHOLE-CLASS VEHICLES SOUNDBOARD
  // ===================================
  const VEHICLE_DETAILS = {
    train: { emoji: "🚂", name: "Train", sound: "choo-choo", action: "roll your arms like wheels", style: "ani-bounce", color: "#e67e22" },
    car: { emoji: "🚗", name: "Car", sound: "beep-beep", action: "steer your imaginary wheel", style: "ani-wiggle", color: "#9b59b6" },
    'fire-truck': { emoji: "🚒", name: "Siren", sound: "wee-woo", action: "spin your finger like a siren light", style: "ani-flip", color: "#2ecc71" },
    helicopter: { emoji: "🚁", name: "Helicopter", sound: "thump-thump", action: "spin your hands above your head", style: "ani-spin", color: "#3498db" },
    rocket: { emoji: "🚀", name: "Rocket", sound: "whoosh", action: "blast off jump high", style: "ani-bounce", color: "#e30413" },
    boat: { emoji: "🚢", name: "Horn", sound: "honk", action: "pull your imaginary horn rope", style: "ani-wiggle", color: "#878786" }
  };

  function tapVehicle(key) {
    sfx.init();
    const vehicle = VEHICLE_DETAILS[key];
    if (!vehicle) return;
    sfx.playVehicle(key);
    const box = document.getElementById('vehicle-box');
    if (box) box.style.borderColor = vehicle.color;
    const ifText = document.getElementById('vehicle-if-text');
    if (ifText) ifText.innerHTML = 'IF you tap the <strong>' + vehicle.name + ' ' + vehicle.emoji + '</strong>...';
    const emojiEl = document.getElementById('vehicle-giant-emoji');
    if (emojiEl) {
      emojiEl.textContent = vehicle.emoji;
      emojiEl.className = 'animal-giant-emoji';
      void emojiEl.offsetWidth;
      emojiEl.classList.add(vehicle.style);
    }
    const thenText = document.getElementById('vehicle-then-text');
    if (thenText) thenText.innerHTML = 'THEN it will <strong>' + vehicle.sound + '</strong> and zoom!';
    const teamText = document.getElementById('vehicle-team-text');
    if (teamText) teamText.innerHTML = '🚦 EVERYONE <strong>' + vehicle.action.toUpperCase() + '!</strong>';
  }
  window.tapVehicle = tapVehicle;

  function removeCommand(teamNumber, idx) {
    sfx.init();
    sfx.playTick();
    const team = teams[teamNumber];
    if (!timerActive || team.running || team.finished || team.crashed) return;
    team.commands.splice(idx, 1);
    renderQueue(teamNumber);
    updateControlsEnabled();
  }

  function renderQueue(teamNumber) {
    const queue = document.getElementById(`queue-team${teamNumber}`);
    if (!queue) return;
    queue.innerHTML = "";
    teams[teamNumber].commands.forEach((cmd, idx) => {
      const card = document.createElement("div");
      card.className = "queue-card";
      card.onclick = () => removeCommand(teamNumber, idx);
      if (cmd === "straight") {
        card.innerHTML = '<span>⬆</span><span style="font-size:8px">GO</span>';
      } else if (cmd === "left") {
        card.innerHTML = '<span>↰</span><span style="font-size:8px">LEFT</span>';
      } else {
        card.innerHTML = '<span>↱</span><span style="font-size:8px">RIGHT</span>';
      }
      card.style.borderColor = teamNumber === 1 ? "#3498db" : "#e74c3c";
      queue.appendChild(card);
    });
  }

  function runTeam(teamNumber) {
    sfx.init();
    const team = teams[teamNumber];
    if (!timerActive || roundSolved || team.running || team.finished || team.crashed || team.commands.length === 0) return;
    team.running = true;
    updateControlsEnabled();
    resetTeamPosition(teamNumber);
    let step = 0;
    team.interval = setInterval(() => {
      document.querySelectorAll(`#queue-team${teamNumber} .queue-card`).forEach(card => card.classList.remove("active"));
      if (step >= team.commands.length) {
        finishTeamAttempt(teamNumber, false, `${TEAM_META[teamNumber].color} ${TEAM_META[teamNumber].label} stopped before the treasure.`);
        return;
      }
      const card = document.querySelectorAll(`#queue-team${teamNumber} .queue-card`)[step];
      if (card) card.classList.add("active");
      const cmd = team.commands[step];
      moveTeamStep(teamNumber, cmd);
      step += 1;
    }, STEP_MS);
  }

  function moveTeamStep(teamNumber, cmd) {
    const team = teams[teamNumber];
    const meta = TEAM_META[teamNumber];
    sfx.playTick();
    if (cmd === "left") {
      team.angle -= 90;
      flashTeamLabel(teamNumber, `${meta.color} ${meta.label}: TURN LEFT!`);
      updateRobotDOM(teamNumber);
      return;
    }
    if (cmd === "right") {
      team.angle += 90;
      flashTeamLabel(teamNumber, `${meta.color} ${meta.label}: TURN RIGHT!`);
      updateRobotDOM(teamNumber);
      return;
    }

    flashTeamLabel(teamNumber, `${meta.color} ${meta.label}: FORWARD!`);
    const normalizedAngle = ((team.angle % 360) + 360) % 360;
    let nextCol = team.col;
    let nextRow = team.row;
    if (normalizedAngle === 0) nextRow -= 1;
    else if (normalizedAngle === 90) nextCol += 1;
    else if (normalizedAngle === 180) nextRow += 1;
    else if (normalizedAngle === 270) nextCol -= 1;

    const crashReason = getCrashReason(nextCol, nextRow);
    if (crashReason) {
      finishTeamAttempt(teamNumber, false, `${meta.color} ${meta.label} crashed into ${crashReason}!`);
      return;
    }

    team.col = nextCol;
    team.row = nextRow;
    updateRobotDOM(teamNumber);

    const sz = gridSize();
    if (team.col === sz-1 && team.row === sz) {
      roundWon(teamNumber);
    }
  }

  function getCrashReason(col, row) {
    const sz = gridSize();
    const level = activeLevel();
    if (col === 0 && row === -1) return null; // start gate
    if (col === sz-1 && row === sz) return null; // exit gate
    if (col < 0 || col >= sz || row < 0 || row >= sz) return "the edge";
    const obs = level.obstacles.find(o => o.x === col && o.y === row);
    if (!obs) return null;
    return obs.type;
  }

  function flashTeamLabel(teamNumber, text) {
    const wrapper = document.querySelector(`.team-grid-wrapper.${TEAM_META[teamNumber].css}`);
    const label = wrapper?.querySelector(".team-label");
    if (!label) return;
    label.textContent = text;
    label.classList.add("flash");
    setTimeout(() => {
      label.classList.remove("flash");
      label.textContent = `${TEAM_META[teamNumber].color} ${TEAM_META[teamNumber].label}`;
    }, 700);
  }

  function finishTeamAttempt(teamNumber, won, message) {
    const team = teams[teamNumber];
    if (team.interval) {
      clearInterval(team.interval);
      team.interval = null;
    }
    team.running = false;
    if (!won) {
      team.crashed = true;
      if (timerActive) triggerBug("Robot Race", message, teamNumber);
    }
    updateControlsEnabled();
    if (!timerActive && !anyTeamRunning() && !roundSolved) {
      rotateChallengers();
    }
  }

  function roundWon(teamNumber) {
    if (roundSolved) return;
    roundSolved = true;
    timerActive = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    stopTeamIntervals();
    scores[teamNumber - 1] += 1;
    teams[teamNumber].finished = true;
    updateScoreboard();
    sfx.playWin();
    const meta = TEAM_META[teamNumber];
    showResultOverlay({
      graphicHTML: document.getElementById("svg-chest").innerHTML,
      title: `${meta.color} ${meta.label} SOLVES THE MAZE!`,
      desc: `Score: 🔵 ${scores[0]} — ${scores[1]} 🔴. New maze, new challengers next.`,
      buttonText: "NEXT MAZE →",
      onNext: newRound
    });
    startConfetti();
  }

  // ===================================
  // TAB 2: IF-THEN ANIMAL TEAMS
  // ===================================
  const ANIMAL_DETAILS = {
    dog: { emoji: "🐶", name: "Dog", sound: "bark", action: "wag your tail", style: "ani-bounce", color: "#2ecc71" },
    cat: { emoji: "🐱", name: "Cat", sound: "meow", action: "arch your back", style: "ani-wiggle", color: "#e67e22" },
    frog: { emoji: "🐸", name: "Frog", sound: "ribbit", action: "hop like a frog", style: "ani-spin", color: "#1abc9c" },
    bird: { emoji: "🐦", name: "Bird", sound: "tweet", action: "flap your wings", style: "ani-bounce", color: "#3498db" },
    monkey: { emoji: "🐵", name: "Monkey", sound: "oo-oo-ah-ah", action: "jump around", style: "ani-flip", color: "#d35400" },
    cow: { emoji: "🐮", name: "Cow", sound: "moo", action: "stomp your feet", style: "ani-wiggle", color: "#9b59b6" },
    sheep: { emoji: "🐑", name: "Sheep", sound: "baa", action: "tiptoe like a fluffy sheep", style: "ani-bounce", color: "#d6dde5" },
    lion: { emoji: "🦁", name: "Lion", sound: "roar", action: "make a big lion pose", style: "ani-wiggle", color: "#d88924" },
    elephant: { emoji: "🐘", name: "Elephant", sound: "trumpet", action: "swing your long trunk", style: "ani-bounce", color: "#718096" },
    duck: { emoji: "🦆", name: "Duck", sound: "quack", action: "waddle in a line", style: "ani-wiggle", color: "#e9c53f" }
  };

  function tapAnimal(key) {
    sfx.init();
    const animal = ANIMAL_DETAILS[key];
    if (!animal) return;
    sfx.playAnimal(key);
    const box = document.getElementById('animal-box');
    box.style.borderColor = animal.color;
    document.getElementById('animal-if-text').innerHTML = 'IF you tap the <strong>' + animal.name + ' ' + animal.emoji + '</strong>...';
    const emojiEl = document.getElementById('animal-giant-emoji');
    emojiEl.textContent = animal.emoji;
    emojiEl.className = 'animal-giant-emoji';
    void emojiEl.offsetWidth;
    emojiEl.classList.add(animal.style);
    document.getElementById('animal-then-text').innerHTML = 'THEN it will <strong>' + animal.sound + '</strong> and dance!';
    document.getElementById('animal-team-text').innerHTML = '🐾 EVERYONE <strong>' + animal.action.toUpperCase() + '!</strong>';
  }


  // ===================================
  // TAB 3: TWO-TEAM PATTERN RACE
  // ===================================
  const COLORS = ['red','blue','yellow','green'];
  const COLOR_EMOJI = {red:'🔴',blue:'🔵',yellow:'🟡',green:'🟢'};
  const COLOR_HEX = {red:'#e74c3c',blue:'#3498db',yellow:'#f1c40f',green:'#2ecc71'};
  const COLOR_TONES = {
    red:    { freq: 261.63, note: "C4" },
    blue:   { freq: 329.63, note: "E4" },
    yellow: { freq: 392.00, note: "G4" },
    green:  { freq: 523.25, note: "C5" },
  };
  let patternDifficulty = 0;
  const DIFFICULTY_LEVELS = [
    { slots: 4,  seedLen: 2, cols: 2, label: 'Level 1 · Starter' },
    { slots: 6,  seedLen: 2, cols: 3, label: 'Level 2 · Easy' },
    { slots: 8,  seedLen: 2, cols: 4, label: 'Level 3 · Medium' },
    { slots: 12, seedLen: 3, cols: 4, label: 'Level 4 · Tricky' },
    { slots: 16, seedLen: 4, cols: 4, label: 'Level 5 · Hard' }
  ];
  function currentPatternLevel() { return DIFFICULTY_LEVELS[patternDifficulty]; }
  let patternSeed = [];
  let patternTarget = [];
  let patternBoards = {1: [], 2: []};
  let patternScores = [0, 0];
  let patternRoundOver = false;
  let patternTeamLocked = {1: false, 2: false};

  function updatePatternDisplay() {
    const seedBig = document.getElementById('pattern-seed-big');
    const targetGuide = document.getElementById('pattern-target-guide');
    const levelLabel = document.getElementById('pattern-level-label');
    if (seedBig) seedBig.textContent = patternSeed.map(c => COLOR_EMOJI[c]).join('');
    if (targetGuide) {
      targetGuide.innerHTML = patternTarget.map(c => '<span style="display:inline-block;width:34px;height:34px;border-radius:50%;background:' + COLOR_HEX[c] + ';vertical-align:middle;margin:2px;border:3px solid #2c3e50;box-shadow:0 2px 4px rgba(0,0,0,0.15);"></span>').join('');
    }
    if (levelLabel) levelLabel.textContent = currentPatternLevel().label;
    document.getElementById('pattern-score-1').textContent = patternScores[0];
    document.getElementById('pattern-score-2').textContent = patternScores[1];
  }

  function renderPatternBoards() {
    const level = currentPatternLevel();
    [1, 2].forEach(team => {
      const board = document.getElementById('pattern-board-' + team);
      if (!board) return;
      board.style.gridTemplateColumns = 'repeat(' + level.cols + ', 1fr)';
      board.innerHTML = '';
      for (let i = 0; i < level.slots; i++) {
        const slot = document.createElement('div');
        slot.style.cssText = 'aspect-ratio:1;border-radius:20px;border:5px solid #bdc3c7;background:#fff;display:flex;align-items:center;justify-content:center;font-size:2.2rem;transition:all 0.12s ease;box-shadow:inset 0 2px 4px rgba(0,0,0,0.06);';
        const color = patternBoards[team][i];
        if (color) {
          slot.style.background = COLOR_HEX[color];
          slot.style.borderColor = '#2c3e50';
          slot.style.borderWidth = '5px';
          slot.style.boxShadow = '0 3px 8px rgba(0,0,0,0.2)';
          slot.style.transform = 'scale(1.06)';
          slot.textContent = COLOR_EMOJI[color];
        } else {
          slot.innerHTML = '<span style="color:#ccc;font-size:1.4rem;font-weight:bold;">?</span>';
        }
        board.appendChild(slot);
      }
    });
  }

  function newPatternRaceRound() {
    sfx.init(); sfx.playChime();
    const level = currentPatternLevel();
    patternSeed = [];
    for (let i = 0; i < level.seedLen; i++) {
      patternSeed.push(COLORS[Math.floor(Math.random() * COLORS.length)]);
    }
    patternTarget = [];
    for (let i = 0; i < level.slots; i++) {
      patternTarget.push(patternSeed[i % patternSeed.length]);
    }
    patternBoards = {1: [], 2: []};
    patternRoundOver = false; patternTeamLocked = {1: false, 2: false};
    updatePatternDisplay();
    renderPatternBoards();
  }

  function advancePatternDifficulty() {
    patternDifficulty = (patternDifficulty + 1) % DIFFICULTY_LEVELS.length;
  }

  let patternTimerSeconds = 60;
  let patternTimerInterval = null;

  function startPatternTimer() {
    clearInterval(patternTimerInterval);
    patternTimerSeconds = 60;
    updatePatternTimerDisplay();
    patternTimerInterval = setInterval(() => {
      patternTimerSeconds -= 1;
      if (patternTimerSeconds <= 0) {
        patternTimerSeconds = 0;
        clearInterval(patternTimerInterval);
        patternTimerInterval = null;
        rotatePatternChallengers();
        return;
      }
      updatePatternTimerDisplay();
    }, 1000);
  }

  function updatePatternTimerDisplay() {
    const timerEl = document.getElementById('pattern-timer-display');
    if (timerEl) {
      timerEl.textContent = patternTimerSeconds;
      timerEl.style.color = patternTimerSeconds <= 10 ? '#e74c3c' : patternTimerSeconds <= 30 ? '#f1c40f' : '#2ecc71';
    }
  }

  function rotatePatternChallengers() {
    if (patternRoundOver) return;
    sfx.init(); sfx.playChime();
    resetPatternBoards();
    rotation += 1;
    document.getElementById('race-win-graphic').innerHTML = '<div style="font-size:6rem;">⏰</div>';
    document.getElementById('race-win-title').textContent = 'TIME! NEW CHALLENGERS — ROTATION ' + rotation;
    document.getElementById('race-win-desc').textContent = 'Same pattern. New students from each team come up.';
    document.getElementById('overlay-race-win').classList.add('active');
    setTimeout(() => {
      document.getElementById('overlay-race-win').classList.remove('active');
      startPatternTimer();
    }, 3000);
  }

  function tapPatternColor(team, color) {
    sfx.init();
    if (patternRoundOver || patternTeamLocked[team]) return;
    if (patternBoards[team].length >= currentPatternLevel().slots) return;
    sfx.playColorTone(color);
    patternBoards[team].push(color);
    renderPatternBoards();
    if (patternBoards[team].length === currentPatternLevel().slots) playBackPattern(team);
  }

  function playBackPattern(team) {
    patternTeamLocked[team] = true;
    if (patternTimerInterval) { clearInterval(patternTimerInterval); patternTimerInterval = null; }
    let step = 0;
    const board = patternBoards[team];
    const boardEl = document.getElementById('pattern-board-' + team);
    const allSlots = boardEl ? boardEl.children : [];
    function highlightSlot() {
      if (step > 0 && allSlots[step - 1]) allSlots[step - 1].style.boxShadow = '';
      if (step >= currentPatternLevel().slots) {
        // Playback complete — check result
        setTimeout(() => checkPatternWin(team), 300);
        return;
      }
      if (allSlots[step]) {
        allSlots[step].style.boxShadow = '0 0 14px 4px ' + (board[step] === 'red' ? '#e74c3c' : board[step] === 'blue' ? '#3498db' : board[step] === 'yellow' ? '#f1c40f' : '#2ecc71');
      }
      // Play the children's entered colors during review.
      sfx.playColorTone(board[step]);
      step++;
      setTimeout(highlightSlot, 250);
    }
    highlightSlot();
  }

  // Pattern race functions defined above (consolidated)

  function checkPatternWin(team) {
    const board = patternBoards[team];
    let correct = true;
    for (let i = 0; i < currentPatternLevel().slots; i++) {
      if (board[i] !== patternTarget[i]) { correct = false; break; }
    }
    if (correct) {
      patternRoundOver = true;
      patternScores[team - 1]++;
      updatePatternDisplay();
      sfx.playWin();
      advancePatternDifficulty();
      const meta = TEAM_META[team];
      const nextLevel = DIFFICULTY_LEVELS[patternDifficulty];
      showResultOverlay({
        graphicHTML: '<div style="font-size:6rem;">🧩</div>',
        title: meta.color + ' ' + meta.label + ' COMPLETES THE PATTERN!',
        desc: 'Next: ' + nextLevel.label + '. 🔵 ' + patternScores[0] + ' — ' + patternScores[1] + ' 🔴',
        buttonText: "NEXT PATTERN →",
        onNext: newPatternRaceRound
      });
      startConfetti();
    } else {
      sfx.playBuzzer();
      const boardEl = document.getElementById('pattern-board-' + team);
      if (boardEl) { boardEl.style.filter = 'brightness(0.6) sepia(1) hue-rotate(-30deg)'; setTimeout(() => { boardEl.style.filter = ''; }, 400); }
      patternBoards[team] = [];
      renderPatternBoards();
      patternTeamLocked[team] = false;
      startPatternTimer();
    }
  }

  function resetPatternBoards() {
    sfx.init(); sfx.playTick();
    patternBoards = {1: [], 2: []};
    patternRoundOver = false; patternTeamLocked = {1: false, 2: false};
    renderPatternBoards();
  }

  // ===================================
  // TAB 4: TWO-TEAM CARD ORDER RACE
  // ===================================
  const ORDER_RACE_TASKS = [
    { name: "Growing a Flower", cards: [{id:0,emoji:"🌱",text:"Plant Seed"},{id:1,emoji:"💧",text:"Pour Water"},{id:2,emoji:"☀️",text:"Sun Shines"},{id:3,emoji:"🌸",text:"Flower Blooms"}], correct:[0,1,2,3] },
    { name: "Get Dressed", cards: [{id:0,emoji:"🧦",text:"Socks On"},{id:1,emoji:"👟",text:"Shoes On"},{id:2,emoji:"🎀",text:"Tie Laces"}], correct:[0,1,2] },
    { name: "Morning Routine", cards: [{id:0,emoji:"🛏️",text:"Wake Up"},{id:1,emoji:"🪥",text:"Brush Teeth"},{id:2,emoji:"🥞",text:"Eat Breakfast"},{id:3,emoji:"🏫",text:"Go to School"}], correct:[0,1,2,3] },
    { name: "Bake a Cake", cards: [{id:0,emoji:"🥚",text:"Mix eggs"},{id:1,emoji:"🍚",text:"Add flour"},{id:2,emoji:"🥛",text:"Pour milk"},{id:3,emoji:"🔥",text:"Bake it!"}], correct:[0,1,2,3] },
    { name: "Wash Hands", cards: [{id:0,emoji:"💧",text:"Turn on water"},{id:1,emoji:"🧼",text:"Use soap"},{id:2,emoji:"🤲",text:"Scrub hands"},{id:3,emoji:"🧻",text:"Dry hands"}], correct:[0,1,2,3] },
    { name: "Build a Tower", cards: [{id:0,emoji:"🧱",text:"Base block"},{id:1,emoji:"🧱",text:"Middle block"},{id:2,emoji:"🧱",text:"Top block"},{id:3,emoji:"🚩",text:"Add flag!"}], correct:[0,1,2,3] },
    { name: "Make a Sandwich", cards: [{id:0,emoji:"🍞",text:"Bread slice"},{id:1,emoji:"🧈",text:"Spread butter"},{id:2,emoji:"🧀",text:"Add cheese"},{id:3,emoji:"😋",text:"Eat!"}], correct:[0,1,2,3] },
    { name: "Brush Your Teeth", cards: [{id:0,emoji:"🪥",text:"Put toothpaste"},{id:1,emoji:"🪥",text:"Brush teeth"},{id:2,emoji:"💧",text:"Rinse mouth"},{id:3,emoji:"😁",text:"Clean smile!"}], correct:[0,1,2,3] },
    { name: "Cross the Road", cards: [{id:0,emoji:"✋",text:"Stop at kerb"},{id:1,emoji:"👀",text:"Look left-right"},{id:2,emoji:"👂",text:"Listen for cars"},{id:3,emoji:"🚶",text:"Cross safely"}], correct:[0,1,2,3] },
    { name: "Feed the Cat", cards: [{id:0,emoji:"🥫",text:"Open the can"},{id:1,emoji:"🥄",text:"Scoop the food"},{id:2,emoji:"🍽️",text:"Put in bowl"},{id:3,emoji:"🐱",text:"Cat eats!"}], correct:[0,1,2,3] },
    { name: "Plant a Seed", cards: [{id:0,emoji:"🕳️",text:"Dig a hole"},{id:1,emoji:"🌱",text:"Place the seed"},{id:2,emoji:"🪣",text:"Cover with soil"},{id:3,emoji:"💧",text:"Water it"}], correct:[0,1,2,3] },
  ];
  let orderRaceTaskIdx = 0;
  let orderRaceStates = {1: [], 2: []};
  let orderRaceSelected = {1: null, 2: null};
  let orderRaceScores = [0, 0];
  let orderRaceActive = true;

  function newOrderRaceTask() {
    sfx.init(); sfx.playChime();
    // Cycle to next task, never repeat the same one back-to-back
    let nextIdx = orderRaceTaskIdx;
    while (nextIdx === orderRaceTaskIdx && ORDER_RACE_TASKS.length > 1) {
      nextIdx = Math.floor(Math.random() * ORDER_RACE_TASKS.length);
    }
    orderRaceTaskIdx = nextIdx;
    const task = ORDER_RACE_TASKS[orderRaceTaskIdx];
    const shuffled = [...task.cards].sort(() => Math.random() - 0.5);
    orderRaceStates = {1: [...shuffled], 2: [...shuffled]};
    orderRaceSelected = {1: null, 2: null};
    orderRaceActive = true;
    updateOrderDisplay();
    renderOrderRaceCards();
  }

  function updateOrderDisplay() {
    const task = ORDER_RACE_TASKS[orderRaceTaskIdx];
    const label = document.getElementById('order-task-label');
    if (label) label.textContent = 'Put the steps for "' + task.name + '" in the right order!';
    document.getElementById('order-score-1').textContent = orderRaceScores[0];
    document.getElementById('order-score-2').textContent = orderRaceScores[1];
  }

  function renderOrderRaceCards() { [1, 2].forEach(t => renderOrderTeamCards(t)); }

  function renderOrderTeamCards(team) {
    const container = document.getElementById('order-cards-' + team);
    const ctrlContainer = document.getElementById('order-controls-' + team);
    if (!container) return;
    const state = orderRaceStates[team];
    const sel = orderRaceSelected[team];
    container.innerHTML = '';
    state.forEach(card => {
      const el = document.createElement('div');
      el.className = 'order-card order-display-card';
      el.innerHTML = '<div class="emoji">' + card.emoji + '</div><div class="label">' + card.text + '</div>';
      container.appendChild(el);
    });
    if (ctrlContainer) {
      ctrlContainer.innerHTML = '';
      const strip = document.createElement('div');
      strip.className = 'order-control-strip';
      state.forEach((card, idx) => {
        const btn = document.createElement('button');
        btn.className = 'order-tap-card' + (sel === idx ? ' selected' : '');
        btn.onclick = function() { selectOrderCard(team, idx); };
        btn.innerHTML = '<span class="emoji">' + card.emoji + '</span><span class="label">' + card.text + '</span>';
        strip.appendChild(btn);
      });
      const submitBtn = document.createElement('button');
      submitBtn.className = 'touch-btn btn-green order-submit-btn';
      submitBtn.textContent = '✓ SUBMIT';
      submitBtn.onclick = function() { submitOrder(team); };
      strip.appendChild(submitBtn);
      ctrlContainer.appendChild(strip);
    }
  }

  function selectOrderCard(team, idx) {
    sfx.init(); sfx.playTick();
    if (!orderRaceActive) return;
    const sel = orderRaceSelected[team];
    if (sel === null) { orderRaceSelected[team] = idx; }
    else {
      const tmp = orderRaceStates[team][sel];
      orderRaceStates[team][sel] = orderRaceStates[team][idx];
      orderRaceStates[team][idx] = tmp;
      orderRaceSelected[team] = null;
    }
    renderOrderTeamCards(team);
  }

  function submitOrder(team) {
    sfx.init();
    if (!orderRaceActive) return;
    const task = ORDER_RACE_TASKS[orderRaceTaskIdx];
    const state = orderRaceStates[team];
    let correct = state.length === task.correct.length;
    if (correct) { for (let i = 0; i < state.length; i++) { if (state[i].id !== task.correct[i]) { correct = false; break; } } }
    if (correct) {
      orderRaceActive = false;
      orderRaceScores[team - 1]++;
      updateOrderDisplay();
      sfx.playWin();
      const meta = TEAM_META[team];
      showResultOverlay({
        graphicHTML: '<div style="font-size:6rem;">📋</div>',
        title: meta.color + ' ' + meta.label + ' GOT THE ORDER RIGHT!',
        desc: 'Order: 🔵 ' + orderRaceScores[0] + ' — ' + orderRaceScores[1] + ' 🔴',
        buttonText: "NEXT ORDER →",
        onNext: newOrderRaceTask
      });
      startConfetti();
    } else {
      sfx.playBuzzer();
      const container = document.getElementById('order-cards-' + team);
      if (container) { container.style.filter = 'brightness(0.6) sepia(1) hue-rotate(-30deg)'; setTimeout(() => { container.style.filter = ''; }, 500); }
      const taskCards = ORDER_RACE_TASKS[orderRaceTaskIdx];
      orderRaceStates[team] = [...taskCards.cards].sort(() => Math.random() - 0.5);
      orderRaceSelected[team] = null;
      renderOrderTeamCards(team);
    }
  }

  function resetOrderBoards() {
    sfx.init(); sfx.playTick();
    const task = ORDER_RACE_TASKS[orderRaceTaskIdx];
    const shuffled = [...task.cards].sort(() => Math.random() - 0.5);
    orderRaceStates = {1: [...shuffled], 2: [...shuffled]};
    orderRaceSelected = {1: null, 2: null};
    orderRaceActive = true;
    renderOrderRaceCards();
  }

  // ===================================
  // FULL SCREEN OVERLAYS & VERIFICATION
  // ===================================
  function showResultOverlay({ graphicHTML, title, desc, buttonText, onNext }) {
    const graphic = document.getElementById('race-win-graphic');
    const titleEl = document.getElementById('race-win-title');
    const descEl = document.getElementById('race-win-desc');
    const button = document.getElementById('race-win-button');
    const overlay = document.getElementById('overlay-race-win');
    if (graphic) graphic.innerHTML = graphicHTML;
    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (button) {
      button.textContent = buttonText;
      button.onclick = () => {
        stopConfetti();
        if (overlay) overlay.classList.remove('active');
        if (typeof onNext === 'function') onNext();
      };
    }
    if (overlay) overlay.classList.add('active');
  }
  window.showResultOverlay = showResultOverlay;

  function triggerBug(gameName, desc = "Class wiggles antennas to debug!", teamNumber = null) {
    sfx.playBuzzer();
    pendingBugTeam = teamNumber;
    
    // Pick random bug SVG (ladybug, caterpillar, spider)
    const bugs = ['svg-ladybug', 'svg-caterpillar', 'svg-spider'];
    const randomBug = bugs[Math.floor(Math.random() * bugs.length)];
    
    const bugEl = document.getElementById('bug-overlay-graphic');
    bugEl.innerHTML = document.getElementById(randomBug).innerHTML;

    const title = document.getElementById('bug-title');
    if (title) {
      title.textContent = teamNumber ? `💥 ${TEAM_META[teamNumber].label} CRASHED!` : "BUG FOUND! 🐞";
    }
    document.getElementById('bug-overlay-desc').textContent = desc;
    document.getElementById('overlay-bug').classList.add('active');
  }

  function dismissOverlay(id) {
    sfx.init();
    sfx.playTick();
    const overlay = document.getElementById(id);
    if (overlay) overlay.classList.remove('active');
    stopConfetti();

    if (id === 'overlay-bug' && pendingBugTeam && document.getElementById('view-robot').classList.contains('active')) {
      const teamToReset = pendingBugTeam;
      pendingBugTeam = null;
      resetTeam(teamToReset);
      if (!timerActive && !anyTeamRunning() && !roundSolved) rotateChallengers();
    }
  }

  // ===================================
  // HTML5 CANVAS CONFETTI EFFECT
  // ===================================
  let confettiCanvas = document.getElementById('confetti-canvas');
  let confettiCtx = confettiCanvas.getContext('2d');
  let confettiActive = false;
  let confettiPieces = [];

  function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeConfettiCanvas);
  resizeConfettiCanvas();

  class ConfettiPiece {
    constructor() {
      this.x = Math.random() * confettiCanvas.width;
      this.y = Math.random() * -confettiCanvas.height;
      this.color = ['#f1c40f', '#e74c3c', '#3498db', '#2ecc71', '#9b59b6', '#e67e22'][Math.floor(Math.random() * 6)];
      this.size = Math.random() * 8 + 6;
      this.speedY = Math.random() * 3 + 2;
      this.speedX = Math.random() * 2 - 1;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 4 - 2;
    }
    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      this.rotation += this.rotationSpeed;
      if (this.y > confettiCanvas.height) {
        this.y = -20;
        this.x = Math.random() * confettiCanvas.width;
      }
    }
    draw() {
      confettiCtx.save();
      confettiCtx.translate(this.x + this.size/2, this.y + this.size/2);
      confettiCtx.rotate(this.rotation * Math.PI / 180);
      confettiCtx.fillStyle = this.color;
      confettiCtx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
      confettiCtx.restore();
    }
  }

  function startConfetti() {
    confettiCanvas.style.display = 'block';
    confettiPieces = [];
    for (let i = 0; i < 100; i++) {
      confettiPieces.push(new ConfettiPiece());
    }
    confettiActive = true;
    animateConfetti();
  }

  function stopConfetti() {
    confettiActive = false;
    confettiCanvas.style.display = 'none';
  }
  window.startConfetti = startConfetti;
  window.stopConfetti = stopConfetti;

  function animateConfetti() {
    if (!confettiActive) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateConfetti);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }
  window.toggleFullscreen = toggleFullscreen;

  document.addEventListener('fullscreenchange', () => {
    const button = document.getElementById('btn-fullscreen');
    if (button) button.textContent = document.fullscreenElement ? '⛶ EXIT FULL SCREEN' : '⛶ FULL SCREEN';
  });

  // ===================================
  // APP INITIALIZATION
  // ===================================
  window.onload = () => {
    buildGrids();
    startRotation();
    newPatternRaceRound();
    newOrderRaceTask();
    
    // Add page level click event to initialize web audio context safely
    document.body.addEventListener('click', () => {
      sfx.init();
    }, { once: false });

    const tabs = Array.from(document.querySelectorAll('.tab-btn'));
    tabs.forEach((tab, index) => {
      const tabId = tab.dataset.tab;
      const view = document.getElementById(`view-${tabId}`);
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', `view-${tabId}`);
      tab.setAttribute('aria-selected', tab.classList.contains('active') ? 'true' : 'false');
      tab.setAttribute('tabindex', tab.classList.contains('active') ? '0' : '-1');
      if (view) {
        view.setAttribute('role', 'tabpanel');
        view.setAttribute('aria-labelledby', `tab-${tabId}`);
      }
      tab.id = `tab-${tabId}`;
      tab.addEventListener('keydown', event => {
        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        switchTab(tabs[next].dataset.tab);
      });
    });
  };

  // Prevent all right-click and context menus
  document.addEventListener('contextmenu', event => event.preventDefault());

// Twemoji polyfill for older TVs
if (window.twemoji) {
  const parseOptions = { folder: 'svg', ext: '.svg' };
  twemoji.parse(document.body, parseOptions);
  const observer = new MutationObserver(() => {
    twemoji.parse(document.body, parseOptions);
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}
