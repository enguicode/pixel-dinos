# Pixel Dinos — página y módulo

Generador de los dinosaurios pixel art de la oficina de agentes (`agent-office`, `web/src/lib/pixel.js`), sacado a un repo propio como poly-orb. Publicado en GitHub Pages: <https://enguicode.github.io/pixel-dinos/>.

## Módulo `pixel-dinos.js`

- [x] Sin dependencias ni acceso al DOM; dibuja con `fillRect` en un canvas de 24×26.
- [x] `dinoFromText(texto)` da el mismo dino que `avatar(id)` de agent-office (la prueba lo compara si el repo está al lado).
- [x] Código de 5 hex (especie, cuerpo, detalle y parpadeo): `encodeDino` / `decodeDino`; `dinoFromSeed` acepta un código o cualquier texto.
- [x] Estados: `working`, `waiting`, `blocked`, `done`, `stopped`.

## Página

- [x] Dino grande; tocarlo o «Otro dino» saca otro al azar.
- [x] Controles de estado, especie, cuerpo y detalle; el código se recalcula al cambiar algo.
- [x] Pegar un código o un texto lo reconstruye; `?seed=<código>&mood=<estado>` y `/pixel-dinos/<código>` (por `404.html`) abren ese dino.
- [x] «↗ Compartir» usa el menú del móvil o copia el enlace.
- [x] «Lote al azar (12)»: doce dinos animados; tocar uno lo elige.
- [ ] Imagen para compartir (`og.jpg`) **(pendiente)**.

Prueba: `node test.mjs`.
