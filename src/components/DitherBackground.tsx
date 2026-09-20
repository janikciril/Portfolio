import { useEffect, useMemo, useRef, useState } from 'react'

/* ---------------------------------------------------------------------------
   Farben. Alles, was man zum Umfaerben braucht, steht hier.
   --------------------------------------------------------------------------- */

/**
 * Farben der Stroemung, von dunkel nach hell. Die Formen laufen diese Stufen
 * durch.
 *
 * Die dunkelste Stufe steht hier nicht: Das ist die Hintergrundfarbe der Seite
 * und kommt aus dem Token --color-canvas. Die oberste Schicht legt sie per
 * `mix-blend-lighten` ueber alles, wodurch die dunklen Rasterpunkte in ihr
 * verschwinden. Weicht sie von der Umgebung ab, zeichnet sich das Rechteck der
 * Komponente als Block auf der Seite ab, darum gibt es dafuer nur eine Quelle.
 */
const FLOW = {
  /** Der Koerper der Formen. */
  mid: '#3ddc97',
  /** Die helleren Baender darin. */
  bright: '#5ad1ff',
  /** Der hellste Kern. Taucht nur punktuell auf. */
  hot: '#eaff8a',
}

/* ---------------------------------------------------------------------------
   Bewegung und Raster.
   --------------------------------------------------------------------------- */

/** Tempo der Stroemung. 1 laesst eine Form in etwa vier Sekunden durchs Bild. */
const SPEED = 1.6

/** Hoechstens so viele Bilder pro Sekunde. Mehr waere unsichtbar, kostet aber. */
const FPS = 30

/** Kantenlaenge eines Dither-Punktes in CSS-Pixeln, Desktop. */
const DOT_SIZE = 4

/**
 * Auf dem Telefon sind 4 CSS-Pixel schon grobe Quadrate, weil der Kasten
 * fast den ganzen Schirm fuellt und das Geraet oft 2x oder 3x rendert.
 * Zwei CSS-Pixel bleiben ein erkennbares Raster, ohne zu klobigen Bloecken
 * zu werden (vier Pixel fuellen auf dem Telefon fast den Schirm).
 */
const DOT_SIZE_MOBILE = 2

const FINE_DITHER = '(max-width: 767px)'

/**
 * Aufloesung des Verlaufs, relativ zur Anzeigeflaeche. Bewusst unter 1: Das
 * Dither-Raster darueber quantisiert das Bild ohnehin, feinere Details des
 * weichen Verlaufs waeren also nicht zu sehen und kosten nur Fuellrate.
 */
const RENDER_SCALE = 0.5

function isFineDither() {
  return window.matchMedia(FINE_DITHER).matches
}

/** Renderpixel pro CSS-Pixel. Mobil die Geraetepixel, sonst die halbe Flaeche. */
function renderScale() {
  if (!isFineDither()) return RENDER_SCALE

  return Math.min(window.devicePixelRatio || 1, 2)
}

/* ---------------------------------------------------------------------------
   Das Dither-Muster.
   --------------------------------------------------------------------------- */

/**
 * Geordnete 8x8-Bayer-Matrix, Werte 0 bis 63.
 *
 * Als Graustufen-Kachel unter `mix-blend-multiply` wird daraus geordnetes
 * Dithering: Multiplizieren dunkelt jeden Punkt um seinen Rasterwert ab, und
 * die Lighten-Schicht darueber schluckt alles, was dabei unter die
 * Hintergrundfarbe faellt. Wie viele Punkte eines Feldes stehen bleiben, haengt
 * damit direkt an der Helligkeit des Verlaufs an dieser Stelle.
 */
const BAYER_8 = [
  0, 32, 8, 40, 2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37,
  63, 31, 55, 23, 61, 29, 53, 21,
]

/**
 * Erzeugt die Kachel als Data-URL. Zur Laufzeit aus der Matrix gerechnet statt
 * als fertiger Base64-Klumpen im Quelltext, damit die Zahlen oben lesbar und
 * damit anpassbar bleiben.
 */
