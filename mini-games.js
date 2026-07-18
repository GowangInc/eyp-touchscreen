// ==========================================
// EYP Touchscreen TV Board — Whole-Class Mini Games
// ==========================================

// --- Color Lab ---
const COLOR_LAB_COLORS = {
  red: "#e30413", yellow: "#f1c40f", blue: "#3498db", white: "#ffffff", black: "#000000", gray: "#878786",
  orange: "#f28c28", purple: "#8e44ad", green: "#2ecc71", pink: "#ff8fab", "sky blue": "#87ceeb",
  cream: "#fff3b0", silver: "#c0c0c0", maroon: "#7a0010", navy: "#1b2a6b", olive: "#808000",
  "dusty rose": "#c08081", "steel blue": "#4682b4", tan: "#d2b48c", charcoal: "#333333", brown: "#8b4513"
};

const MIX_RULES = {
  "red+yellow": "orange",
  "blue+red": "purple",
  "blue+yellow": "green",
  "red+white": "pink",
  "blue+white": "sky blue",
  "white+yellow": "cream",
  "black+white": "gray",
  "gray+white": "silver",
  "black+red": "maroon",
  "black+blue": "navy",
  "black+yellow": "olive",
  "gray+red": "dusty rose",
  "blue+gray": "steel blue",
  "gray+yellow": "tan",
  "black+gray": "charcoal",
  "green+red": "brown",
  "blue+orange": "brown",
  "purple+yellow": "brown",
  "black+orange": "brown"
};

let selectedColors = [];

function initColorLab() {
  console.warn("COLOR LAB INIT: window.sfx is", window.sfx, typeof window.sfx);
  clearColorLab();
}

function selectColorLabColor(color) {
  if (selectedColors.length >= 2) {
    // Replace the second color
    selectedColors[1] = color;
  } else {
    selectedColors.push(color);
  }
  window.sfx.playTick();
  renderColorLab();
}

function renderColorLab() {
  const selectionDiv = document.getElementById("colorlab-selection");
  const equationDiv = document.getElementById("colorlab-equation");
  const resultDiv = document.getElementById("colorlab-result");
  if (!selectionDiv || !equationDiv || !resultDiv) return;

  selectionDiv.innerHTML = "";
  equationDiv.textContent = "";

  // Render first pot
  const pot1 = document.createElement("div");
  pot1.className = "mix-pot" + (selectedColors[0] ? "" : " empty");
  if (selectedColors[0]) {
    pot1.style.backgroundColor = COLOR_LAB_COLORS[selectedColors[0]];
    pot1.textContent = selectedColors[0].toUpperCase();
    if (selectedColors[0] === 'white') pot1.style.color = '#333';
  } else {
    pot1.textContent = "1";
  }
  selectionDiv.appendChild(pot1);

  // Plus symbol
  const plus = document.createElement("span");
  plus.style.cssText = "font-size:2.5rem;font-weight:bold;color:#333;margin:0 10px;";
  plus.textContent = "+";
  selectionDiv.appendChild(plus);

  // Render second pot
  const pot2 = document.createElement("div");
  pot2.className = "mix-pot" + (selectedColors[1] ? "" : " empty");
  if (selectedColors[1]) {
    pot2.style.backgroundColor = COLOR_LAB_COLORS[selectedColors[1]];
    pot2.textContent = selectedColors[1].toUpperCase();
    if (selectedColors[1] === 'white') pot2.style.color = '#333';
  } else {
    pot2.textContent = "2";
  }
  selectionDiv.appendChild(pot2);

  if (selectedColors.length === 2) {
    equationDiv.textContent = `${selectedColors[0].toUpperCase()} + ${selectedColors[1].toUpperCase()} = ?`;
    resultDiv.textContent = "Tap MIX! to find out!";
  } else if (selectedColors.length === 1) {
    equationDiv.textContent = "Choose color 2...";
    resultDiv.textContent = "Need one more color!";
  } else {
    equationDiv.textContent = "Choose two colors, then tap MIX!";
    resultDiv.textContent = "What color will we make?";
  }
}

function mixColorLab() {
  if (selectedColors.length < 2) {
    window.sfx.playBuzzer();
    return;
  }
  const selectionDiv = document.getElementById("colorlab-selection");
  const equationDiv = document.getElementById("colorlab-equation");
  const resultDiv = document.getElementById("colorlab-result");
  if (!selectionDiv || !equationDiv || !resultDiv) return;

  const [c1, c2] = selectedColors;
  let result = c1;
  if (c1 !== c2) {
    const key = [c1, c2].sort().join("+");
    result = MIX_RULES[key] || c1;
  }

  // Render result pots equation
  selectionDiv.innerHTML = "";
  
  const pot1 = document.createElement("div");
  pot1.className = "mix-pot";
  pot1.style.backgroundColor = COLOR_LAB_COLORS[c1];
  pot1.textContent = c1.toUpperCase();
  if (c1 === 'white') pot1.style.color = '#333';
  selectionDiv.appendChild(pot1);

  const plus = document.createElement("span");
  plus.style.cssText = "font-size:2.5rem;font-weight:bold;color:#333;margin:0 10px;";
  plus.textContent = "+";
  selectionDiv.appendChild(plus);

  const pot2 = document.createElement("div");
  pot2.className = "mix-pot";
  pot2.style.backgroundColor = COLOR_LAB_COLORS[c2];
  pot2.textContent = c2.toUpperCase();
  if (c2 === 'white') pot2.style.color = '#333';
  selectionDiv.appendChild(pot2);

  const equals = document.createElement("span");
  equals.style.cssText = "font-size:2.5rem;font-weight:bold;color:#333;margin:0 10px;";
  equals.textContent = "=";
  selectionDiv.appendChild(equals);

  const potResult = document.createElement("div");
  potResult.className = "mix-pot";
  potResult.style.backgroundColor = COLOR_LAB_COLORS[result];
  potResult.textContent = result.toUpperCase();
  if (result === 'white' || result === 'cream' || result === 'silver' || result === 'pink' || result === 'sky blue' || result === 'tan') {
    potResult.style.color = '#333';
  }
  selectionDiv.appendChild(potResult);

  equationDiv.textContent = `${c1.toUpperCase()} + ${c2.toUpperCase()} = ${result.toUpperCase()}!`;
  resultDiv.textContent = `Amazing! We made ${result.toUpperCase()}! 🎨`;
  window.sfx.playChime();
}

function clearColorLab() {
  selectedColors = [];
  window.sfx.playTick();
  renderColorLab();
}

