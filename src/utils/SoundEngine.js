// Synthesizes futuristic sounds using the Web Audio API
// No external MP3s needed for these sound effects!

let audioCtx = null;

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

export const playHoverSound = () => {
  if (!audioCtx) initAudio();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(600, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.1);
  
  gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.1);
};

export const playSuccessSound = () => {
  if (!audioCtx) initAudio();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = 'square';
  osc.frequency.setValueAtTime(400, audioCtx.currentTime);
  osc.frequency.setValueAtTime(600, audioCtx.currentTime + 0.1);
  osc.frequency.setValueAtTime(800, audioCtx.currentTime + 0.2);
  
  gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.4);
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.4);
};

export const playErrorSound = () => {
  if (!audioCtx) initAudio();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.3);
  
  gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.3);
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.3);
};

export const playTypingKeystroke = () => {
  if (!audioCtx) initAudio();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(800 + Math.random() * 200, audioCtx.currentTime);
  
  gainNode.gain.setValueAtTime(0.02, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.05);
};

export const playSnakeEat = () => {
  if (!audioCtx) initAudio();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(500, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.1);
  
  gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.1);
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.1);
};

let bgOsc1 = null;
let bgOsc2 = null;
let bgGain = null;

export const playBackgroundDrone = () => {
  if (!audioCtx) initAudio();
  if (bgOsc1) return; // already playing

  bgOsc1 = audioCtx.createOscillator();
  bgOsc2 = audioCtx.createOscillator();
  bgGain = audioCtx.createGain();

  bgOsc1.type = 'sine';
  bgOsc1.frequency.setValueAtTime(55, audioCtx.currentTime); // Deep low frequency

  bgOsc2.type = 'triangle';
  bgOsc2.frequency.setValueAtTime(110, audioCtx.currentTime); // Slightly higher harmonic
  
  // Add slow pulsing effect
  bgGain.gain.setValueAtTime(0.01, audioCtx.currentTime);
  bgGain.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 5);

  bgOsc1.connect(bgGain);
  bgOsc2.connect(bgGain);
  bgGain.connect(audioCtx.destination);

  bgOsc1.start();
  bgOsc2.start();
};

export const stopBackgroundDrone = () => {
  if (bgGain) {
    bgGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 2); // Fade out over 2 seconds
    setTimeout(() => {
      if (bgOsc1) { bgOsc1.stop(); bgOsc1.disconnect(); }
      if (bgOsc2) { bgOsc2.stop(); bgOsc2.disconnect(); }
      if (bgGain) bgGain.disconnect();
      bgOsc1 = null;
      bgOsc2 = null;
      bgGain = null;
    }, 2000);
  }
};
