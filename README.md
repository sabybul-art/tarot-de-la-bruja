# El tarot de la bruja

App web de tarot en español rioplatense. Una bruja te pregunta sobre qué áreas querés consultar, arma la tirada, te da una lectura completa al dar vuelta la última carta y responde tus repreguntas. El detalle de cada carta se despliega al tocarla.

## Qué tiene

- Los 22 arcanos mayores, con dibujos originales en SVG y significados para la carta derecha e invertida.
- Tiradas simples de 1 y 3 cartas, y una compleja de 9.
- 12 piedras mágicas, cada una con su energía.
- Música compuesta en vivo con Web Audio, sin archivos de sonido.
- Botones para escuchar los mensajes en voz alta.
- "Mis tiradas", que guarda las últimas 30 en el navegador.

## Cómo usarla

No necesita instalación. Descargá los archivos y abrí `index.html` en el navegador.

## Cómo publicarla con GitHub Pages

1. Subí todos los archivos a la raíz del repositorio.
2. Entrá en Settings y después en Pages.
3. En "Build and deployment", elegí "Deploy from a branch", la rama `main` y la carpeta `/ (root)`.
4. Guardá y esperá unos minutos. GitHub te muestra el link ahí mismo.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página, estilos y dibujo de la bruja |
| `app.js` | Funcionamiento de la app |
| `cartas.js` | Significados de las cartas |
| `dibujos.js` | Dibujos de las cartas |
| `lectura.js` | Interpretación de la tirada en conjunto |
| `piedras.js` | Piedras, energías y dibujos |
| `sonido.js` | Música |

## Diferencias fuera de Claude

Dentro de Claude, la bruja responde en vivo con inteligencia artificial y habla con una voz de Claude. En GitHub Pages, o abierta desde tu computadora, arma las lecturas y respuestas con los significados del mazo y usa la voz del dispositivo, si tiene una.

## Fuentes

Los textos están escritos con palabras propias, a partir de ideas de *Los 78 grados de sabiduría del Tarot* (Rachel Pollack) y *Jung y el Tarot* (Sallie Nichols). La tirada de nueve cartas sigue el Oráculo de Nueve Cartas de Nichols. Los significados de las piedras son simbólicos y tradicionales.

## Aviso

Las cartas sirven para pensarte, no para adivinar el futuro. No reemplazan a un profesional de la salud, legal o financiero.
