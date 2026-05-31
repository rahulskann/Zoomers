// ═══════════════════════════════════════════════════════════════
// SPRITES.JS — Canvas-based pixel art character sprites
// Each function draws a character onto a <canvas> element.
// To add a new character: add a new drawXxx(canvas, mood) function.
// mood: 'neutral' | 'happy' | 'worried' | 'stern' | 'excited'
// ═══════════════════════════════════════════════════════════════

// ── SHARED PIXEL HELPERS ──────────────────────────────────────
function px(ctx, color, x, y, w=1, h=1, scale=1) {
  ctx.fillStyle = color;
  ctx.fillRect(x*scale, y*scale, w*scale, h*scale);
}

function createSpriteCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  c.style.imageRendering = 'pixelated';
  return c;
}

// ── ZARA — CS Mentor (cyan hair, lab coat) ────────────────────
// Used in: CS Fundamentals track
function drawZara(canvas, mood='neutral') {
  const S = 4, W = canvas.width, H = canvas.height;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,W,H);
  const sc = Math.floor(H / 64); // scale to canvas height

  function p(col, x, y, w=1, h=1) { px(ctx, col, x, y, w, h, sc); }

  // Hair (cyan pixelated)
  p('#00e5cc', 6, 2, 12, 1);
  p('#00e5cc', 5, 3, 14, 3);
  p('#00c4b0', 4, 4, 2, 4); // left side hair
  p('#00c4b0', 18, 4, 2, 6); // right side hair
  p('#00e5cc', 5, 6, 2, 2);

  // Face
  const face = '#f5d5b8';
  p(face, 6, 6, 12, 10);
  p(face, 5, 8, 1, 6);
  p(face, 19, 8, 1, 6);

  // Eyes based on mood
  if (mood === 'happy' || mood === 'excited') {
    // Happy arc eyes
    p('#1a1a2e', 8, 10, 3, 1); p('#1a1a2e', 8, 11, 1, 1); p('#1a1a2e', 10, 11, 1, 1);
    p('#1a1a2e', 14, 10, 3, 1); p('#1a1a2e', 14, 11, 1, 1); p('#1a1a2e', 16, 11, 1, 1);
  } else if (mood === 'worried') {
    p('#1a1a2e', 8, 11, 3, 2); p('#00e5ff', 9, 11, 1, 1); // left eye
    p('#1a1a2e', 14, 11, 3, 2); p('#00e5ff', 15, 11, 1, 1); // right eye
    p('#1a1a2e', 9, 10, 1, 1); p('#1a1a2e', 15, 10, 1, 1); // worried brow tilt
  } else if (mood === 'stern') {
    p('#1a1a2e', 8, 11, 3, 2); p('#00e5ff', 9, 12, 1, 1);
    p('#1a1a2e', 14, 11, 3, 2); p('#00e5ff', 15, 12, 1, 1);
    p('#1a1a2e', 7, 10, 5, 1); p('#1a1a2e', 14, 10, 5, 1); // stern brows
  } else {
    p('#1a1a2e', 8, 11, 3, 2); p('#00e5ff', 9, 11, 1, 1);
    p('#1a1a2e', 14, 11, 3, 2); p('#00e5ff', 15, 11, 1, 1);
    p('#1a1a2e', 8, 10, 3, 1); p('#1a1a2e', 14, 10, 3, 1); // normal brows
  }

  // Nose
  p(face === '#f5d5b8' ? '#e0b89a' : '#ccc', 12, 13, 1, 2);

  // Mouth
  if (mood === 'happy' || mood === 'excited') {
    p('#c0604a', 9, 15, 6, 1); p('#c0604a', 8, 16, 2, 1); p('#c0604a', 14, 16, 2, 1);
    p('#ffc0a8', 10, 16, 4, 1);
  } else if (mood === 'worried') {
    p('#c0604a', 9, 16, 6, 1); p('#c0604a', 8, 15, 2, 1); p('#c0604a', 14, 15, 2, 1);
  } else {
    p('#c0604a', 9, 15, 6, 1);
  }

  // Neck
  p(face, 11, 16, 4, 3);

  // Lab coat body
  const coat = '#dde8f0';
  const coatShadow = '#b0c4d4';
  p(coat, 3, 19, 18, 20);
  p(coatShadow, 3, 19, 3, 20); // left lapel shadow
  p(coatShadow, 18, 19, 3, 20); // right lapel shadow
  p('#2255cc', 9, 19, 6, 18); // shirt under coat (blue)
  // Coat buttons
  p('#aabbcc', 11, 22, 2, 1); p('#aabbcc', 11, 26, 2, 1); p('#aabbcc', 11, 30, 2, 1);

  // Pocket (left)
  p(coatShadow, 4, 25, 4, 5); p('#00e5cc', 5, 25, 2, 1); // cyan pen in pocket

  // Arms
  p(coat, 1, 19, 2, 14); p(coat, 21, 19, 2, 14); // upper arms
  p(face, 1, 31, 2, 3); p(face, 21, 31, 2, 3); // hands

  // Legs
  p('#1a2266', 7, 39, 5, 14); p('#1a2266', 12, 39, 5, 14); // pants
  p('#111', 7, 51, 5, 2); p('#111', 12, 51, 5, 2); // shoes

  // Excited sparkle
  if (mood === 'excited') {
    p('#f7d94c', 1, 6, 2, 2); p('#f7d94c', 21, 4, 2, 2); p('#f7d94c', 22, 8, 1, 1);
  }
}