function createDitherTile(): string {
  const tile = document.createElement('canvas')
  tile.width = 8
  tile.height = 8

  const context = tile.getContext('2d')
  if (!context) return ''

  const image = context.createImageData(8, 8)
  BAYER_8.forEach((value, index) => {
    const level = Math.round((value / 64) * 255)
    image.data[index * 4] = level
    image.data[index * 4 + 1] = level
    image.data[index * 4 + 2] = level
    image.data[index * 4 + 3] = 255
  })
  context.putImageData(image, 0, 0)

  return tile.toDataURL()
}

/* ---------------------------------------------------------------------------
   Der Verlauf als WebGL-Shader.
   --------------------------------------------------------------------------- */

const VERTEX_SHADER = `
attribute vec2 aPosition;

void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uResolution;   // Canvas in Renderpixeln
uniform float uScale;       // Renderpixel pro CSS-Pixel
uniform float uTime;

uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uBright;
uniform vec3 uHot;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

// Wertrauschen: Gitterwerte, weich interpoliert.
float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);

  float a = hash(cell);
  float b = hash(cell + vec2(1.0, 0.0));
  float c = hash(cell + vec2(0.0, 1.0));
  float d = hash(cell + vec2(1.0, 1.0));

  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

// Vier Oktaven, jede halb so stark und doppelt so fein.
float fbm(vec2 p) {
  float sum = 0.0;
  float amplitude = 0.5;

  for (int i = 0; i < 4; i++) {
    sum += amplitude * noise(p);
    p *= 2.03;
    amplitude *= 0.5;
  }

  return sum;
}

void main() {
  // gl_FragCoord zaehlt Renderpixel und hat den Ursprung unten links.
  // In CSS-Pixel des Kastens umrechnen, Ursprung oben links.
  vec2 cssPx = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) / uScale;
  vec2 size = uResolution / uScale;

  // Auf die Kastenhoehe normiert und auf die Mitte gelegt, damit die Formen
  // unabhaengig vom Seitenverhaeltnis gleich gross wirken.
  vec2 uv = (cssPx - 0.5 * size) / size.y;

  // Domain Warping: Ein langsames Rauschen verbiegt die Abtaststelle des
  // zweiten. Das erzeugt die ausgezogenen, wirbeligen Straehnen; ohne den
  // Schritt bleiben es runde Flecken.
  vec2 warp = vec2(
    fbm(uv * 1.15 + vec2(uTime * 0.13, uTime * -0.09)),
    fbm(uv * 1.15 + vec2(5.2, 1.3) + vec2(uTime * 0.11, uTime * 0.07))
  );

  // Die Zeit verschiebt die Abtaststelle, statt eine Phase zu drehen: Dadurch
  // driften die Formen wirklich durchs Bild, waehrend eine Phasenverschiebung
  // die ganze Flaeche gemeinsam hell und dunkel pulsieren liesse.
  float v = fbm(uv * 1.45 + warp * 2.35 + vec2(uTime * 0.22, uTime * -0.16));

  // Der Kasten ist klein: Liegen die Schwellen zu hoch, bleiben nur Inseln
  // in den Ecken. Tiefer angesetzt fuellt das Feld die Flaeche wie ein
  // Ausschnitt, die Stufen ueberlappen leicht, damit keine harte Kante entsteht.
  vec3 color = mix(uDeep, uMid, smoothstep(0.38, 0.52, v));
  color = mix(color, uBright, smoothstep(0.50, 0.62, v));
  color = mix(color, uHot, smoothstep(0.62, 0.74, v));

  gl_FragColor = vec4(color, 1.0);
}
`

/** '#rrggbb' in die drei Fliesskommawerte, die der Shader erwartet. */
function toRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16)
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255]
}

/**
 * Liest die Hintergrundfarbe der Seite aus --color-canvas. Der Shader braucht
 * sie als Zahlen fuer seine dunkelste Stufe; ohne exakte Uebereinstimmung mit
 * der Lighten-Schicht bliebe in den Zwischenraeumen ein Grundraster stehen.
 *
 * Der Umweg ueber einen 2D-Canvas statt eigenem Hex-Parsen, weil `fillStyle`
 * jede CSS-Schreibweise annimmt: Wechselt das Token spaeter auf oklch() oder
 * einen Farbnamen, funktioniert das hier unveraendert weiter.
 */
