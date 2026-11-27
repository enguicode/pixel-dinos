// Self-check: node test.mjs (also checks the dinos match agent-office's when that repo is next door)
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { DINO_W, MOODS, SPECIES, BODIES, ACCENTS, dinoFromText, dinoFromSeed, encodeDino, decodeDino, drawDino } from "./pixel-dinos.js";

const ids = ["abcd1234", "5e5630da-c5ba-4d66-a6e2-7a4c846ae3fe", "s1", "s42", "hola"];
for (const id of ids) {
  const d = dinoFromText(id);
  assert.deepEqual(dinoFromSeed(encodeDino(d)), d, `round trip ${id}`);
}
assert.deepEqual(decodeDino("0000"), null);
assert.deepEqual(decodeDino("f0000"), null); // species out of range
assert.deepEqual(decodeDino("00061"), null); // blink 97 out of range
assert.deepEqual(decodeDino("58560"), { species: "anky", body: BODIES[8], accent: ACCENTS[5], seed: 96 });
assert.equal(SPECIES.length, 6);

const seen = new Set();
for (let i = 0; i < 400; i++) seen.add(dinoFromText(`s${i}`).species);
assert.equal(seen.size, 6);
for (const mood of MOODS) {
  let calls = 0;
  drawDino({ set fillStyle(_) {}, fillRect() { calls++; }, clearRect() {} }, dinoFromText("x"), mood, 3);
  assert.ok(calls > 15, mood);
}

const office = new URL("../agent-office/web/src/lib/pixel.js", import.meta.url);
if (existsSync(office)) {
  const { avatar } = await import(office);
  for (const id of ids) assert.deepEqual(dinoFromText(id), avatar(id), `same as agent-office for ${id}`);
}
console.log("ok", DINO_W);