// ── KODA — Software Dev (hoodie, messy hair) ─────────────────
// Used in: Software Dev track
function drawKoda(canvas, mood='neutral') {
  const S = 4, H = canvas.height;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,H);
  const sc = Math.floor(H / 64);
  function p(col, x, y, w=1, h=1) { px(ctx, col, x, y, w, h, sc); }

  // Messy dark hair
  const hair = '#2a1a0a';
  p(hair, 5, 2, 14, 4);
  p(hair, 4, 3, 3, 6);
  p(hair, 17, 3, 3, 6);
  p(hair, 7, 1, 3, 2); p(hair, 12, 0, 3, 2); p(hair, 16, 2, 2, 2); // spiky bits
  p('#3d2810', 9, 2, 5, 3);

  // Face
  const face = '#f0d0b0';
  p(face, 6, 6, 12, 10);
  p(face, 5, 8, 1, 6); p(face, 19, 8, 1, 6);

  // Eyes
  if (mood === 'happy' || mood === 'excited') {
    p('#1a1a1a', 8, 10, 3, 1); p('#1a1a1a', 8, 11, 1, 1); p('#1a1a1a', 10, 11, 1, 1);
    p('#1a1a1a', 14, 10, 3, 1); p('#1a1a1a', 14, 11, 1, 1); p('#1a1a1a', 16, 11, 1, 1);
  } else if (mood === 'worried') {
    p('#1a1a1a', 8, 10, 3, 2); p('#39ff14', 9, 10, 1, 1);
    p('#1a1a1a', 14, 10, 3, 2); p('#39ff14', 15, 10, 1, 1);
    p('#1a1a1a', 8, 9, 4, 1); // furrowed brow
  } else {
    p('#1a1a1a', 8, 10, 3, 2); p('#39ff14', 9, 11, 1, 1);
    p('#1a1a1a', 14, 10, 3, 2); p('#39ff14', 15, 11, 1, 1);
    p('#1a1a1a', 7, 9, 5, 1); p('#1a1a1a', 14, 9, 4, 1);
  }

  // Stubble
  p('#5a3a20', 8, 14, 1, 1); p('#5a3a20', 11, 14, 1, 1); p('#5a3a20', 14, 14, 1, 1);

  // Mouth
  if (mood === 'happy' || mood === 'excited') {
    p('#c06040', 9, 15, 6, 1); p('#ffa080', 10, 16, 4, 1);
  } else {
    p('#a05040', 10, 15, 4, 1);
  }

  // Neck
  p(face, 11, 16, 4, 3);

  // Hoodie (dark green with kangaroo pocket)
  const hood = '#1a3a20';
  const hoodLight = '#2a5a30';
  p(hood, 3, 19, 18, 22);
  p(hoodLight, 4, 19, 16, 2); // shoulder highlight
  // Hood drawstrings
  p('#f7d94c', 11, 19, 1, 6); p('#f7d94c', 13, 19, 1, 6);
  // Kangaroo pocket
  p('#143018', 7, 30, 10, 6); p('#1a3820', 8, 31, 8, 4);
  // Logo on hoodie (small pixel "</>")
  p('#39ff14', 8, 23, 1, 1); p('#39ff14', 9, 24, 1, 1); p('#39ff14', 8, 25, 1, 1);
  p('#39ff14', 13, 23, 1, 1); p('#39ff14', 12, 24, 1, 1); p('#39ff14', 13, 25, 1, 1);
  p('#39ff14', 11, 23, 1, 3);

  // Arms
  p(hood, 1, 19, 2, 18); p(hood, 21, 19, 2, 18);
  p(face, 1, 35, 2, 3); p(face, 21, 35, 2, 3);

  // Jeans
  p('#1e3a60', 7, 41, 5, 14); p('#1e3a60', 12, 41, 5, 14);
  p('#172a4a', 11, 41, 2, 14); // center seam
  p('#0f1a2e', 7, 53, 5, 2); p('#0f1a2e', 12, 53, 5, 2); // sneakers

  if (mood === 'excited') {
    p('#39ff14', 0, 10, 1, 1); p('#39ff14', 23, 12, 1, 1); p('#39ff14', 1, 18, 1, 1);
  }
}