function readCanvasColor(element: Element): [number, number, number] {
  const value = getComputedStyle(element).getPropertyValue('--color-canvas').trim()

  const probe = document.createElement('canvas')
  probe.width = 1
  probe.height = 1

  const context = probe.getContext('2d')
  if (!context || !value) return [0, 0, 0]

  context.fillStyle = value
  context.fillRect(0, 0, 1, 1)

  const [r, g, b] = context.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255]
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null

  gl.shaderSource(shader, source)
  gl.compileShader(shader)

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    // Beim Herumschrauben am Shader ist das die einzige Stelle, an der man
    // erfaehrt, was schiefging.
    console.error('DitherBackground: Shader liess sich nicht kompilieren.', {
      log: gl.getShaderInfoLog(shader),
    })
    gl.deleteShader(shader)
    return null
  }

  return shader
}

function createProgram(gl: WebGLRenderingContext) {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
  if (!vertex || !fragment) return null

  const program = gl.createProgram()
  if (!program) return null

  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)

  // Nach dem Linken haengen die Shader im Programm, die Objekte selbst sind
  // nicht mehr noetig.
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('DitherBackground: Programm liess sich nicht linken.', {
      log: gl.getProgramInfoLog(program),
    })
    gl.deleteProgram(program)
    return null
  }

  return program
}

/* ---------------------------------------------------------------------------
   Komponente.
   --------------------------------------------------------------------------- */

/**
 * Fliessender Farbverlauf, in ein Dither-Raster zerlegt.
 *
 * Drei Schichten uebereinander, und das Zusammenspiel ist der ganze Trick:
 *
 * 1. Der Canvas zeichnet einen weichen, animierten Verlauf.
 * 2. Darueber multipliziert die Bayer-Kachel ein feines Raster hinein.
 * 3. Darueber ersetzt die Hintergrundfarbe der Seite per Lighten alles, was
 *    dabei zu dunkel geworden ist.
 *
 * Aus Schritt 2 und 3 zusammen entsteht die Punktdichte: Wo der Verlauf hell
 * ist, ueberleben viele Rasterpunkte, wo er dunkel ist, keine. Der Verlauf
 * selbst muss davon nichts wissen.
 *
 * Die Komponente fuellt ihren Elternkasten. Der Kasten ist der sichtbare
 * Ausschnitt: Alles ausserhalb bleibt die Seitenfarbe, die Formen darin
 * werden an seinem Rand hart abgeschnitten.
 */
function DitherBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ditherTile = useMemo(() => createDitherTile(), [])
  const [dotSize, setDotSize] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia(FINE_DITHER).matches
      ? DOT_SIZE_MOBILE
      : DOT_SIZE,
  )

  useEffect(() => {
    const media = window.matchMedia(FINE_DITHER)
    const sync = () => setDotSize(media.matches ? DOT_SIZE_MOBILE : DOT_SIZE)

    sync()
    media.addEventListener('change', sync)

    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    })

    // Ohne WebGL bleibt der Canvas schwarz. Multiply macht daraus Schwarz,
    // Lighten ersetzt es durch die Hintergrundfarbe: Die Flaeche verschwindet
    // also unauffaellig in der Seite, es braucht keinen Ersatzinhalt.
    if (!gl) return

    const program = createProgram(gl)
    if (!program) return

    // Ein einzelnes Dreieck, das ueber den Clip-Space hinausragt und ihn damit
    // vollstaendig deckt. Spart gegenueber zwei Dreiecken drei Vertices und
    // braucht keine Texturkoordinaten, weil der Shader mit gl_FragCoord rechnet.
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)

    gl.useProgram(program)

    const aPosition = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(aPosition)
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0)

    const uResolution = gl.getUniformLocation(program, 'uResolution')
    const uScale = gl.getUniformLocation(program, 'uScale')
    const uTime = gl.getUniformLocation(program, 'uTime')

    // Farben aendern sich nie, also einmalig setzen. uScale gehoert in resize:
    // Mobil haengt es an der Geraetedichte und am Breakpoint.
    gl.uniform3fv(gl.getUniformLocation(program, 'uDeep'), readCanvasColor(canvas))
    gl.uniform3fv(gl.getUniformLocation(program, 'uMid'), toRgb(FLOW.mid))
    gl.uniform3fv(gl.getUniformLocation(program, 'uBright'), toRgb(FLOW.bright))
    gl.uniform3fv(gl.getUniformLocation(program, 'uHot'), toRgb(FLOW.hot))

    const resize = () => {
      const scale = renderScale()
      const width = Math.max(1, Math.round(canvas.clientWidth * scale))
      const height = Math.max(1, Math.round(canvas.clientHeight * scale))

      // Nur das Neuanlegen des Zeichenpuffers haengt an der Groessenaenderung,
      // denn es kostet etwas und loescht den Inhalt. Viewport und Uniform
      // dagegen immer setzen: Uniforms haengen am Programm, nicht am Kontext.
      // Laeuft der Effekt ein zweites Mal auf demselben Canvas, was React im
      // Strict Mode absichtlich tut, gibt es ein neues Programm mit
      // zurueckgesetzten Uniforms, waehrend der Canvas schon die richtige
      // Groesse hat. Ein Waechter davor liess uResolution dann auf 0 stehen, und
      // der Shader teilte durch Null.
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }

      gl.viewport(0, 0, width, height)
      gl.uniform2f(uResolution, width, height)
      gl.uniform1f(uScale, scale)
    }

    const draw = (seconds: number) => {
      gl.uniform1f(uTime, seconds * SPEED)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const startedAt = performance.now()
    const now = () => (performance.now() - startedAt) / 1000

    const observer = new ResizeObserver(() => {
      resize()
      draw(now())
    })
    observer.observe(canvas)

    resize()
    draw(now())

    let frame = 0
    const frameMs = 1000 / FPS
    let lastFrame = 0

    const loop = (timestamp: number) => {
      frame = requestAnimationFrame(loop)
      if (timestamp - lastFrame < frameMs) return
      lastFrame = timestamp
      draw(now())
    }
    frame = requestAnimationFrame(loop)

    // Bewusst kein WEBGL_lose_context: Der Kontext haengt am Canvas-Element, und
    // das benutzt React beim erneuten Ausfuehren dieses Effekts wieder. Ein
    // verlorener Kontext liesse sich nicht neu anfordern, alle folgenden Aufrufe
    // schlagen still fehl und der Hintergrund bliebe leer. Faellt das Element
    // weg, raeumt der Browser den Kontext ohnehin mit ab.
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)

      gl.deleteProgram(program)
      gl.deleteBuffer(buffer)
    }
  }, [])

  return (
    // isolate haelt die Blendmodi in der Komponente: Ohne eigenen
    // Stapelkontext wuerden sie mit allem verrechnet, was auf der Seite
    // dahinter liegt.
    <div className="relative isolate h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Stanzt das Raster in den Verlauf. Es haengt am Kasten, nicht am
          Viewport: Scrollt die Hero weg, wandert das Raster mit. */}
      <div
        className="absolute inset-0 mix-blend-multiply"
        style={{
          backgroundImage: `url(${ditherTile})`,
          backgroundSize: `${8 * dotSize}px ${8 * dotSize}px`,
          // Ohne pixelated interpoliert der Browser die 8x8-Kachel beim
          // Vergroessern weich und das Raster wird zu Matsch.
          imageRendering: 'pixelated',
        }}
      />

      {/* Laesst die abgedunkelten Punkte in der Seite verschwinden. Bewusst als
          bg-canvas und nicht als fester Wert, damit ein Wechsel der
          Hintergrundfarbe in index.css hier von selbst ankommt. */}
      <div className="absolute inset-0 bg-canvas mix-blend-lighten" />
    </div>
  )
}

export default DitherBackground
