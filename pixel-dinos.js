// Pixel Dinos: a tiny pixel-art dinosaur at its desk, drawn with fillRect on a 24x26 canvas
// (scale it up with CSS image-rendering: pixelated). No dependencies, no DOM lookups.
// Extracted from agent-office web/src/lib/pixel.js: the same text gives the same dino there.

export const DINO_W = 24;
export const DINO_H = 26;
export const MOODS = ["working", "waiting", "blocked", "done", "stopped"];

export const BODIES = ["#5fbf6a", "#3fa37a", "#e0874a", "#9d6ee8", "#4fb4d8", "#e0607e", "#d9c24a", "#7fae3e", "#8a8fa8"];
export const ACCENTS = ["#ffd166", "#ff7a93", "#f0a04b", "#e9e4f0", "#5b8def", "#47b39d"];
export const SPECIES = ["trex", "raptor", "triceratops", "stego", "brachio", "anky"];

function hash(text) {
  let h = 2166136261;
  for (const ch of String(text)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); // mix: similar ids would share low bits (same colour)
  return (h ^ (h >>> 13)) >>> 0;
}

/** Same text (a session id, a name…), same dinosaur every time. Matches agent-office's avatar(id). */
export function dinoFromText(text) {
  const h = hash(text);
  const pick = (list, shift) => list[(h >>> shift) % list.length];
  return { body: pick(BODIES, 0), accent: pick(ACCENTS, 4), species: pick(SPECIES, 8), seed: h % 97 };
}

/** 5-hex code: species, body, accent (one hex each) and the blink offset (two hex, 0–96). */
export function encodeDino(d) {
  const i = [SPECIES.indexOf(d.species), BODIES.indexOf(d.body), ACCENTS.indexOf(d.accent)];
  return i.map((n) => Math.max(0, n).toString(16)).join("") + (d.seed % 97).toString(16).padStart(2, "0");
}

/** The dino a code stands for, or null when it is not a valid 5-hex code. */
export function decodeDino(code) {
  const m = /^([0-9a-f])([0-9a-f])([0-9a-f])([0-9a-f]{2})$/i.exec(String(code).trim());
  if (!m) return null;
  const [s, b, a, seed] = m.slice(1).map((v) => parseInt(v, 16));
  if (s >= SPECIES.length || b >= BODIES.length || a >= ACCENTS.length || seed > 96) return null;
  return { species: SPECIES[s], body: BODIES[b], accent: ACCENTS[a], seed };
}

/** A 5-hex code rebuilds its exact dino; any other text is hashed. */
export const dinoFromSeed = (seed) => decodeDino(seed) || dinoFromText(seed);

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
}

const INK = "#1b1726";
const WHITE = "#f4f1fa";
const HORN = "#efe6cf";