// ── NOVA — Security Expert (red hair, tactical vest) ─────────
// Used in: Security track
function drawNova(canvas, mood='neutral') {
  const H = canvas.height;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,H);
  const sc = Math.floor(H / 64);
  function p(col, x, y, w=1, h=1) { px(ctx, col, x, y, w, h, sc); }

  // Red hair (shoulder length, asymmetric)
  p('#cc1a00', 5, 2, 14, 3);
  p('#dd2200', 4, 3, 2, 10);
  p('#cc1a00', 18, 3, 2, 7);
  p('#aa1500', 3, 5, 2, 8);
  p('#cc1a00', 5, 3, 12, 5);
  p('#ee3300', 6, 2, 10, 2); // highlight

  // Face
  const face = '#e8c8a8';
  p(face, 6, 7, 12, 9);
  p(face, 5, 9, 1, 6); p(face, 19, 9, 1, 5);

  // Eyes — sharp/intense
  if (mood === 'happy') {
    p('#1a1a1a', 8, 11, 3, 1); p('#1a1a1a', 8, 12, 1, 1); p('#1a1a1a', 10, 12, 1, 1);
    p('#1a1a1a', 14, 11, 3, 1); p('#1a1a1a', 14, 12, 1, 1); p('#1a1a1a', 16, 12, 1, 1);
  } else if (mood === 'stern' || mood === 'worried') {
    p('#1a1a1a', 8, 11, 3, 2); p('#ff2d78', 9, 11, 1, 1);
    p('#1a1a1a', 14, 11, 3, 2); p('#ff2d78', 15, 11, 1, 1);
    p('#1a1a1a', 7, 10, 5, 1); p('#1a1a1a', 13, 10, 5, 1); // angled stern brow
  } else {
    p('#1a1a1a', 8, 11, 3, 2); p('#ff2d78', 9, 11, 1, 1);
    p('#1a1a1a', 14, 11, 3, 2); p('#ff2d78', 15, 11, 1, 1);
    p('#1a1a1a', 8, 10, 3, 1); p('#1a1a1a', 14, 10, 3, 1);
  }

  // Nose + mouth
  p('#c8a888', 12, 13, 1, 2);
  if (mood === 'happy') {
    p('#b05040', 9, 15, 6, 1); p('#cc6050', 10, 16, 4, 1);
  } else if (mood === 'stern') {
    p('#b05040', 9, 15, 6, 1); p('#1a1a1a', 9, 16, 2, 1); p('#1a1a1a', 13, 16, 2, 1);
  } else {
    p('#b05040', 10, 15, 4, 1);
  }

  // Neck
  p(face, 11, 16, 4, 3);

  // Tactical vest (dark with straps)
  p('#1a1a1a', 3, 19, 18, 22); // base
  p('#2a2a2a', 4, 19, 16, 2);  // shoulder
  p('#cc1a00', 10, 19, 4, 2);  // red collar
  // Vest straps (yellow)
  p('#cc8800', 6, 21, 2, 16); p('#16, 21', 2, 16);
  p('#cc8800', 16, 21, 2, 16);
  // Pockets
  p('#111', 4, 25, 4, 5); p('#111', 16, 25, 4, 5);
  p('#333', 5, 26, 2, 3); p('#333', 17, 26, 2, 3);
  // Badge / patch
  p('#cc1a00', 8, 27, 8, 4); p('#ff2d78', 11, 28, 2, 2);

  // Arms
  p('#1a1a1a', 1, 19, 2, 18); p('#1a1a1a', 21, 19, 2, 18);
  p(face, 1, 35, 2, 3); p(face, 21, 35, 2, 3);

  // Tactical pants (dark)
  p('#222', 7, 41, 5, 14); p('#222', 12, 41, 5, 14);
  p('#333', 6, 44, 2, 5); p('#333', 16, 44, 2, 5); // thigh pockets
  p('#111', 7, 53, 5, 2); p('#111', 12, 53, 5, 2);

  if (mood === 'excited') {
    p('#ff2d78', 1, 8, 1, 1); p('#ff2d78', 22, 6, 1, 1); p('#ff2d78', 0, 14, 1, 1);
  }
}

