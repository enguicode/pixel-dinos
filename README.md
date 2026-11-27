# Pixel Dinos

Tiny pixel-art dinosaurs sitting at their desks, drawn with plain Canvas `fillRect` — no dependencies.

**Live demo:** <https://enguicode.github.io/pixel-dinos/>

- Six species (T-rex, raptor, triceratops, stegosaurus, brachiosaurus, ankylosaurus), 9 body colours, 6 accents.
- Five moods: `working` (typing on a laptop), `waiting` (nods), `blocked` (waves for help), `done` (coffee), `stopped`.
- Any text always gives the same dino; every dino has a 5-hex code (e.g. `1234f`). Share links: `?seed=<code>&mood=<mood>` or `/pixel-dinos/<code>`.

## As a library (`pixel-dinos.js`)

```js
import { DINO_W, DINO_H, dinoFromSeed, drawDino } from './pixel-dinos.js';
const dino = dinoFromSeed(sessionId);        // any text or a 5-hex code
canvas.width = DINO_W; canvas.height = DINO_H; // scale up with CSS image-rendering: pixelated
// ~4 times a second: drawDino(ctx, dino, 'working', frame++);
```

Check: `node test.mjs`. License: MIT.