// --- Star Counter ---
let starCount = 0;
let isCountingStars = false;

function initStarCounter() {
  resetStars();
}

function addStar() {
  if (isCountingStars) return;
  const sky = document.getElementById("star-sky");
  if (!sky) return;

  starCount++;
  window.sfx.playTick();

  // Create a star element
  const star = document.createElement("div");
  star.className = "star-dot";
  star.textContent = "⭐";
  
  // Random position within 10% to 90% range to avoid edge clipping
  const x = 10 + Math.random() * 80;
  const y = 20 + Math.random() * 65; // keep space for title at top
  star.style.left = `${x}%`;
  star.style.top = `${y}%`;
  star.id = `star-id-${starCount}`;

  sky.appendChild(star);
  document.getElementById("star-count-text").textContent = `⭐ ${starCount}`;

  // Handle milestones
  const banner = document.getElementById("star-banner");
  if (starCount === 5 || starCount === 15) {
    if (banner) {
      banner.textContent = `🌟 ${starCount} STARS! EXCELLENT COUNTING! 🌟`;
      banner.style.animation = "wiggle 0.3s infinite alternate";
      setTimeout(() => { banner.style.animation = ""; }, 1500);
    }
    window.sfx.playChime();
  } else if (starCount === 10 || starCount === 20) {
    if (banner) banner.textContent = `🎉 WOW! ${starCount} STARS REACHED! 🎉`;
    window.showResultOverlay({
      graphicHTML: '<div style="font-size:6rem;">⭐</div>',
      title: `${starCount} STARS IN THE SKY!`,
      desc: "Class counts together to celebrate!",
      buttonText: "KEEP PLAYING →",
      onNext: null
    });
    window.startConfetti();
  } else {
    if (banner) banner.textContent = "Keep adding and counting stars!";
  }
}

function countStars() {
  if (starCount === 0 || isCountingStars) return;
  isCountingStars = true;
  
  // Flash banner
  const banner = document.getElementById("star-banner");
  if (banner) banner.textContent = "Counting aloud... 1, 2, 3!";

  let current = 1;
  function pulseNextStar() {
    if (current > starCount) {
      isCountingStars = false;
      if (banner) banner.textContent = `Finished counting ${starCount} stars! 🌟`;
      return;
    }
    const star = document.getElementById(`star-id-${current}`);
    if (star) {
      star.classList.add("pulse");
      window.sfx.playTick();
      setTimeout(() => {
        star.classList.remove("pulse");
        current++;
        pulseNextStar();
      }, 700);
    } else {
      current++;
      pulseNextStar();
    }
  }
  pulseNextStar();
}

function resetStars() {
  starCount = 0;
  isCountingStars = false;
  const sky = document.getElementById("star-sky");
  if (sky) {
    // Remove all star-dot elements
    const stars = sky.querySelectorAll(".star-dot");
    stars.forEach(s => s.remove());
  }
  const countEl = document.getElementById("star-count-text");
  if (countEl) countEl.textContent = "⭐ 0";
  const banner = document.getElementById("star-banner");
  if (banner) banner.textContent = "Add stars and count together!";
}

// --- Weather Maker ---
const WEATHER_STATES = {
  sun:   { label: "Sunny",  emoji: "☀️", bg: "#ffeaa7", textColor: "#d35400" },
  cloud: { label: "Cloudy", emoji: "☁️", bg: "#dfe6e9", textColor: "#636e72" },
  rain:  { label: "Rainy",  emoji: "🌧️", bg: "#74b9ff", textColor: "#ffffff" },
  snow:  { label: "Snowy",  emoji: "❄️", bg: "#f8f9fa", textColor: "#0984e3" },
};

let weatherInterval = null;

function initWeatherMaker() {
  setWeather("sun");
}

function setWeather(key) {
  const state = WEATHER_STATES[key];
  if (!state) return;

  const stage = document.getElementById("weather-stage");
  const label = document.getElementById("weather-label");
  const effects = document.getElementById("weather-effects");
  if (!stage || !label || !effects) return;

  // Clear existing effects and intervals
  effects.innerHTML = "";
  if (weatherInterval) {
    clearInterval(weatherInterval);
    weatherInterval = null;
  }

  // Update background and text
  stage.style.backgroundColor = state.bg;
  label.textContent = `Current weather: ${state.label} ${state.emoji}`;
  label.style.color = state.textColor;

  // Play synthetic feedback sound
  window.sfx.playWeather(key);

  // Generate particles if rainy or snowy
  if (key === "rain") {
    generateParticles("weather-rain-drop", "💧", 15);
  } else if (key === "snow") {
    generateParticles("weather-snow-flake", "❄️", 10);
  } else if (key === "cloud") {
    // Render static floating clouds
    for (let i = 0; i < 3; i++) {
      const cloud = document.createElement("div");
      cloud.style.cssText = `position:absolute; font-size:4rem; opacity:0.8; top:${15 + i*15}%; left:${10 + i*30}%; animation:wiggle 4s infinite alternate;`;
      cloud.textContent = "☁️";
      effects.appendChild(cloud);
    }
  } else if (key === "sun") {
    // Render large smiling sun in center
    const sunObj = document.createElement("div");
    sunObj.style.cssText = "font-size:7rem; animation:spin 12s infinite linear;";
    sunObj.textContent = "☀️";
    effects.appendChild(sunObj);
  }
}

function generateParticles(className, emoji, limit) {
  const effects = document.getElementById("weather-effects");
  if (!effects) return;

  for (let i = 0; i < limit; i++) {
    createParticle(effects, className, emoji);
  }

  // Keep generating particles over time
  weatherInterval = setInterval(() => {
    createParticle(effects, className, emoji);
    // Keep container clean by removing old ones
    if (effects.children.length > limit * 3) {
      effects.removeChild(effects.firstChild);
    }
  }, 350);
}

function createParticle(container, className, emoji) {
  const particle = document.createElement("div");
  particle.className = className;
  particle.textContent = emoji;
  particle.style.left = `${Math.random() * 100}%`;
  
  // Randomize falling duration and size for variety
  const duration = 1.5 + Math.random() * 2;
  const size = 1 + Math.random() * 1.5;
  particle.style.animationDuration = `${duration}s`;
  particle.style.fontSize = `${size}rem`;
  container.appendChild(particle);
}

