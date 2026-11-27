# Pixel Dinos — página y módulo

Generador de los dinosaurios pixel art de la oficina de agentes (`agent-office`, `web/src/lib/pixel.js`), sacado a un repo propio como poly-orb. Publicado en GitHub Pages: <https://enguicode.github.io/pixel-dinos/>.

## Módulo `pixel-dinos.js`

- [x] Sin dependencias ni acceso al DOM; dibuja con `fillRect` en un canvas de 24×26.
- [x] `dinoFromText(texto)` da el mismo dino que `avatar(id)` de agent-office (la prueba lo compara si el repo está al lado).
- [x] Código de 5 hex (especie, cuerpo, detalle y parpadeo): `encodeDino` / `decodeDino`; `dinoFromSeed` acepta un código o cualquier texto.
- [x] Estados: `working`, `waiting`, `blocked`, `done`, `stopped`.

## Página

- [x] Misma estructura que poly-orb: «Laboratorio» / «Lote azar (12)», «⛶ Mantener» (pantalla completa, también manteniendo pulsado), «Móvil/PC» en el ordenador y «🎲 Azar».
- [x] Escena pixel: el dino en su escritorio, con ventana de noche, planta, lámpara, alfombra y un cuadro del color de detalle; píxeles enteros que llenan el escenario.
- [x] Cada estado se ve en la escena: código que sube del portátil, bocadillo «?», «!» con alarma roja, «✓» con café y la luz apagada con «z».
- [x] Tocar el dino lo hace saltar con un corazón.
- [x] Especie con retratos en los colores actuales; cuerpo y detalle con muestras con nombre; el código se recalcula al cambiar algo.
- [x] Pegar un código o un texto lo reconstruye; `?seed=<código>&mood=<estado>` y `/pixel-dinos/<código>` (por `404.html`) abren ese dino.
- [x] «↗ Compartir» usa el menú del móvil o copia el enlace.
- [x] «Lote al azar (12)»: doce dinos animados; tocar uno lo elige.
- [x] Favicon (`icon.png`) e imagen para compartir en WhatsApp y Telegram (`og.jpg`, 1200×630), generadas desde la propia página con `scripts/render-assets.py`.

Prueba: `node test.mjs`.