// ── ATLAS — Full-Stack Veteran (older, grey streaks, smart casual) ──
// Used in: Full Stack track
function drawAtlas(canvas, mood='neutral') {
  const H = canvas.height;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,H);
  const sc = Math.floor(H / 64);
  function p(col, x, y, w=1, h=1) { px(ctx, col, x, y, w, h, sc); }

  // Hair — dark with grey streaks, neat
  p('#2a2a2a', 5, 2, 14, 4);
  p('#2a2a2a', 4, 3, 2, 6); p('#2a2a2a', 18, 3, 2, 6);
  p('#888', 7, 2, 2, 3); p('#888', 14, 2, 2, 3); // grey streaks
  p('#1a1a1a', 5, 5, 14, 2);

  // Face — slightly older, stubble
  const face = '#d4a880';
  p(face, 6, 7, 12, 10);
  p(face, 5, 9, 1, 6); p(face, 19, 9, 1, 6);

  // Laugh lines
  p('#b88860', 6, 13, 1, 2); p('#b88860', 18, 13, 1, 2);

  // Eyes — experienced, kind
  if (mood === 'happy' || mood === 'excited') {
    p('#1a1a1a', 8, 10, 3, 1); p('#1a1a1a', 8, 11, 1, 1); p('#1a1a1a', 10, 11, 1, 1);
    p('#1a1a1a', 14, 10, 3, 1); p('#1a1a1a', 14, 11, 1, 1); p('#1a1a1a', 16, 11, 1, 1);
  } else if (mood === 'stern') {
    p('#1a1a1a', 8, 10, 3, 2); p('#b44aff', 9, 10, 1, 1);
    p('#1a1a1a', 14, 10, 3, 2); p('#b44aff', 15, 10, 1, 1);
    p('#555', 7, 9, 5, 1); p('#555', 13, 9, 5, 1);
  } else {
    p('#1a1a1a', 8, 10, 3, 2); p('#b44aff', 9, 11, 1, 1);
    p('#1a1a1a', 14, 10, 3, 2); p('#b44aff', 15, 11, 1, 1);
    p('#555', 8, 9, 3, 1); p('#555', 14, 9, 3, 1);
  }

  // Stubble
  p('#6a4a2a', 7, 15, 1, 1); p('#6a4a2a', 10, 15, 1, 1); p('#6a4a2a', 13, 15, 1, 1); p('#6a4a2a', 16, 15, 1, 1);

  // Mouth
  if (mood === 'happy' || mood === 'excited') {
    p('#a04030', 9, 15, 6, 1); p('#cc6050', 10, 16, 4, 1);
  } else { p('#803028', 10, 15, 4, 1); }

  // Neck
  p(face, 11, 17, 4, 3);

  // Smart casual — navy shirt, light jacket
  const jacket = '#2a3a5a', shirt = '#1a4488';
  p(jacket, 3, 20, 18, 21);
  p(shirt, 9, 20, 6, 20); // shirt visible
  p('#4a5a7a', 3, 20, 16, 2); // shoulder highlight
  // Jacket lapels
  p('#1a2a4a', 3, 22, 5, 10); p('#1a2a4a', 16, 22, 5, 10);
  // Collar
  p(shirt, 10, 20, 4, 3);
  // Pocket square (purple)
  p('#b44aff', 4, 24, 3, 2); p('#cc66ff', 5, 24, 1, 1);
  // Shirt buttons visible
  p('#ddd', 11, 23, 2, 1); p('#ddd', 11, 26, 2, 1); p('#ddd', 11, 29, 2, 1);

  // Arms
  p(jacket, 1, 20, 2, 17); p(jacket, 21, 20, 2, 17);
  p(face, 1, 35, 2, 3); p(face, 21, 35, 2, 3);

  // Dress pants
  p('#1a2a3a', 7, 41, 5, 14); p('#1a2a3a', 12, 41, 5, 14);
  p('#111', 7, 53, 5, 2); p('#111', 12, 53, 5, 2);

  if (mood === 'excited') {
    p('#b44aff', 1, 8, 1, 1); p('#b44aff', 22, 10, 1, 1);
  }
}