function painter(ctx) {
  return (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
}

// Each species: its head, neck, back and tail, plus where its eye and mouth are.
// c = {body, dark, belly, accent}; y() adds the waiting nod to the head.
const HEADS = {
  trex: {
    eye: [14, 4],
    mouth: { x: 15, y: 8, w: 8, teeth: [17, 20] },
    draw(r, c, y) {
      r(9, y(9), 5, 4, c.body);
      r(10, y(3), 9, 7, c.body);
      r(19, y(5), 4, 5, c.body);
      r(10, y(3), 9, 1, c.belly);
      r(21, y(6), 1, 1, c.dark);
    },
  },
  raptor: {
    eye: [14, 5],
    mouth: { x: 16, y: 8, w: 8, teeth: [18, 21] },
    draw(r, c, y) {
      r(10, y(9), 4, 4, c.body);
      r(11, y(4), 8, 5, c.body);
      r(19, y(6), 5, 3, c.body);
      r(9, y(3), 4, 2, c.accent); // feathers
      r(8, y(5), 2, 3, c.accent);
      r(12, y(2), 2, 1, c.accent);
      r(22, y(6), 1, 1, c.dark);
    },
  },
  triceratops: {
    eye: [15, 5],
    mouth: { x: 17, y: 9, w: 4 },
    draw(r, c, y) {
      r(7, y(1), 6, 10, c.accent); // frill
      r(6, y(2), 1, 8, c.accent);
      r(8, y(2), 4, 8, shade(c.accent, 0.8));
      r(10, y(10), 4, 3, c.body);
      r(11, y(4), 9, 7, c.body);
      r(20, y(6), 2, 4, c.body);
      r(22, y(7), 1, 3, "#6b5a4a"); // beak
      r(15, y(1), 1, 3, HORN);
      r(18, y(2), 1, 2, HORN);
      r(21, y(4), 1, 2, HORN);
    },
  },
  stego: {
    eye: [17, 9],
    mouth: { x: 18, y: 11, w: 4 },
    draw(r, c, y) {
      r(11, y(10), 4, 4, c.body);
      r(14, y(8), 7, 5, c.body);
      r(21, y(10), 2, 3, c.body);
      r(14, y(8), 7, 1, c.belly);
      // Plates along the back
      r(9, y(8), 3, 3, c.accent);
      r(10, y(7), 1, 1, c.accent);
      r(6, 9, 4, 4, c.accent);
      r(7, 8, 2, 1, c.accent);
      r(3, 13, 3, 4, c.accent);
      r(2, 18, 3, 3, c.accent);
    },
  },
  brachio: {
    eye: [16, 1],
    mouth: { x: 17, y: 3, w: 4 },
    draw(r, c, y) {
      r(11, y(3), 4, 10, c.body); // long neck
      r(12, y(0), 7, 4, c.body);
      r(19, y(1), 2, 3, c.body);
      r(13, y(0), 3, 1, c.belly);
      r(11, y(3), 1, 9, c.dark);
    },
  },
  anky: {
    eye: [16, 8],
    mouth: { x: 17, y: 11, w: 5 },
    draw(r, c, y) {
      r(10, y(9), 4, 4, c.body);
      r(13, y(7), 8, 6, c.body);
      r(21, y(9), 2, 4, c.body);
      r(13, y(6), 8, 1, c.accent); // head armour
      r(12, y(7), 1, 2, HORN);
      r(20, y(6), 1, 2, HORN);
      // Studs on the back
      r(6, 12, 1, 1, c.accent);
      r(9, 13, 1, 1, c.accent);
      r(6, 16, 1, 1, c.accent);
      r(8, 19, 1, 1, c.accent);
      r(4, 14, 1, 1, HORN);
      r(4, 18, 1, 1, HORN);
    },
  },
};

// A small dinosaur sitting at its desk, seen from the side, facing right (24x26 px).
function paintDino(r, a, mood, frame) {
  const c = { body: a.body, dark: shade(a.body, 0.7), belly: shade(a.body, 1.3), accent: a.accent };
  const sp = HEADS[a.species] || HEADS.trex;
  const nod = mood === "waiting" && frame % 4 < 2 ? 1 : 0; // head bobs while it waits for you
  const y = (v) => v + nod;
  const wag = (mood === "waiting" || mood === "done") && frame % 2 ? 1 : 0;

  // Chair back
  r(0, 11, 3, 15, "#3b3355");
  r(1, 12, 1, 13, "#2f2945");

  // Tail (stegosaurus spikes, ankylosaurus club), body, belly, legs
  r(0, 20 + wag, 6, 2, c.body);
  r(0, 21 + wag, 2, 1, c.dark);
  if (a.species === "stego") {
    r(0, 18 + wag, 1, 2, HORN);
    r(2, 18 + wag, 1, 2, HORN);
  }
  if (a.species === "anky") r(0, 19 + wag, 3, 3, c.dark);
  r(6, 12, 7, 1, c.body);
  r(5, 13, 9, 10, c.body);
  r(10, 15, 4, 8, c.belly);
  r(7, 21, 7, 3, c.dark);
  r(10, 24, 6, 2, c.dark);
  r(15, 25, 1, 1, WHITE); // claw

  sp.draw(r, c, y);

  // Mouth: shut, open (blocked) or smiling (done); meat eaters show two teeth
  const m = sp.mouth;
  if (mood === "blocked") {
    r(m.x, y(m.y), m.w, 2, "#9c4a4a");
    for (const t of m.teeth || []) r(t, y(m.y), 1, 1, WHITE);
  } else {
    r(m.x, y(m.y), m.w, 1, c.dark);
    if (mood === "done") r(m.x - 1, y(m.y - 1), 1, 1, c.dark);
    for (const t of m.teeth || []) r(t, y(m.y + 1), 1, 1, WHITE);
  }

  // Eye: blink now and then
  const [ex, ey] = sp.eye;
  if ((frame + a.seed) % 11 === 0) r(ex, y(ey + 1), 2, 1, INK);
  else {
    r(ex, y(ey), 2, 2, WHITE);
    r(ex + 1, y(ey), 1, 2, INK);
  }

  // Tiny arms
  if (mood === "working") {
    const up = frame % 2;
    r(13, 16, 3, 1, c.dark);
    r(16, 18 - up, 1, 2, c.dark);
  } else if (mood === "blocked") {
    const wave = frame % 2;
    r(13, 14, 2, 2, c.dark);
    r(15 + wave, 11, 1, 3, c.dark); // waving for help
  } else if (mood === "done") {
    r(13, 16, 3, 1, c.dark);
    r(16, 14, 3, 4, "#e9e4f0"); // coffee
    r(16, 14, 3, 1, "#6b4026");
    if (frame % 3 !== 2) r(17 + (frame % 2), 11 - (frame % 3), 1, 2, "rgba(255,255,255,0.55)");
  } else {
    r(13, y(15), 2, 2, c.dark);
  }
}

/** Draws one frame of the dino; frame is any integer that ticks ~4 times a second. */
export function drawDino(ctx, dino, mood, frame) {
  ctx.clearRect(0, 0, DINO_W, DINO_H);
  const r = painter(ctx);
  paintDino(r, dino, mood, frame);
  if (mood === "working") {
    // Laptop, its screen glowing towards the typing claws
    r(15, 20, 8, 1, "#cfd0dc");
    r(22, 14, 1, 6, "#8f90a6");
    r(21, 15, 1, 4, frame % 2 ? "rgba(120,200,255,0.55)" : "rgba(120,200,255,0.35)");
  }
}