// --- Music Band ---
const MUSIC_INSTRUMENTS = {
  drum:    { emoji: "🥁", name: "Drum",    anim: "ani-bounce" },
  bell:    { emoji: "🔔", name: "Bell",    anim: "ani-wiggle" },
  shaker:  { emoji: "🪇", name: "Shaker",  anim: "shake-fast" },
  trumpet: { emoji: "🎺", name: "Trumpet", anim: "ani-bounce" },
  piano:   { emoji: "🎹", name: "Piano",   anim: "ani-bounce" },
  guitar:  { emoji: "🎸", name: "Guitar",  anim: "ani-wiggle" },
  violin:  { emoji: "🎻", name: "Violin",  anim: "ani-wiggle" },
  flute:   { emoji: "🪈", name: "Flute",   anim: "ani-bounce" },
};

function initMusicBand() {
  const emoji = document.getElementById("instrument-emoji");
  const name = document.getElementById("instrument-name");
  if (emoji) emoji.textContent = "🎵";
  if (name) name.textContent = "Tap an instrument!";
}

function playInstrument(key) {
  const inst = MUSIC_INSTRUMENTS[key];
  if (!inst) return;

  const emojiEl = document.getElementById("instrument-emoji");
  const nameEl = document.getElementById("instrument-name");
  if (!emojiEl || !nameEl) return;

  // Clear animation classes
  emojiEl.className = "instrument-emoji";
  void emojiEl.offsetWidth; // trigger reflow to reset CSS transition/animation
  
  // Update details
  emojiEl.textContent = inst.emoji;
  emojiEl.classList.add(inst.anim);
  nameEl.textContent = inst.name.toUpperCase();

  // Play synthetic feedback sound
  window.sfx.playInstrument(key);
}

// --- Initialize All Games on Load ---
const previousOnload = window.onload;
window.onload = () => {
  if (typeof previousOnload === "function") previousOnload();
  initColorLab();
  initStarCounter();
  initWeatherMaker();
  initMusicBand();
  initBalloonPopper();
  initPiano();
  initMemoryGame();
};

// --- Balloon Popper ---
let balloonCount = 0;
let isPoppingBalloons = false;

function initBalloonPopper() {
  resetBalloons();
}

function addBalloon() {
  if (isPoppingBalloons) return;
  const sky = document.getElementById("balloon-sky");
  if (!sky) return;

  balloonCount++;
  window.sfx.playTick();

  const balloon = document.createElement("div");
  balloon.className = "balloon-element";
  
  const isGolden = Math.random() < 0.12;
  const colors = ["#e74c3c", "#3498db", "#f1c40f", "#2ecc71", "#e67e22", "#9b59b6"];
  let randomColor = colors[Math.floor(Math.random() * colors.length)];
  
  if (isGolden) {
    randomColor = "#ffd700";
    balloon.style.background = "radial-gradient(circle at 30% 30%, #fff7d6 0%, #ffd700 50%, #d4af37 100%)";
    balloon.style.boxShadow = "inset -6px -6px 12px rgba(0,0,0,0.15), 0 0 22px rgba(255, 215, 0, 0.9)";
    balloon.dataset.golden = "true";
  } else {
    balloon.style.backgroundColor = randomColor;
  }
  
  balloon.id = `balloon-id-${balloonCount}`;
  
  const sizeScale = 0.65 + Math.random() * 0.7;
  const baseWidth = 70;
  const baseHeight = 85;
  const width = baseWidth * sizeScale;
  const height = baseHeight * sizeScale;
  balloon.style.width = `${width}px`;
  balloon.style.height = `${height}px`;
  balloon.dataset.size = sizeScale;
  
  const x = 5 + Math.random() * 85;
  // Bias y towards the bottom using an aggressive inverse-square curve
  const y = 30 + (1 - Math.random() * Math.random()) * 60;
  balloon.style.left = `${x}%`;
  balloon.style.top = `${y}%`;
  
  const driftDuration = 3.5 + Math.random() * 3.5;
  const driftDelay = -Math.random() * 5;
  balloon.style.animationDuration = `0.3s, ${driftDuration}s`;
  balloon.style.animationDelay = `0s, ${driftDelay}s`;
  
  const knot = document.createElement("div");
  knot.className = "balloon-knot";
  const knotSize = 4 * sizeScale;
  const knotHeight = 6 * sizeScale;
  knot.style.borderLeft = `${knotSize}px solid transparent`;
  knot.style.borderRight = `${knotSize}px solid transparent`;
  knot.style.borderBottom = `${knotHeight}px solid ${randomColor}`;
  knot.style.bottom = `-${knotHeight - 1}px`;
  knot.style.left = `calc(50% - ${knotSize}px)`;
  balloon.appendChild(knot);
  
  balloon.onclick = function() {
    popBalloonElement(balloon, randomColor);
  };

  sky.appendChild(balloon);
  document.getElementById("balloon-count-text").textContent = `🎈 ${balloonCount}`;

  const banner = document.getElementById("balloon-banner");
  if (isGolden) {
    if (banner) {
      banner.textContent = "✨ A RARE GOLDEN BALLOON SPAWNED! ✨";
      banner.style.animation = "wiggle 0.3s infinite alternate";
      setTimeout(() => { banner.style.animation = ""; }, 1500);
    }
    window.sfx.playChime();
  } else if (balloonCount === 5 || balloonCount === 15) {
    if (banner) {
      banner.textContent = `🎈 ${balloonCount} BALLOONS! POP POP POP! 🎈`;
      banner.style.animation = "wiggle 0.3s infinite alternate";
      setTimeout(() => { banner.style.animation = ""; }, 1500);
    }
    window.sfx.playChime();
  } else if (balloonCount === 10 || balloonCount === 20) {
    if (banner) banner.textContent = `🎉 FANTASTIC! ${balloonCount} BALLOONS REACHED! 🎉`;
    window.sfx.playCelebration();
    window.showResultOverlay({
      graphicHTML: '<div style="font-size:6rem;">🎈</div>',
      title: `${balloonCount} BALLOONS REACHED!`,
      desc: "Tap them to pop them all!",
      buttonText: "POP THEM →",
      onNext: null
    });
    window.startConfetti();
  } else {
    if (banner) banner.textContent = "Keep adding and popping balloons!";
  }
}