// ── PIXEL — mysterious floating AI guide ─────────────────────
// Used in: intro / all tracks as narrator
function drawPixel(canvas, mood='neutral') {
  const H = canvas.height;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, H);
  const sc = Math.floor(H / 48);
  function p(col, x, y, w=1, h=1) { px(ctx, col, x, y, w, h, sc); }

  // Floating robot / AI orb body
  const t = Date.now() * 0.001;
  const bob = Math.sin(t * 2) * 2 | 0;

  // Outer glow ring
  p('rgba(0,245,255,0.3)', 4, 3+bob, 16, 16);
  // Body (hexagonal-ish)
  p('#050520', 6, 5+bob, 12, 12);
  p('#0a0a30', 5, 7+bob, 14, 8);
  // Eye screen
  p('#001a44', 7, 7+bob, 10, 7);
  p('#002266', 8, 8+bob, 8, 5);
  // Eye expression
  if (mood === 'happy' || mood === 'excited') {
    p('#00f5ff', 9, 9+bob, 2, 2); p('#00f5ff', 13, 9+bob, 2, 2);
    p('#00f5ff', 9, 11+bob, 1, 1); p('#00f5ff', 10, 12+bob, 2, 1); p('#00f5ff', 12, 12+bob, 1, 1); p('#00f5ff', 13, 11+bob, 1, 1);
  } else if (mood === 'worried') {
    p('#f7d94c', 9, 9+bob, 2, 3); p('#f7d94c', 13, 9+bob, 2, 3);
    p('#f7d94c', 8, 12+bob, 2, 1); p('#f7d94c', 14, 12+bob, 2, 1);
  } else if (mood === 'stern') {
    p('#ff2d78', 9, 10+bob, 2, 2); p('#ff2d78', 13, 10+bob, 2, 2);
    p('#ff2d78', 9, 12+bob, 6, 1);
  } else {
    p('#00f5ff', 9, 9+bob, 2, 3); p('#00f5ff', 13, 9+bob, 2, 3);
    p('#00f5ff', 9, 12+bob, 6, 1);
  }
  // Antenna
  p('#00f5ff', 11, 2+bob, 2, 4);
  p('#00f5ff', 10, 1+bob, 4, 2);
  p(mood==='excited'?'#f7d94c':'#00f5ff', 11, 0+bob, 2, 2);
  // Bottom vent
  p('#001a44', 7, 17+bob, 2, 2); p('#001a44', 11, 17+bob, 2, 2); p('#001a44', 15, 17+bob, 2, 2);
  // Side fins / wings
  p('#00e5cc', 2, 8+bob, 3, 6); p('#00e5cc', 19, 8+bob, 3, 6);
  p('#007a6a', 1, 9+bob, 2, 4); p('#007a6a', 21, 9+bob, 2, 4);
  // Floating particles
  if (mood === 'excited') {
    p('#f7d94c', 0, 4+bob, 1, 1); p('#f7d94c', 23, 6+bob, 1, 1);
    p('#00f5ff', 1, 12+bob, 1, 1); p('#00f5ff', 22, 14+bob, 1, 1);
  }
}

// ── PUBLIC API ────────────────────────────────────────────────
// Maps character IDs to draw functions
const SPRITE_DRAWERS = {
  zara:  drawZara,
  koda:  drawKoda,
  nova:  drawNova,
  atlas: drawAtlas,
  pixel: drawPixel,
};

/**
 * Render a sprite into a canvas element.
 * @param {HTMLCanvasElement} canvas
 * @param {string} characterId  — 'zara' | 'koda' | 'nova' | 'atlas' | 'pixel'
 * @param {string} mood         — 'neutral' | 'happy' | 'worried' | 'stern' | 'excited'
 */
function renderSprite(canvas, characterId, mood='neutral') {
  const fn = SPRITE_DRAWERS[characterId];
  if (fn) fn(canvas, mood);
}