function popBalloonElement(balloon, color) {
  if (balloon.classList.contains("pop")) return;
  balloon.classList.add("pop");
  
  const isGolden = balloon.dataset.golden === "true";
  const sizeScale = parseFloat(balloon.dataset.size || "1.0");
  
  if (isGolden) {
    window.sfx.playGoldenPop(sizeScale);
  } else {
    window.sfx.playPop(sizeScale);
  }
  
  const sky = document.getElementById("balloon-sky");
  const rect = balloon.getBoundingClientRect();
  const skyRect = sky.getBoundingClientRect();
  const centerX = rect.left - skyRect.left + rect.width / 2;
  const centerY = rect.top - skyRect.top + rect.height / 2;

  const blast = document.createElement("div");
  blast.className = `balloon-blast-ring${isGolden ? " golden" : ""}`;
  blast.style.left = `${centerX}px`;
  blast.style.top = `${centerY}px`;
  blast.style.setProperty("--blast-color", isGolden ? "#ffe066" : color);
  sky.appendChild(blast);
  setTimeout(() => blast.remove(), 760);

  const boom = document.createElement("div");
  boom.className = `balloon-boom${isGolden ? " golden" : ""}`;
  boom.style.left = `${centerX}px`;
  boom.style.top = `${centerY}px`;
  boom.textContent = isGolden ? "🌟 WOW!" : "💥 POP!";
  sky.appendChild(boom);
  setTimeout(() => boom.remove(), 700);

  sky.classList.remove("balloon-shake");
  void sky.offsetWidth;
  sky.classList.add("balloon-shake");
  setTimeout(() => sky.classList.remove("balloon-shake"), 380);
  
  const particleCount = (isGolden ? 52 : 30) + Math.floor(Math.random() * (isGolden ? 14 : 12));
  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement("div");
    p.className = "balloon-particle";
    
    const size = (6 + Math.random() * 10) * Math.min(1.2, Math.max(0.8, sizeScale));
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${centerX - size/2}px`;
    p.style.top = `${centerY - size/2}px`;
    
    const shapeType = Math.floor(Math.random() * 3);
    if (isGolden) {
      if (shapeType === 0) {
        p.textContent = "⭐";
        p.style.color = "#ffd700";
        p.style.fontSize = `${size}px`;
        p.style.textShadow = "0 0 5px #ffd700";
      } else if (shapeType === 1) {
        p.textContent = "✨";
        p.style.color = "#fff7d6";
        p.style.fontSize = `${size}px`;
        p.style.textShadow = "0 0 8px #ffa500";
      } else {
        p.textContent = "★";
        p.style.color = "#ffa500";
        p.style.fontSize = `${size}px`;
      }
    } else {
      if (shapeType === 0) {
        p.style.borderRadius = "50%";
        p.style.backgroundColor = color;
        p.style.boxShadow = `0 0 4px ${color}`;
      } else if (shapeType === 1) {
        p.textContent = "★";
        p.style.color = color;
        p.style.fontSize = `${size}px`;
      } else {
        p.textContent = "✨";
        p.style.color = "#ffffff";
        p.style.textShadow = `0 0 6px ${color}`;
        p.style.fontSize = `${size}px`;
      }
    }
    
    sky.appendChild(p);
    
    const angle = Math.random() * Math.PI * 2;
    const speed = (isGolden ? 135 : 90) + Math.random() * (isGolden ? 165 : 135);
    const dx = Math.cos(angle) * speed;
    const dy = Math.sin(angle) * speed - 20;
    const rot = (Math.random() * 720) - 360;
    const endScale = 0.1 + Math.random() * 0.4;
    
    p.style.setProperty("--dx", `${dx}px`);
    p.style.setProperty("--dy", `${dy}px`);
    p.style.setProperty("--rot", `${rot}deg`);
    p.style.setProperty("--end-scale", `${endScale}`);
    
    const particleDuration = (isGolden ? 0.9 : 0.72) + Math.random() * 0.5;
    p.style.animation = `particle-physics ${particleDuration}s cubic-bezier(0.15, 0.85, 0.3, 1) forwards`;
    
    setTimeout(() => { p.remove(); }, (particleDuration + 0.1) * 1000);
  }
  
  const banner = document.getElementById("balloon-banner");
  if (isGolden && banner) {
    banner.textContent = "✨ RARE GOLDEN POP! MAGICAL! ✨";
    banner.style.animation = "wiggle 0.3s infinite alternate";
    setTimeout(() => { banner.style.animation = ""; }, 1500);
  }
  
  setTimeout(() => {
    balloon.remove();
    const activeBalloons = sky.querySelectorAll(".balloon-element").length;
    document.getElementById("balloon-count-text").textContent = `🎈 ${activeBalloons}`;
    if (activeBalloons === 0) {
      if (banner) banner.textContent = "All popped! Add some more!";
    }
  }, 150);
}

function popAllBalloons() {
  const sky = document.getElementById("balloon-sky");
  if (!sky || isPoppingBalloons) return;
  const balloons = Array.from(sky.querySelectorAll(".balloon-element:not(.pop)"));
  if (balloons.length === 0) return;
  
  isPoppingBalloons = true;
  const banner = document.getElementById("balloon-banner");
  if (banner) banner.textContent = "Popping them all!... 💥";
  
  let current = 0;
  function popNext() {
    if (current >= balloons.length) {
      isPoppingBalloons = false;
      if (banner) banner.textContent = "All balloons popped! 🎈";
      document.getElementById("balloon-count-text").textContent = "🎈 0";
      return;
    }
    const b = balloons[current];
    if (b) {
      popBalloonElement(b, b.style.backgroundColor);
      setTimeout(() => {
        current++;
        popNext();
      }, 200);
    } else {
      current++;
      popNext();
    }
  }
  popNext();
}

function resetBalloons() {
  balloonCount = 0;
  isPoppingBalloons = false;
  const sky = document.getElementById("balloon-sky");
  if (sky) {
    const balloons = sky.querySelectorAll(".balloon-element");
    balloons.forEach(b => b.remove());
  }
  const countEl = document.getElementById("balloon-count-text");
  if (countEl) countEl.textContent = "🎈 0";
  const banner = document.getElementById("balloon-banner");
  if (banner) banner.textContent = "Add balloons and pop them!";
}

// --- Piano Keyboard ---
const PIANO_NOTES = [
  { note: 'C4',  freq: 261.63, type: 'white', label: 'C' },
  { note: 'C#4', freq: 277.18, type: 'black', label: 'C#' },
  { note: 'D4',  freq: 293.66, type: 'white', label: 'D' },
  { note: 'D#4', freq: 311.13, type: 'black', label: 'D#' },
  { note: 'E4',  freq: 329.63, type: 'white', label: 'E' },
  { note: 'F4',  freq: 349.23, type: 'white', label: 'F' },
  { note: 'F#4', freq: 369.99, type: 'black', label: 'F#' },
  { note: 'G4',  freq: 392.00, type: 'white', label: 'G' },
  { note: 'G#4', freq: 415.30, type: 'black', label: 'G#' },
  { note: 'A4',  freq: 440.00, type: 'white', label: 'A' },
  { note: 'A#4', freq: 466.16, type: 'black', label: 'A#' },
  { note: 'B4',  freq: 493.88, type: 'white', label: 'B' },
  { note: 'C5',  freq: 523.25, type: 'white', label: 'C' },
  { note: 'C#5', freq: 554.37, type: 'black', label: 'C#' },
  { note: 'D5',  freq: 587.33, type: 'white', label: 'D' },
  { note: 'D#5', freq: 622.25, type: 'black', label: 'D#' },
  { note: 'E5',  freq: 659.25, type: 'white', label: 'E' },
  { note: 'F5',  freq: 698.46, type: 'white', label: 'F' },
  { note: 'F#5', freq: 739.99, type: 'black', label: 'F#' },
  { note: 'G5',  freq: 783.99, type: 'white', label: 'G' },
  { note: 'G#5', freq: 830.61, type: 'black', label: 'G#' },
  { note: 'A5',  freq: 880.00, type: 'white', label: 'A' },
  { note: 'A#5', freq: 932.33, type: 'black', label: 'A#' },
  { note: 'B5',  freq: 987.77, type: 'white', label: 'B' },
  { note: 'C6',  freq: 1046.50, type: 'white', label: 'C' },
];

const DURATION_META = {
  q: { beats: 1, fill: '#2c3e50', stem: true, flag: false, label: 'quarter' },
  h: { beats: 2, fill: 'none', stroke: '#2c3e50', stem: true, flag: false, label: 'half' },
  e: { beats: 0.5, fill: '#2c3e50', stem: true, flag: true, label: 'eighth' },
  w: { beats: 4, fill: 'none', stroke: '#2c3e50', stem: false, flag: false, label: 'whole' },
};

const PIANO_SONGS = {
  twinkle: {
    name: 'Twinkle Twinkle Little Star',
    notes: [
      ['C4','q'],['C4','q'],['G4','q'],['G4','q'],['A4','q'],['A4','q'],['G4','h'], null,
      ['F4','q'],['F4','q'],['E4','q'],['E4','q'],['D4','q'],['D4','q'],['C4','h'], null,
      ['G4','q'],['G4','q'],['F4','q'],['F4','q'],['E4','q'],['E4','q'],['D4','h'], null,
      ['G4','q'],['G4','q'],['F4','q'],['F4','q'],['E4','q'],['E4','q'],['D4','h'], null,
      ['C4','q'],['C4','q'],['G4','q'],['G4','q'],['A4','q'],['A4','q'],['G4','h'], null,
      ['F4','q'],['F4','q'],['E4','q'],['E4','q'],['D4','q'],['D4','q'],['C4','h'], null,
    ]
  },
  mary: {
    name: 'Mary Had a Little Lamb',
    notes: [
      ['E4','q'],['D4','q'],['C4','q'],['D4','q'],['E4','q'],['E4','q'],['E4','h'], null,
      ['D4','q'],['D4','q'],['D4','q'],['E4','q'],['G4','q'],['G4','h'], null,
      ['E4','q'],['D4','q'],['C4','q'],['D4','q'],['E4','q'],['E4','q'],['E4','h'], null,
      ['E4','q'],['D4','q'],['D4','q'],['E4','q'],['D4','q'],['C4','h'], null,
    ]
  },
  row: {
    name: 'Row, Row, Row Your Boat',
    notes: [
      ['C4','q'],['C4','q'],['C4','q'],['D4','q'],['E4','h'], null,
      ['E4','q'],['D4','q'],['E4','q'],['F4','q'],['G4','h'], null,
      ['C5','q'],['C5','q'],['C5','q'],['G4','q'],['G4','q'],['G4','q'],['E4','q'],['E4','q'],['E4','q'],['C4','q'],['C4','q'],['C4','h'], null,
      ['G4','q'],['F4','q'],['E4','q'],['D4','q'],['C4','h'], null,
    ]
  }
};
const PIANO_NOTE_Y = {
  C4: 95, D4: 87.5, E4: 80, F4: 72.5, G4: 65, A4: 57.5, B4: 50,
  C5: 42.5, D5: 35, E5: 27.5, F5: 20, G5: 12.5, A5: 5, B5: -2.5, C6: -10
};
const PIANO_VOICES = {
  piano:     { emoji: '🎹', name: 'Piano' },
  xylophone: { emoji: '🎵', name: 'Xylophone' },
  harmonica: { emoji: '🎶', name: 'Harmonica' },
  saxophone: { emoji: '🎷', name: 'Saxophone' },
  kazoo:     { emoji: '🎺', name: 'Kazoo' },
  accordion: { emoji: '🪗', name: 'Accordion' }
};
let selectedPianoVoice = 'piano';
let pianoSong = null;
let pianoPlaying = false;
let pianoPlaybackTimeouts = [];
let pianoCurrentIndex = 0;
let pianoNotationMap = {};

function initPiano() {
  const keyboard = document.getElementById('piano-keyboard');
  const notation = document.getElementById('piano-notation');
  if (!keyboard || !notation) return;
  renderPianoKeyboard();
  renderPianoVoiceSelector();
  resetPiano();
}

function renderPianoVoiceSelector() {
  const container = document.getElementById('piano-voice-selector');
  if (!container) return;
  container.innerHTML = Object.entries(PIANO_VOICES).map(([key, meta]) =>
    `<button class="piano-voice-btn ${key === selectedPianoVoice ? 'active' : ''}" onclick="selectPianoVoice('${key}')" aria-label="${meta.name}">${meta.emoji}<span>${meta.name}</span></button>`
  ).join('');
}

function selectPianoVoice(voice) {
  if (!PIANO_VOICES[voice]) return;
  selectedPianoVoice = voice;
  renderPianoVoiceSelector();
  if (window.sfx) { window.sfx.init(); window.sfx.playPianoVoice(selectedPianoVoice, 440, 0.25); }
}

function renderPianoKeyboard() {
  const keyboard = document.getElementById('piano-keyboard');
  if (!keyboard) return;
  keyboard.innerHTML = '';
  const whiteKeyCount = PIANO_NOTES.filter(n => n.type === 'white').length; // 15
  const whiteWidthPct = 100 / whiteKeyCount;
  const blackWidthPct = whiteWidthPct * 0.6;
  let whiteIndex = 0;

  PIANO_NOTES.forEach((n, i) => {
    if (n.type === 'white') {
      const key = document.createElement('div');
      key.className = 'piano-key white';
      key.dataset.note = n.note;
      key.onclick = () => playPianoNote(n.note);
      const label = document.createElement('span');
      label.textContent = n.label + (n.note.startsWith('C') ? n.note.slice(1) : '');
      key.appendChild(label);
      keyboard.appendChild(key);
      whiteIndex++;
    } else {
      // Black key is positioned between the previous white key and the next white key.
      // Place it based on the preceding white key index.
      const precedingWhiteIndex = whiteIndex - 1;
      const leftPct = (precedingWhiteIndex + 1) * whiteWidthPct - (blackWidthPct / 2);
      const key = document.createElement('div');
      key.className = 'piano-key black';
      key.dataset.note = n.note;
      key.onclick = () => playPianoNote(n.note);
      key.style.left = `${leftPct}%`;
      key.style.width = `${blackWidthPct}%`;
      const label = document.createElement('span');
      label.textContent = n.label;
      key.appendChild(label);
      keyboard.appendChild(key);
    }
  });
}

function renderPianoNotation() {
  const notation = document.getElementById('piano-notation');
  if (!notation) return;
  notation.innerHTML = '';
  pianoNotationMap = {};

  if (!pianoSong) {
    const freeText = document.createElement('div');
    freeText.className = 'piano-notation-text';
    freeText.textContent = 'Tap the keys to play!';
    notation.appendChild(freeText);
    return;
  }

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('viewBox', '0 0 1000 100');

  // Staff lines
  for (let i = 0; i < 5; i++) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', '0');
    line.setAttribute('y1', String(20 + i * 15));
    line.setAttribute('x2', '1000');
    line.setAttribute('y2', String(20 + i * 15));
    line.setAttribute('stroke', '#2c3e50');
    line.setAttribute('stroke-width', '2');
    svg.appendChild(line);
  }

  // Treble clef
  const clef = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  clef.setAttribute('x', '10');
  clef.setAttribute('y', '72');
  clef.setAttribute('font-size', '60');
  clef.setAttribute('fill', '#2c3e50');
  clef.textContent = '𝄞';
  svg.appendChild(clef);

  const notes = pianoSong.notes;
  const numNotes = notes.length;

  // Calculate total beats for proportional spacing
  const noteBeats = notes.map(n => {
    if (n === null) return 1;
    const m = DURATION_META[n[1]];
    return m ? m.beats : 1;
  });
  const totalBeats = noteBeats.reduce((a, b) => a + b, 0);

  const marginLeft = 70;
  const marginTail = 20;
  const usableWidth = 1000 - marginLeft - marginTail;
  const beatUnit = usableWidth / totalBeats;

  let beatAccum = 0;
  let prevMeasure = 0;

  notes.forEach((note, idx) => {
    const beats = noteBeats[idx];
    const x = marginLeft + (beatAccum + beats / 2) * beatUnit;
    const isRest = note === null;
    const pitch = isRest ? null : note[0];

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'piano-note-group');
    g.setAttribute('data-index', String(idx));
    if (isRest) g.setAttribute('data-rest', 'true');
    else g.dataset.note = pitch;

    if (!isRest) {
      const duration = note[1];
      const meta = DURATION_META[duration] || DURATION_META.q;
      const y = PIANO_NOTE_Y[pitch] ?? 50;
      const stemUp = y >= 50;
      const headRx = 9;
      const headRy = 7;
      const stemLen = 35;
      const stemX = stemUp ? x + headRx : x - headRx;

      // Ledger lines
      if (y > 80) {
        const ledger = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        ledger.setAttribute('x1', String(x - 12));
        ledger.setAttribute('y1', '95');
        ledger.setAttribute('x2', String(x + 12));
        ledger.setAttribute('y2', '95');
        ledger.setAttribute('stroke', '#2c3e50');
        ledger.setAttribute('stroke-width', '2');
        g.appendChild(ledger);
      } else if (y < 20) {
        const ledger = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        ledger.setAttribute('x1', String(x - 12));
        ledger.setAttribute('y1', '12.5');
        ledger.setAttribute('x2', String(x + 12));
        ledger.setAttribute('y2', '12.5');
        ledger.setAttribute('stroke', '#2c3e50');
        ledger.setAttribute('stroke-width', '2');
        g.appendChild(ledger);
      }

      // Note head — filled for quarter/eighth, hollow for half/whole
      const head = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
      head.setAttribute('cx', String(x));
      head.setAttribute('cy', String(y));
      head.setAttribute('rx', String(headRx));
      head.setAttribute('ry', String(headRy));
      head.setAttribute('fill', meta.fill || '#2c3e50');
      if (meta.stroke) head.setAttribute('stroke', meta.stroke);
      head.setAttribute('stroke-width', '2');
      head.setAttribute('class', 'piano-note-head');
      g.appendChild(head);

      // Stem
      if (meta.stem) {
        const stem = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        stem.setAttribute('x1', String(stemX));
        stem.setAttribute('y1', String(y));
        stem.setAttribute('x2', String(stemX));
        stem.setAttribute('y2', String(stemUp ? y - stemLen : y + stemLen));
        stem.setAttribute('stroke', '#2c3e50');
        stem.setAttribute('stroke-width', '3');
        stem.setAttribute('class', 'piano-note-stem');
        g.appendChild(stem);

        // Flag for eighth notes
        if (meta.flag) {
          const fy = stemUp ? y - stemLen : y + stemLen;
          const flagD = stemUp
            ? `M ${stemX} ${fy} Q ${stemX + 14} ${fy + 8} ${stemX + 10} ${fy + 20} Q ${stemX + 5} ${fy + 12} ${stemX} ${fy + 10} Z`
            : `M ${stemX} ${fy} Q ${stemX - 14} ${fy - 8} ${stemX - 10} ${fy - 20} Q ${stemX - 5} ${fy - 12} ${stemX} ${fy - 10} Z`;
          const flag = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          flag.setAttribute('d', flagD);
          flag.setAttribute('fill', '#2c3e50');
          flag.setAttribute('class', 'piano-note-flag');
          g.appendChild(flag);
        }
      }
    } else {
      // Quarter rest symbol
      const restText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      restText.setAttribute('x', String(x));
      restText.setAttribute('y', '55');
      restText.setAttribute('text-anchor', 'middle');
      restText.setAttribute('font-size', '40');
      restText.setAttribute('fill', '#2c3e50');
      restText.setAttribute('class', 'piano-rest-symbol');
      restText.textContent = '𝄽';
      g.appendChild(restText);
    }

    // Vertical marker for current note
    const marker = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    marker.setAttribute('x1', String(x));
    marker.setAttribute('y1', '0');
    marker.setAttribute('x2', String(x));
    marker.setAttribute('y2', '100');
    marker.setAttribute('stroke', '#e30413');
    marker.setAttribute('stroke-width', '3');
    marker.setAttribute('class', 'piano-note-marker');
    g.appendChild(marker);

    svg.appendChild(g);

    if (!isRest) {
      pianoNotationMap[pitch] = pianoNotationMap[pitch] || [];
      pianoNotationMap[pitch].push({ index: idx, element: g });
      // Hover: highlight corresponding keyboard key
      g.addEventListener('mouseenter', () => {
        const key = document.querySelector(`.piano-key[data-note="${pitch}"]`);
        if (key) key.classList.add('hovered');
      });
      g.addEventListener('mouseleave', () => {
        document.querySelectorAll('.piano-key.hovered').forEach(k => k.classList.remove('hovered'));
      });
      // Click: play the note
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        playPianoNote(pitch);
      });
    }

    // Bar lines at measure boundaries (every 4 beats)
    beatAccum += beats;
    const currentMeasure = Math.floor(beatAccum / 4);
    if (currentMeasure > prevMeasure && idx + 1 < numNotes) {
      const barX = marginLeft + beatAccum * beatUnit;
      const barLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      barLine.setAttribute('x1', String(barX));
      barLine.setAttribute('y1', '20');
      barLine.setAttribute('x2', String(barX));
      barLine.setAttribute('y2', '80');
      barLine.setAttribute('stroke', '#7f8c8d');
      barLine.setAttribute('stroke-width', '2');
      svg.appendChild(barLine);
    }
    prevMeasure = currentMeasure;
  });

  notation.appendChild(svg);
}

function selectPianoSong(key) {
  stopPianoSong();
  if (key === 'random') {
    const keys = Object.keys(PIANO_SONGS);
    key = keys[Math.floor(Math.random() * keys.length)];
  }
  pianoSong = PIANO_SONGS[key] || null;
  pianoCurrentIndex = 0;
  pianoPlaying = false;
  renderPianoNotation();
  highlightSongNote(0);
  updatePianoTarget();
  if (pianoSong && pianoSong.notes[0] === null) {
    setTimeout(() => advancePianoSong(), 500);
  }
}

function playPianoSong() {
  if (!pianoSong || pianoPlaying) return;
  pianoPlaying = true;
  pianoPlaybackTimeouts = [];
  clearPianoTarget();
  const tempo = 650;
  pianoSong.notes.forEach((note, idx) => {
    const timeout = setTimeout(() => {
      if (!pianoPlaying) return;
      pianoCurrentIndex = idx;
      if (note !== null) {
        const pitch = note[0];
        const data = PIANO_NOTES.find(n => n.note === pitch);
        if (data && window.sfx) window.sfx.playPianoVoice(selectedPianoVoice, data.freq, 0.5);
        const key = document.querySelector(`.piano-key[data-note="${pitch}"]`);
        if (key) { key.classList.add('active'); setTimeout(() => key.classList.remove('active'), 300); }
      }
      highlightSongNote(idx);
    }, idx * tempo);
    pianoPlaybackTimeouts.push(timeout);
  });
  const finishTimeout = setTimeout(() => {
    pianoPlaying = false;
    pianoCurrentIndex = 0;
    highlightSongNote(0);
    updatePianoTarget();
  }, pianoSong.notes.length * tempo + 500);
  pianoPlaybackTimeouts.push(finishTimeout);
}
function playPianoNote(note) {
  const data = PIANO_NOTES.find(n => n.note === note);
  if (!data) return;
  if (pianoSong && !pianoPlaying) {
    const expected = pianoSong.notes[pianoCurrentIndex];
    if (expected === null) {
      // Rest period — play note freely, don't interact with play-along
      if (window.sfx) window.sfx.playPianoVoice(selectedPianoVoice, data.freq, 0.5);
    } else if (note === expected[0]) {
      // Correct key — advance to next note
      if (window.sfx) window.sfx.playPianoVoice(selectedPianoVoice, data.freq, 0.5);
      const key = document.querySelector(`.piano-key[data-note="${note}"]`);
      if (key) { key.classList.add('active'); setTimeout(() => key.classList.remove('active'), 300); }
      advancePianoSong();
    } else {
      // Wrong key — play the note's tone, don't advance
      if (window.sfx) window.sfx.playPianoVoice(selectedPianoVoice, data.freq, 0.4);
      const key = document.querySelector(`.piano-key[data-note="${note}"]`);
      if (key) { key.classList.add('active'); setTimeout(() => key.classList.remove('active'), 200); }
    }
    return;
  }
  // Free play
  if (window.sfx) window.sfx.playPianoVoice(selectedPianoVoice, data.freq, 0.6);
  const key = document.querySelector(`.piano-key[data-note="${note}"]`);
  if (key) { key.classList.add('active'); setTimeout(() => key.classList.remove('active'), 300); }
}
function highlightSongNote(idx) {
  if (!pianoSong) return;
  const groups = document.querySelectorAll('.piano-note-group');
  groups.forEach(g => g.classList.remove('active', 'current'));
  const group = groups[idx];
  if (group) group.classList.add('active', 'current');
}
function advancePianoSong() {
  if (!pianoSong || pianoPlaying) return;
  pianoCurrentIndex++;
  if (pianoCurrentIndex >= pianoSong.notes.length) {
    pianoCurrentIndex = 0;
    if (window.sfx && typeof window.sfx.playCelebration === 'function') window.sfx.playCelebration();
    highlightSongNote(0);
    updatePianoTarget();
    return;
  }
  highlightSongNote(pianoCurrentIndex);
  const current = pianoSong.notes[pianoCurrentIndex];
  if (current === null) {
    setTimeout(() => advancePianoSong(), 500);
  } else {
    updatePianoTarget();
  }
}

function updatePianoTarget() {
  clearPianoTarget();
  if (!pianoSong || pianoPlaying) return;
  const current = pianoSong.notes[pianoCurrentIndex];
  if (current !== null) {
    const key = document.querySelector(`.piano-key[data-note="${current[0]}"]`);
    if (key) key.classList.add('target');
  }
}

function clearPianoTarget() {
  document.querySelectorAll('.piano-key.target').forEach(k => k.classList.remove('target'));
}

function stopPianoSong() {
  pianoPlaying = false;
  pianoPlaybackTimeouts.forEach(id => clearTimeout(id));
  pianoPlaybackTimeouts = [];
  document.querySelectorAll('.piano-key.active, .piano-key.target').forEach(k => k.classList.remove('active', 'target'));
  document.querySelectorAll('.piano-note-group.active, .piano-note-group.current').forEach(g => g.classList.remove('active', 'current'));
}

function resetPiano() {
  stopPianoSong();
  pianoSong = null;
  pianoCurrentIndex = 0;
  clearPianoTarget();
  const notation = document.getElementById('piano-notation');
  if (notation) {
    notation.innerHTML = '';
    const freeText = document.createElement('div');
    freeText.className = 'piano-notation-text';
    freeText.textContent = 'Choose a song below or tap the keys!';
    notation.appendChild(freeText);
  }
  renderPianoKeyboard();
}

// --- Music Memory ---
const MEMORY_EMOJIS = ['🍎','🍌','🍇','🍉','🍓','🍍','🍈','🌽','🍕','🍦','🍪','🍭','🎂','🍩','🍫','🍊','🍐','🍒','🍑','🍋','🐸','⭐','🌟','🎈','🎁','🎸','🐱','🐶','🐰','🚀','🐙','🐟','🐠','🐌','🐝','🐞','🐴','🐗','🐔','🐧','🐦','🐤','🐜','🐢','🐍','🐳','🐬','🐛','🌻','🌺','🌸','🌹','🌷','🌵','🎄','🎃','🎀','🎉','🎊','🎓'];

const MEMORY_NOTES = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00,
  A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25,
  F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77, C6: 1046.50
};
const MEMORY_BACKS = ['?','★','●','♥','♦','♣','♠','◆','▲','▼'];
const MEMORY_BACK_COLORS = ['#9b59b6','#e74c3c','#3498db','#2ecc71','#f39c12','#1abc9c','#e67e22','#34495e','#8e44ad','#c0392b'];

let memoryCards = [];
let memoryFlipped = [];
let memoryMatched = [];
let memoryLocked = false;

function initMemoryGame() {
  resetMemoryGame();
}

function resetMemoryGame() {
  memoryCards = [];
  memoryFlipped = [];
  memoryMatched = [];
  memoryLocked = false;

  const stage = document.getElementById('memory-stage');
  if (!stage) return;
  stage.innerHTML = '';

  const emojis = shuffleArray([...MEMORY_EMOJIS]);
  const notes = shuffleArray(Object.keys(MEMORY_NOTES));
  const roundBack = MEMORY_BACKS[Math.floor(Math.random() * MEMORY_BACKS.length)];
  const roundBackColor = MEMORY_BACK_COLORS[Math.floor(Math.random() * MEMORY_BACK_COLORS.length)];
  for (let i = 0; i < 15; i++) {
    const emoji = emojis[i % emojis.length];
    const note = notes[i % notes.length];
    memoryCards.push({ emoji, note, id: i * 2, back: roundBack, backColor: roundBackColor });
    memoryCards.push({ emoji, note, id: i * 2 + 1, back: roundBack, backColor: roundBackColor });
  }
  memoryCards = shuffleArray(memoryCards);

  const grid = document.createElement('div');
  grid.className = 'memory-grid';
  memoryCards.forEach((card, index) => {
    const el = document.createElement('div');
    el.className = 'memory-card';
    el.dataset.index = String(index);
    el.textContent = card.back;
    el.style.setProperty('--card-back', card.backColor);
    el.onclick = () => handleMemoryCardClick(index);
    grid.appendChild(el);
  });
  stage.appendChild(grid);
}

function handleMemoryCardClick(index) {
  if (memoryLocked || memoryMatched.includes(index) || memoryFlipped.includes(index)) return;

  const card = memoryCards[index];
  const el = document.querySelector(`.memory-card[data-index="${index}"]`);
  if (!el || !card) return;

  el.classList.add('flipped');
  el.textContent = card.emoji;
  if (typeof twemoji !== 'undefined') twemoji.parse(el);
  memoryFlipped.push(index);

  if (window.sfx && typeof window.sfx.playTone === 'function') {
    const freq = MEMORY_NOTES[card.note] || 440;
    window.sfx.playTone(freq, 0.4);
  }

  if (memoryFlipped.length === 2) {
    memoryLocked = true;
    const [i1, i2] = memoryFlipped;
    const c1 = memoryCards[i1];
    const c2 = memoryCards[i2];

    if (c1.emoji === c2.emoji) {
      setTimeout(() => {
        document.querySelector(`.memory-card[data-index="${i1}"]`).classList.add('matched');
        document.querySelector(`.memory-card[data-index="${i2}"]`).classList.add('matched');
        memoryMatched.push(i1, i2);
        memoryFlipped = [];
        memoryLocked = false;
        if (window.sfx && typeof window.sfx.playWin === 'function') window.sfx.playWin();
        if (memoryMatched.length === memoryCards.length) {
          setTimeout(() => {
            if (window.sfx && typeof window.sfx.playCelebration === 'function') window.sfx.playCelebration();
            showMemoryWin();
          }, 400);
        }
      }, 400);
    } else {
      setTimeout(() => {
        const el1 = document.querySelector(`.memory-card[data-index="${i1}"]`);
        const el2 = document.querySelector(`.memory-card[data-index="${i2}"]`);
        if (el1) { el1.classList.remove('flipped'); el1.textContent = c1.back; el1.style.setProperty('--card-back', c1.backColor); }
        if (el2) { el2.classList.remove('flipped'); el2.textContent = c2.back; el2.style.setProperty('--card-back', c2.backColor); }
        memoryFlipped = [];
        memoryLocked = false;
        if (window.sfx && typeof window.sfx.playRandomError === 'function') window.sfx.playRandomError();
      }, 1200);
    }
  }
}

function showMemoryWin() {
  const stage = document.getElementById('memory-stage');
  if (!stage) return;
  const banner = document.createElement('div');
  banner.className = 'mini-title';
  banner.style.cssText = 'position:absolute;background:#fff;border:4px solid var(--eh-red);border-radius:18px;padding:18px 36px;box-shadow:0 8px 24px rgba(0,0,0,0.2);';
  banner.textContent = '🎉 You matched them all!';
  stage.appendChild(banner);
  setTimeout(() => banner.remove(), 3000);
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
