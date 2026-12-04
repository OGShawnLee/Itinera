<script setup lang="ts">
import { computed } from 'vue'
import { ETIQUETA_ESTADO } from '../domain/reglas'
import type { Estado, ItemId, TipoMoto, Transmision } from '../domain/types'
import type { EvalItem } from '../domain/vehiculo'

const props = defineProps<{
  tipo?: TipoMoto
  transmision: Transmision
  items: readonly EvalItem[]
}>()

/* ───────────────────────── Estado por pieza ───────────────────────── */

const mapa = computed(() => {
  const out = {} as Record<ItemId, EvalItem>
  for (const it of props.items) out[it.id] = it
  return out
})

const estadoDe = (id: ItemId): Estado => mapa.value[id]?.estado ?? 'ok'

/** CVT siempre dibuja motoneta; si no, respeta el tipo (calle por defecto). */
const variante = computed<TipoMoto>(() => {
  if (props.transmision === 'CVT' || props.tipo === 'motoneta') return 'motoneta'
  if (props.tipo === 'doble' || props.tipo === 'deportiva') return props.tipo
  return 'calle'
})

/* ───────────────────────── Lenguaje gráfico ─────────────────────────
 * Línea principal 1.8 (tinta 84 %), detalle mecánico 1.15 (tinta tenue 48 %),
 * rellenos tonales opacos para que las piezas se oculten entre sí con limpieza.
 * Solo warn/crit colorean la pieza real: tinte suave + trazo semántico.
 */
type Attrs = Record<string, string | number>

const INK = 'rgb(var(--c-ink) / 0.84)'
const FINO = 'rgb(var(--c-ink-muted) / 0.48)'
const PANEL = 'rgb(var(--c-elevated))'
const TONO = 'rgb(var(--c-line))'

const linea: Attrs = { stroke: INK, 'stroke-width': 1.8 }
const panel: Attrs = { ...linea, fill: PANEL }
const tono: Attrs = { ...linea, fill: TONO }
const fino: Attrs = { stroke: FINO, 'stroke-width': 1.15 }
const pelo: Attrs = { stroke: FINO, 'stroke-width': 0.7 }
const suelo: Attrs = { stroke: 'rgb(var(--c-ink) / 0.1)', 'stroke-width': 1 }

/** Pieza con relleno: tinte semántico solo si está en alerta. */
const pieza = (id: ItemId, base: Attrs = panel): Attrs => {
  const e = estadoDe(id)
  if (e === 'ok') return base
  return { ...base, fill: `rgb(var(--c-${e}-surface))`, stroke: `rgb(var(--c-${e}-solid))` }
}

/** Trazo sin relleno de una pieza (cadena, líneas de contorno). */
const trazo = (id: ItemId, ancho = 1.8): Attrs => {
  const e = estadoDe(id)
  return { stroke: e === 'ok' ? INK : `rgb(var(--c-${e}-solid))`, 'stroke-width': ancho }
}

/** Detalle mecánico fino de una pieza. */
const detalle = (id: ItemId): Attrs => {
  const e = estadoDe(id)
  return e === 'ok' ? fino : { stroke: `rgb(var(--c-${e}-solid) / 0.7)`, 'stroke-width': 1.15 }
}

const dotClass = (id: ItemId) => {
  const e = estadoDe(id)
  if (e === 'crit') return 'size-4 bg-crit-solid border-2 border-elevated ring-4 ring-crit-solid/28 shadow-[0_2px_6px_rgba(0,0,0,0.22)]'
  if (e === 'warn') return 'size-4 bg-warn-solid border-2 border-elevated ring-4 ring-warn-solid/25 shadow-[0_2px_6px_rgba(0,0,0,0.20)]'
  return 'size-3.5 bg-ok-solid border-2 border-elevated shadow-[0_1px_4px_rgba(0,0,0,0.22)]'
}

/* ───────────────────────── Geometría ───────────────────────── */

type Pt = readonly [number, number]
const r2 = (n: number) => Math.round(n * 100) / 100
const f = (p: Pt) => `${r2(p[0])} ${r2(p[1])}`
const rad = (deg: number) => (deg * Math.PI) / 180
const polar = (cx: number, cy: number, r: number, deg: number): Pt => [
  cx + r * Math.cos(rad(deg)),
  cy + r * Math.sin(rad(deg)),
]

/** Círculo como subtrayecto (para bandas con evenodd). */
const circ = (cx: number, cy: number, r: number) =>
  `M${r2(cx - r)} ${r2(cy)}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`

/** Banda anular (llanta) entre dos radios. */
const banda = (cx: number, cy: number, rIn: number, rOut: number) => circ(cx, cy, rOut) + circ(cx, cy, rIn)

/** Segmento de banda circular (salpicaderas) de a1 a a2 grados (sentido horario). */
const arcoBanda = (cx: number, cy: number, rIn: number, rOut: number, a1: number, a2: number) => {
  const g = Math.abs(a2 - a1) > 180 ? 1 : 0
  return (
    `M${f(polar(cx, cy, rOut, a1))}A${rOut} ${rOut} 0 ${g} 1 ${f(polar(cx, cy, rOut, a2))}` +
    `L${f(polar(cx, cy, rIn, a2))}A${rIn} ${rIn} 0 ${g} 0 ${f(polar(cx, cy, rIn, a1))}Z`
  )
}

/** Tubo con extremos redondos (horquilla, basculante, chasis). */
const tubo = (x1: number, y1: number, x2: number, y2: number, w: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1)
  const h = w / 2
  const nx = (-(y2 - y1) / L) * h
  const ny = ((x2 - x1) / L) * h
  return (
    `M${f([x1 + nx, y1 + ny])}L${f([x2 + nx, y2 + ny])}A${h} ${h} 0 0 0 ${f([x2 - nx, y2 - ny])}` +
    `L${f([x1 - nx, y1 - ny])}A${h} ${h} 0 0 0 ${f([x1 + nx, y1 + ny])}Z`
  )
}

/** Bloque recto alrededor de un eje (cilindro). */
const bloque = (x1: number, y1: number, x2: number, y2: number, w: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1)
  const nx = (-(y2 - y1) / L) * (w / 2)
  const ny = ((x2 - x1) / L) * (w / 2)
  return `M${f([x1 + nx, y1 + ny])}L${f([x2 + nx, y2 + ny])}L${f([x2 - nx, y2 - ny])}L${f([x1 - nx, y1 - ny])}Z`
}

/** n travesaños perpendiculares a un eje (aletas de cilindro, fuelles). */
const travesanos = (x1: number, y1: number, x2: number, y2: number, w: number, n: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1)
  const nx = (-(y2 - y1) / L) * (w / 2)
  const ny = ((x2 - x1) / L) * (w / 2)
  let d = ''
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1)
    const cx = x1 + (x2 - x1) * t
    const cy = y1 + (y2 - y1) * t
    d += `M${f([cx + nx, cy + ny])}L${f([cx - nx, cy - ny])}`
  }
  return d
}

/** Espiral de amortiguador (zig-zag sobre el eje). */
const resorte = (x1: number, y1: number, x2: number, y2: number, amp: number, vueltas: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1)
  const nx = (-(y2 - y1) / L) * amp
  const ny = ((x2 - x1) / L) * amp
  let d = `M${f([x1, y1])}`
  const pasos = vueltas * 2
  for (let i = 1; i < pasos; i++) {
    const t = i / pasos
    const s = i % 2 ? 1 : -1
    d += `L${f([x1 + (x2 - x1) * t + nx * s, y1 + (y2 - y1) * t + ny * s])}`
  }
  return `${d}L${f([x2, y2])}`
}

/** Tangentes exteriores entre dos círculos (cadena / cubierta CVT). */
const tangentes = (x1: number, y1: number, ra: number, x2: number, y2: number, rb: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / L
  const uy = (y2 - y1) / L
  const k = (ra - rb) / L
  const h = Math.sqrt(1 - k * k)
  const sup: Pt = [k * ux + h * uy, k * uy - h * ux]
  const inf: Pt = [k * ux - h * uy, k * uy + h * ux]
  return {
    k,
    sup: [[x1 + ra * sup[0], y1 + ra * sup[1]], [x2 + rb * sup[0], y2 + rb * sup[1]]] as const,
    inf: [[x1 + ra * inf[0], y1 + ra * inf[1]], [x2 + rb * inf[0], y2 + rb * inf[1]]] as const,
  }
}

/** Contorno envolvente de dos círculos (lazo de cadena, carcasa CVT). */
const casco = (x1: number, y1: number, ra: number, x2: number, y2: number, rb: number) => {
  const t = tangentes(x1, y1, ra, x2, y2, rb)
  const gA = t.k > 0 ? 1 : 0
  const gB = t.k < 0 ? 1 : 0
  return (
    `M${f(t.sup[0])}L${f(t.sup[1])}A${rb} ${rb} 0 ${gB} 1 ${f(t.inf[1])}` +
    `L${f(t.inf[0])}A${ra} ${ra} 0 ${gA} 1 ${f(t.sup[0])}Z`
  )
}

/** Radios finos cruzados (rin de rayos). */
const radios = (cx: number, cy: number, rHub: number, rRin: number, n: number) => {
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i
    const giro = i % 2 ? 34 : -34
    d += `M${f(polar(cx, cy, rHub, a))}L${f(polar(cx, cy, rRin, a + giro))}`
  }
  return d
}

/** Brazos de rin de aleación (ahusados; `dividido` = brazo en Y deportivo). */
const brazos = (cx: number, cy: number, rHub: number, rRin: number, n: number, dividido: boolean) => {
  let d = ''
  const brazo = (a: number, b: number, wHub: number, wRin: number) => {
    const ah = (wHub / rHub) * (180 / Math.PI)
    const ar = (wRin / rRin) * (180 / Math.PI)
    d +=
      `M${f(polar(cx, cy, rHub, a - ah))}L${f(polar(cx, cy, rRin, b - ar))}` +
      `L${f(polar(cx, cy, rRin, b + ar))}L${f(polar(cx, cy, rHub, a + ah))}Z`
  }
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i - 90
    if (dividido) {
      brazo(a, a - 9, 0.7, 0.75)
      brazo(a, a + 9, 0.7, 0.75)
    } else {
      brazo(a, a, 1.6, 2.4)
    }
  }
  return d
}

/** Barrenos de disco de freno. */
const barrenos = (cx: number, cy: number, r: number, n: number) =>
  Array.from({ length: n }, (_, i) => polar(cx, cy, r, (360 / n) * i + 18))

interface Rueda {
  cx: number
  cy: number
  /** Radio exterior de la llanta. */
  r: number
  /** Radio del rin (borde interior de la llanta). */
  rin: number
  tipo: 'rayos' | 'aleacion' | 'aleacion-y'
  tacos?: boolean
}

interface Geo {
  trasera: Rueda
  delantera: Rueda
  /** Catarina trasera (eje) y piñón de salida; ausente en CVT. */
  cadena?: { rx: number; ry: number; rr: number; px: number; py: number; pr: number }
  /** Carcasa CVT: polea trasera y polea motriz. */
  cvt?: { rx: number; ry: number; rr: number; px: number; py: number; pr: number }
  disco: { r: number; rInt: number; barrenos: number }
  /** Mordaza: posición polar sobre el disco delantero y tamaño. */
  pinza: { r: number; ang: number; w: number; h: number }
  aceite: Pt
  bujia: Pt
}

const GEO: Record<TipoMoto, Geo> = {
  calle: {
    trasera: { cx: 106, cy: 83, r: 24, rin: 18, tipo: 'rayos' },
    delantera: { cx: 214, cy: 83, r: 24, rin: 18, tipo: 'rayos' },
    cadena: { rx: 106, ry: 83, rr: 8.4, px: 151, py: 82, pr: 4.6 },
    disco: { r: 10.6, rInt: 6.6, barrenos: 0 },
    pinza: { r: 9.2, ang: -150, w: 7.6, h: 4.6 },
    aceite: [166, 88.2],
    bujia: [173.2, 55.8],
  },
  motoneta: {
    trasera: { cx: 110, cy: 88.5, r: 18.5, rin: 12.6, tipo: 'aleacion' },
    delantera: { cx: 208, cy: 88.5, r: 18.5, rin: 12.6, tipo: 'aleacion' },
    cvt: { rx: 110, ry: 88.5, rr: 8, px: 146, py: 84, pr: 11 },
    disco: { r: 8.6, rInt: 5.2, barrenos: 0 },
    pinza: { r: 7.6, ang: -150, w: 6.8, h: 4.2 },
    aceite: [163.4, 91.2],
    bujia: [147.6, 62.6],
  },
  doble: {
    trasera: { cx: 104, cy: 82, r: 25, rin: 19, tipo: 'rayos', tacos: true },
    delantera: { cx: 216, cy: 80, r: 27, rin: 21, tipo: 'rayos', tacos: true },
    cadena: { rx: 104, ry: 82, rr: 9, px: 153, py: 79.4, pr: 4.6 },
    disco: { r: 11.4, rInt: 7.2, barrenos: 0 },
    pinza: { r: 10, ang: -150, w: 7.6, h: 4.6 },
    aceite: [164.6, 85.8],
    bujia: [175, 53.4],
  },
  deportiva: {
    trasera: { cx: 106, cy: 84, r: 23, rin: 18.2, tipo: 'aleacion-y' },
    delantera: { cx: 212, cy: 84, r: 23, rin: 18.2, tipo: 'aleacion-y' },
    cadena: { rx: 106, ry: 84, rr: 8.6, px: 152.4, py: 81, pr: 4.6 },
    disco: { r: 14.2, rInt: 9.8, barrenos: 10 },
    pinza: { r: 12.4, ang: -150, w: 10, h: 5.4 },
    aceite: [165.6, 86.6],
    bujia: [173.6, 55.2],
  },
}

const g = computed(() => GEO[variante.value])
const ruedas = computed(() => [g.value.trasera, g.value.delantera])

const cadenaD = computed(() => {
  const c = g.value.cadena
  return c ? casco(c.rx, c.ry, c.rr, c.px, c.py, c.pr) : ''
})

const pinzaPos = computed(() => {
  const { delantera: d, pinza: p } = g.value
  return polar(d.cx, d.cy, p.r, p.ang)
})

/** Coordenadas exactas de cada punto en el viewBox, derivadas de la pieza real. */
const puntos = computed<{ id: ItemId; x: number; y: number }[]>(() => {
  const geo = g.value
  const t = geo.trasera
  const llanta = polar(t.cx, t.cy, (t.r + t.rin) / 2, 135)
  let trans: Pt
  if (geo.cadena) {
    const c = geo.cadena
    const inf = tangentes(c.rx, c.ry, c.rr, c.px, c.py, c.pr).inf
    trans = [(inf[0][0] + inf[1][0]) / 2, (inf[0][1] + inf[1][1]) / 2]
  } else {
    const c = geo.cvt!
    trans = [c.rx + (c.px - c.rx) * 0.47, c.ry + (c.py - c.ry) * 0.47]
  }
  const fr = pinzaPos.value
  const lista: [ItemId, Pt][] = [
    ['llantas', llanta],
    ['transmision', trans],
    ['aceite', geo.aceite],
    ['bujia', geo.bujia],
    ['frenos', fr],
  ]
  return lista.map(([id, p]) => ({ id, x: r2(p[0]), y: r2(p[1]) }))
})
</script>

<template>
  <section class="relative" aria-label="Mapa visual de tu moto" data-silhouette :data-variant="variante">
    <div class="relative mx-auto w-full max-w-[244px] aspect-[2/1]">
      <svg
        viewBox="58 8 204 102"
        class="block h-full w-full"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <!-- Piso -->
        <path d="M62 107H258" v-bind="suelo" />

        <!-- ═════════ Ruedas (llantas) ═════════ -->
        <g v-for="(w, i) in ruedas" :key="i">
          <path :d="banda(w.cx, w.cy, w.rin, w.r)" fill-rule="evenodd" v-bind="pieza('llantas', tono)" />
          <circle
            v-if="w.tacos"
            :cx="w.cx"
            :cy="w.cy"
            :r="w.r + 0.9"
            v-bind="trazo('llantas', 1.7)"
            stroke-dasharray="1.5 1.7"
            stroke-linecap="butt"
          />
          <circle :cx="w.cx" :cy="w.cy" :r="w.r - 2.3" v-bind="detalle('llantas')" />
          <circle :cx="w.cx" :cy="w.cy" :r="w.rin - 1.6" v-bind="fino" />
          <path v-if="w.tipo === 'rayos'" :d="radios(w.cx, w.cy, 3.4, w.rin - 1.6, 18)" v-bind="pelo" />
          <path
            v-else
            :d="brazos(w.cx, w.cy, 4.4, w.rin - 1.4, 5, w.tipo === 'aleacion-y')"
            :fill="PANEL"
            v-bind="fino"
          />
          <circle :cx="w.cx" :cy="w.cy" r="3.6" :fill="PANEL" v-bind="fino" />
          <circle :cx="w.cx" :cy="w.cy" r="1.1" :fill="FINO" />
        </g>

        <!-- ═════════ CALLE · chasis y motor ═════════ -->
        <g v-if="variante === 'calle'">
          <!-- salpicadera trasera -->
          <path :d="arcoBanda(106, 83, 26.4, 28.2, -172, -80)" v-bind="panel" />
          <!-- basculante y amortiguador con espiral -->
          <path :d="tubo(146, 76, 106, 83, 5)" v-bind="tono" />
          <path :d="tubo(117.2, 80.6, 121, 53, 2.8)" v-bind="panel" />
          <path :d="resorte(117.6, 77.4, 120.5, 57.4, 2.6, 7)" v-bind="fino" />
          <!-- chasis: bajante delantero y poste trasero -->
          <path :d="tubo(190.6, 45, 183.6, 67, 3.4)" v-bind="panel" />
          <path :d="tubo(148, 50, 146, 76, 3.6)" v-bind="panel" />
          <!-- carburador -->
          <rect x="153.6" y="59.4" width="8" height="6" rx="1.6" :fill="PANEL" v-bind="fino" />
          <!-- escape: múltiple + silenciador lateral bajo -->
          <path d="M182.6 57.6C188.6 60 190.2 68 189.4 78C188.8 88 185 96.2 176 97.4L160 97.8" :stroke="INK" stroke-width="4.4" />
          <path d="M182.6 57.6C188.6 60 190.2 68 189.4 78C188.8 88 185 96.2 176 97.4L160 97.8" :stroke="PANEL" stroke-width="1.4" />
          <path
            d="M162 94.6L131 93.4C127.6 93.3 125.6 95.3 125.6 97.4C125.6 99.5 127.6 101.3 131 101.2L162 100.8C164 100.8 165 99.4 165 97.7C165 96 164 94.6 162 94.6Z"
            v-bind="panel"
          />
          <path d="M134 96.6L159 97.2" v-bind="fino" />
          <!-- cárter (aceite) -->
          <path
            d="M150 73C150 69.5 152.6 68 156.5 68L177 68C182 68 185 71 185 76L184.2 85C183.6 90.6 179.6 93.6 173.4 93.6L160 93.6C154.2 93.6 150.6 90.4 150.2 85.6Z"
            v-bind="pieza('aceite')"
          />
          <circle cx="172" cy="79.4" r="7.2" v-bind="detalle('aceite')" />
          <circle cx="172" cy="79.4" r="3" v-bind="detalle('aceite')" />
          <path d="M163.6 93.6H168.4" v-bind="trazo('aceite', 2.2)" />
          <!-- cilindro con aletas -->
          <path :d="bloque(170, 68, 172.55, 58.6, 16)" v-bind="panel" />
          <path :d="travesanos(170, 68, 172.55, 58.6, 20, 3)" v-bind="linea" stroke-width="1.15" />
          <!-- cabeza + capuchón de bujía -->
          <path
            d="M164.3 58.6L163.7 55.6C163.5 54 164.4 53 166.1 53L180.6 53C182.4 53 183.4 54 183.2 55.6L182.6 58.6Z"
            v-bind="pieza('bujia')"
          />
          <path d="M165 55.8H182.4" v-bind="detalle('bujia')" />
          <path :d="tubo(167.4, 55.6, 159.6, 56.8, 3)" v-bind="pieza('bujia', tono)" />
          <path d="M158.2 56.9C155.4 56.6 154.2 54.8 154.6 52" v-bind="detalle('bujia')" />
          <!-- estribo -->
          <path :d="tubo(146.4, 84.4, 139.4, 85.6, 2.4)" v-bind="tono" />
        </g>

        <!-- ═════════ DOBLE PROPÓSITO · chasis y motor ═════════ -->
        <g v-else-if="variante === 'doble'">
          <path :d="tubo(148, 74, 104, 82, 5.2)" v-bind="tono" />
          <path :d="tubo(131.6, 76.6, 137.4, 51, 3.2)" v-bind="panel" />
          <path :d="resorte(132.2, 73.4, 136.6, 55, 2.7, 6)" v-bind="fino" />
          <path :d="tubo(198, 36, 186.8, 68, 3.6)" v-bind="panel" />
          <path :d="tubo(152.4, 44, 148, 74, 3.8)" v-bind="panel" />
          <rect x="155.4" y="57.4" width="8" height="6" rx="1.6" :fill="PANEL" v-bind="fino" />
          <!-- cubrecárter -->
          <path
            d="M152.2 89.2C157 93 165 94.6 176 94.2C182.6 94 186.6 91.8 188.6 87.8L186.6 86.6C184.6 89.8 180.6 91.6 175.6 91.8C165 92.2 158 91 153.8 87.8Z"
            v-bind="panel"
          />
          <!-- cárter (aceite) -->
          <path
            d="M152 71C152 67.6 154.6 66 158.4 66L178.6 66C183.4 66 186.4 69 186.4 74L185.6 82.4C185 87.6 181.2 90.4 175.2 90.4L161.6 90.4C156 90.4 152.6 87.4 152.2 82.8Z"
            v-bind="pieza('aceite')"
          />
          <circle cx="173.6" cy="79.2" r="6.4" v-bind="detalle('aceite')" />
          <circle cx="173.6" cy="79.2" r="2.7" v-bind="detalle('aceite')" />
          <path d="M162.2 90.4H167" v-bind="trazo('aceite', 2.2)" />
          <!-- cilindro, cabeza y bujía -->
          <path :d="bloque(171.4, 66, 174.1, 56, 16)" v-bind="panel" />
          <path :d="travesanos(171.4, 66, 174.1, 56, 20, 3)" v-bind="linea" stroke-width="1.15" />
          <path
            d="M165.8 56L165.2 53C165 51.6 165.9 50.6 167.5 50.6L182 50.6C183.7 50.6 184.7 51.6 184.5 53L183.9 56Z"
            v-bind="pieza('bujia')"
          />
          <path d="M166.4 53.3H183.8" v-bind="detalle('bujia')" />
          <path :d="tubo(169, 53.2, 161.2, 54.6, 3)" v-bind="pieza('bujia', tono)" />
          <!-- escape elevado -->
          <path
            d="M184.2 54.8C189.4 56.6 191 62.4 189.4 66.6C187.8 70.4 183.4 71.2 178 71L160 70.4C152.4 70.2 146.6 67 142.6 62"
            :stroke="INK"
            stroke-width="4.4"
          />
          <path
            d="M184.2 54.8C189.4 56.6 191 62.4 189.4 66.6C187.8 70.4 183.4 71.2 178 71L160 70.4C152.4 70.2 146.6 67 142.6 62"
            :stroke="PANEL"
            stroke-width="1.4"
          />
        </g>

        <!-- ═════════ DEPORTIVA · chasis y motor ═════════ -->
        <g v-else-if="variante === 'deportiva'">
          <path :d="arcoBanda(106, 84, 25, 26.6, -128, -78)" v-bind="panel" />
          <path :d="tubo(147.4, 75.6, 106, 84, 6.4)" v-bind="tono" />
          <path d="M140 77.6L113 83" v-bind="fino" />
          <path :d="tubo(152.6, 48, 148, 76, 4.4)" v-bind="panel" />
          <path :d="tubo(152.6, 97.6, 145.4, 96.4, 3.4)" v-bind="tono" />
          <!-- cárter (aceite) -->
          <path
            d="M151 73C151 69.6 153.6 68 157.4 68L178 68C182.8 68 185.6 71 185.6 76L184.8 84.4C184.2 89.6 180.4 92 174.2 92L161 92C155.4 92 151.8 89 151.4 84.4Z"
            v-bind="pieza('aceite')"
          />
          <circle cx="173" cy="79.6" r="6.6" v-bind="detalle('aceite')" />
          <circle cx="173" cy="79.6" r="2.8" v-bind="detalle('aceite')" />
          <!-- cilindro, cabeza y bujía -->
          <path :d="bloque(170, 68, 172.68, 58, 16)" v-bind="panel" />
          <path :d="travesanos(170, 68, 172.68, 58, 20, 3)" v-bind="linea" stroke-width="1.15" />
          <path
            d="M164.4 58L163.8 55C163.6 53.6 164.5 52.6 166.1 52.6L180.8 52.6C182.5 52.6 183.5 53.6 183.3 55L182.7 58Z"
            v-bind="pieza('bujia')"
          />
          <path d="M165.1 55.3H182.6" v-bind="detalle('bujia')" />
          <path :d="tubo(167.4, 55.2, 159.8, 56.6, 3)" v-bind="pieza('bujia', tono)" />
          <!-- quilla inferior -->
          <path
            d="M189.6 73.8C190.2 80.4 189.2 87 186.2 91.6C182 97 172 99.2 158 98.4L151.4 97.8C152 95.6 154 94.4 157 94.4L174 94C180.4 93.8 183.4 90.6 184.2 85L185.4 76Z"
            v-bind="panel"
          />
          <path d="M184 92.8C178 95.6 170 96.6 160 96.2" v-bind="fino" />
        </g>

        <!-- ═════════ MOTONETA · motor y suspensión ═════════ -->
        <g v-else>
          <!-- bloque motor / aceite -->
          <path
            d="M144 84.6L163.6 83C168 82.7 170.8 85 170.8 88.6L170.4 93.2C170 96.6 167.4 98.4 163.6 98.4L148 98.4C145.6 98.4 144 96.6 144 94Z"
            v-bind="pieza('aceite')"
          />
          <path d="M166.6 85.6V96.2M168.9 86.2V95.4" v-bind="detalle('aceite')" />
          <path d="M156 98.4H160.8" v-bind="trazo('aceite', 2.2)" />
          <!-- amortiguador trasero -->
          <path :d="tubo(115.8, 81.4, 118.6, 63.4, 3)" v-bind="panel" />
          <path :d="resorte(116.2, 78.6, 118.2, 66.6, 2.5, 4)" v-bind="fino" />
        </g>

        <!-- ═════════ Transmisión por cadena ═════════ -->
        <g v-if="g.cadena">
          <circle :cx="g.cadena.rx" :cy="g.cadena.ry" :r="g.cadena.rr" v-bind="pieza('transmision')" />
          <circle :cx="g.cadena.rx" :cy="g.cadena.ry" :r="g.cadena.rr * 0.55" v-bind="detalle('transmision')" />
          <circle :cx="g.cadena.px" :cy="g.cadena.py" :r="g.cadena.pr" v-bind="pieza('transmision')" />
          <path :d="cadenaD" v-bind="trazo('transmision', 1.1)" />
          <path :d="cadenaD" v-bind="trazo('transmision', 2.6)" stroke-dasharray="1.2 1" stroke-linecap="butt" />
          <circle :cx="g.cadena.rx" :cy="g.cadena.ry" r="2" :fill="PANEL" v-bind="fino" />
          <circle :cx="g.cadena.px" :cy="g.cadena.py" r="1.4" :fill="FINO" />
        </g>

        <!-- ═════════ CALLE · carrocería ═════════ -->
        <g v-if="variante === 'calle'">
          <!-- tapa lateral y colín -->
          <path d="M147.2 50.4L125 49.8C123 53.2 123.4 58 126.6 61.2L141.6 62.4C145.4 58.6 147.4 54.4 147.2 50.4Z" v-bind="panel" />
          <path d="M130 55.2L141.4 55.8" v-bind="fino" />
          <path d="M125 49.8L85.2 48.4C84.6 50.6 85.6 52.6 88 53.4L121 56.6C122.6 54.4 123.6 52 125 49.8Z" v-bind="panel" />
          <rect x="80.6" y="45.6" width="4.6" height="3.6" rx="1.4" v-bind="panel" stroke-width="1.15" />
          <!-- asiento corrido escalonado -->
          <path
            d="M149 43.4C140 43.8 131 45.6 123 45.6C117.4 45.6 115 42.6 109.5 42.2L89 42C85.4 42 83.6 43.4 84 45.6L85 48.4L148.4 49.6Z"
            v-bind="tono"
          />
          <!-- parrilla trasera -->
          <path d="M76.4 40.6H95.6M79.8 40.6L82.4 45.6M92.6 40.6L93.6 42" :stroke="INK" stroke-width="1.3" />
          <!-- tanque esculpido -->
          <path
            d="M188.6 44.5C186.6 40.2 180 37.3 170 36.8C161 36.4 153.4 38.4 148.8 42.4C147.2 44 147.4 47.4 149 49.6C158 52.4 175 52.2 184.4 50.4C187.8 49.7 189.6 47.6 188.6 44.5Z"
            v-bind="panel"
          />
          <path d="M155 46.8C162 48.4 172 48.2 179 46.4" v-bind="fino" />
          <path d="M163.6 36.7H170.4" :stroke="INK" stroke-width="2.4" />
        </g>

        <!-- ═════════ DOBLE PROPÓSITO · carrocería ═════════ -->
        <g v-else-if="variante === 'doble'">
          <!-- colín alto + placa lateral -->
          <path
            d="M118 44.4L94 44.4C88 44.4 82 43 75.6 40.6L73.2 39.6L72.6 41C78 44.6 85 47.8 92 48.8L117.6 49.2Z"
            v-bind="panel"
          />
          <path d="M150 44.6L118 44.4C116.6 49 117.4 54.6 121 58.4L140 60C146 56.4 149.6 50.6 150 44.6Z" v-bind="panel" />
          <path d="M124 51.6L143 52.4" v-bind="fino" />
          <!-- escape elevado: silenciador -->
          <path :d="casco(104.4, 52.6, 3.2, 141, 60.6, 3.8)" v-bind="panel" />
          <path d="M110 53.4L136 59" v-bind="fino" />
          <path :d="tubo(104.4, 52.6, 99.8, 51.6, 2.4)" v-bind="tono" />
          <!-- asiento recto -->
          <path
            d="M164 39.4C150 38.4 120 38.2 98 38.4C93.6 38.4 91.4 40 92 42.4L93 44.4L162.4 44.6C165.4 44.6 166.4 41.2 164 39.4Z"
            v-bind="tono"
          />
          <!-- tanque compacto inclinado + cubierta -->
          <path
            d="M199 33.6C195 30 186.6 29.4 178 31.4C171.6 32.8 166 35.6 162.4 39C161.6 40.6 162.2 42.4 164 43C172 44 182 43.4 190 41.6C194.4 40.6 198 38.4 199.4 36.4C200 35.4 199.8 34.4 199 33.6Z"
            v-bind="panel"
          />
          <path d="M197.6 38.4C193 43.2 186.8 46.6 179.6 48.4L173.6 48.8C172.8 46.6 173.6 44.6 175.6 43.6L190.4 41.2Z" v-bind="panel" />
          <path d="M179 45.8L188.6 43.8" v-bind="fino" />
        </g>

        <!-- ═════════ DEPORTIVA · carrocería ═════════ -->
        <g v-else-if="variante === 'deportiva'">
          <!-- colín elevado -->
          <path
            d="M152.4 48.4L124.6 45.4C112 43.4 98 41 86 37.8L79.4 36.2L80 38.4C86 42.4 95 47.4 104 50.2C112 52.6 120 53.4 128 53L150 50.8Z"
            v-bind="panel"
          />
          <path d="M80.4 38.2L86.6 41.6" :stroke="INK" stroke-width="1.3" />
          <path d="M146 50.4C136 51 120 51 108 48.6" v-bind="fino" />
          <!-- asientos piloto / pasajero -->
          <path d="M121 44.8C113.6 43.6 106 42.2 99.6 40.8C97.8 40.4 97 41.2 97.4 42.4L98.2 43.4C106 45 114 46.4 121.6 47.2Z" v-bind="tono" />
          <path d="M153.4 42C146 43.4 138 45.4 128 45.6L122.6 45.4L122.2 48.6L152.6 48.4Z" v-bind="tono" />
          <!-- tanque musculoso -->
          <path
            d="M191 40.4C187.4 36 180 33.6 171 33.8C163 34 156.6 36.8 152.4 41C151 42.6 151.4 45.4 153 47C162 49.4 176 49.6 186.6 48.2C189.4 47.8 191.4 45.6 191.4 43.2Z"
            v-bind="panel"
          />
          <path d="M158 43.6C166 41.2 176 41 184.6 42.8" v-bind="fino" />
        </g>

        <!-- ═════════ MOTONETA · carrocería y CVT ═════════ -->
        <g v-else>
          <!-- carrocería trasera fluida + piso plano -->
          <path
            d="M191 81L186 76.4L160.8 76.4C157.6 76.4 156.2 74.6 156 71.6L155.2 56C155 54.6 154 54 152.6 54L96 52.6C90 52.4 85.6 53.4 83 55.4L80.6 57.6C81.6 60.4 84.4 61.6 88.2 61.6C100 61.6 112 63.4 122 66.4C130 68.8 140 74 146 80L148 81Z"
            v-bind="panel"
          />
          <path d="M150.4 66C130 61.4 108 58.4 88 57.6" v-bind="fino" />
          <path d="M82.2 56C83.8 58.2 85.8 59.4 88.6 59.8" :stroke="INK" stroke-width="1.3" />
          <!-- asiento amplio -->
          <path
            d="M157.4 53.8C157 50 154.4 48 150 47.6C140 47 130 48.4 122 48.6C116 48.8 112 46.2 106 45.8L94 45.4C89 45.2 86.6 47 87 50L88 52.8L156 54.2Z"
            v-bind="tono"
          />
          <!-- acceso a bujía bajo el asiento (ventana técnica) -->
          <rect x="140.2" y="57" width="14.6" height="11.2" rx="2.6" :fill="TONO" v-bind="fino" stroke-dasharray="1.6 1.4" />
          <path d="M141.8 66.4L144.4 61.4H152.6L153.4 66.4Z" v-bind="pieza('bujia')" stroke-width="1.3" />
          <path :d="tubo(148, 61.2, 150.4, 57.8, 2.6)" v-bind="pieza('bujia', tono)" stroke-width="1.3" />
          <!-- cubierta CVT (transmision) -->
          <path :d="casco(110, 88.5, 8, 146, 84, 11)" v-bind="pieza('transmision')" />
          <path :d="casco(111.4, 88.3, 4.6, 145.6, 84.1, 7.6)" v-bind="detalle('transmision')" />
          <path d="M139.4 76.4L136.8 80.4M143 75.2L140.4 79.6M146.6 74.6L144 79.2" v-bind="detalle('transmision')" />
          <circle cx="110" cy="88.5" r="2.2" :fill="PANEL" v-bind="fino" />
        </g>

        <!-- ═════════ Disco de freno delantero ═════════ -->
        <g>
          <circle
            :cx="g.delantera.cx"
            :cy="g.delantera.cy"
            :r="g.disco.r"
            v-bind="pieza('frenos')"
            :stroke-width="variante === 'deportiva' ? 1.8 : 1.4"
          />
          <circle :cx="g.delantera.cx" :cy="g.delantera.cy" :r="g.disco.rInt" v-bind="detalle('frenos')" />
          <circle
            v-for="(b, i) in barrenos(g.delantera.cx, g.delantera.cy, (g.disco.r + g.disco.rInt) / 2, g.disco.barrenos)"
            :key="i"
            :cx="r2(b[0])"
            :cy="r2(b[1])"
            r="0.75"
            :fill="FINO"
          />
          <circle :cx="g.delantera.cx" :cy="g.delantera.cy" r="3.4" :fill="PANEL" v-bind="fino" />
          <circle :cx="g.delantera.cx" :cy="g.delantera.cy" r="1.1" :fill="FINO" />
        </g>

        <!-- ═════════ CALLE · tren delantero ═════════ -->
        <g v-if="variante === 'calle'">
          <path :d="arcoBanda(214, 83, 26.4, 28.2, -160, -28)" v-bind="panel" />
          <path :d="tubo(206.4, 66.7, 193, 38, 3.6)" v-bind="panel" />
          <path :d="tubo(214, 83, 206.4, 66.7, 5.4)" v-bind="tono" />
          <!-- manubrio, espejo -->
          <path :d="tubo(193, 38, 190.4, 31.4, 2.6)" v-bind="panel" />
          <path d="M188.8 30.8L185.6 21.8" :stroke="INK" stroke-width="1.3" />
          <ellipse cx="184.8" cy="19.6" rx="4.2" ry="2.2" transform="rotate(-12 184.8 19.6)" v-bind="panel" stroke-width="1.4" />
          <path :d="tubo(187, 30.6, 179.6, 31.2, 3.2)" v-bind="tono" />
          <path d="M187 31.8L192 33.8" v-bind="fino" />
          <!-- velocímetro y faro redondo -->
          <circle cx="197.8" cy="33.6" r="3.3" v-bind="panel" stroke-width="1.4" />
          <circle cx="202.6" cy="43.2" r="6.4" v-bind="panel" />
          <circle cx="202.6" cy="43.2" r="3.6" v-bind="fino" />
          <path d="M207.4 39.2A6.2 6.2 0 0 1 207.4 47.2" v-bind="fino" />
        </g>

        <!-- ═════════ DOBLE PROPÓSITO · tren delantero ═════════ -->
        <g v-else-if="variante === 'doble'">
          <path :d="tubo(209.2, 59.1, 199, 28, 3.8)" v-bind="panel" />
          <path :d="tubo(209.4, 59.6, 205.4, 47.6, 5.2)" v-bind="panel" />
          <path :d="travesanos(209.4, 59.6, 205.4, 47.6, 5.2, 4)" v-bind="fino" />
          <path :d="tubo(216, 80, 209.2, 59.1, 5.6)" v-bind="tono" />
          <!-- salpicadera alta tipo enduro -->
          <path
            d="M190.6 45.6C198 41.6 212 40.6 226 42.6C231 43.4 235.4 45.2 238.4 47.6L237 49C232 47.4 226.4 46.6 220 46.6C208 46.6 198.6 47.6 191.8 48.8Z"
            v-bind="panel"
          />
          <!-- máscara con faro -->
          <path d="M203.6 25.6L209.4 27C211.4 31 212.2 36 211.2 41L209.6 43.4L205.4 42.6C206.2 37 205.4 31 203.6 25.6Z" v-bind="panel" />
          <ellipse cx="208.4" cy="34.4" rx="1.5" ry="3.4" v-bind="fino" />
          <!-- manubrio alto con cubremanos -->
          <path :d="tubo(199, 28, 196.6, 21.6, 2.6)" v-bind="panel" />
          <path :d="tubo(194, 20.8, 186, 21.2, 3.2)" v-bind="tono" />
          <path d="M195 18.6C198.8 18 201.8 19.6 201.8 22.4L197.4 22.4C197 20.8 196.2 19.6 195 18.6Z" v-bind="panel" stroke-width="1.3" />
        </g>

        <!-- ═════════ DEPORTIVA · tren delantero ═════════ -->
        <g v-else-if="variante === 'deportiva'">
          <path :d="tubo(204.8, 68.6, 191, 39, 3.8)" v-bind="panel" />
          <path :d="tubo(212, 84, 204.8, 68.6, 5.6)" v-bind="tono" />
          <path :d="arcoBanda(212, 84, 25, 26.6, -150, -40)" v-bind="panel" />
          <!-- semimanubrio bajo -->
          <path :d="tubo(191.6, 41.4, 184.4, 42.6, 3)" v-bind="tono" />
          <!-- carenado frontal afilado + parabrisas -->
          <path
            d="M190.8 44.6C196.4 46.8 203 48.6 211 49.6L213.4 51.2C205 54.6 198 60.4 193 67.6L189.6 73.8C187.6 70 186.6 65.4 186.8 60.6C187 54.6 188.4 49.2 190.8 44.6Z"
            v-bind="panel"
          />
          <path d="M202.6 54.2L194.8 64.6M206.6 52.6L200.2 59.6" v-bind="fino" />
          <path
            d="M224.6 47.4C220.6 42.6 215 38 209 35.2L194 34C192 37.4 191 41 190.8 44.6C196.4 46.8 203 48.6 211 49.6C216 50.2 220.6 49.6 224.6 47.4Z"
            v-bind="panel"
          />
          <path d="M209 35.2C205 31.6 200.4 29.6 195.6 29.4L194 34Z" v-bind="tono" stroke-width="1.4" />
          <path d="M222.4 46.6C219.2 43.8 215.6 41.6 211.6 40.4L210.2 42.6C214.4 43.8 218.6 45.8 222 48Z" v-bind="tono" stroke-width="1.15" />
        </g>

        <!-- ═════════ MOTONETA · tren delantero y escudo ═════════ -->
        <g v-else>
          <path :d="arcoBanda(208, 88.5, 20.8, 22.6, -165, -30)" v-bind="panel" />
          <path :d="tubo(203.5, 76.5, 199.5, 64, 3.6)" v-bind="panel" />
          <path :d="tubo(208, 88.5, 203.5, 76.5, 5)" v-bind="tono" />
          <!-- escudo frontal envolvente -->
          <path
            d="M212.6 64C216.4 55 215.6 43 210 34.6L206.4 29.6C205 28 203 27.6 201 28.2L196.6 30C193.8 40 190.6 56 187.8 70.5C187.2 73.6 186.2 75.6 184 76.4L186 76.4L190.6 80.4C196 76 203 70.4 212.6 64Z"
            v-bind="panel"
          />
          <path d="M193.8 40C192.2 50 190.8 60 189.6 68" v-bind="fino" />
          <path d="M214.2 47.6C214.4 43.6 213.2 40 211.2 37.2L208.6 38.6C210 41.6 210.6 44.8 210.4 48.2Z" v-bind="tono" stroke-width="1.15" />
          <!-- cubierta de manubrio, puño y espejo -->
          <path d="M193.2 16.2L196.4 24.6" :stroke="INK" stroke-width="1.3" />
          <ellipse cx="192.4" cy="14.4" rx="4" ry="2.1" transform="rotate(-10 192.4 14.4)" v-bind="panel" stroke-width="1.4" />
          <path :d="tubo(193, 26.6, 185.6, 27.4, 3)" v-bind="tono" />
          <path d="M206 30.4C206.6 27 204.6 24.6 200.6 24.4L194.4 24.6C192.2 24.8 191.4 26.4 192 28.2L193.6 31L205 31.4Z" v-bind="panel" />
        </g>

        <!-- ═════════ Mordaza de freno delantero ═════════ -->
        <rect
          :x="-g.pinza.w / 2"
          :y="-g.pinza.h / 2"
          :width="g.pinza.w"
          :height="g.pinza.h"
          rx="1.6"
          :transform="`translate(${r2(pinzaPos[0])} ${r2(pinzaPos[1])}) rotate(${g.pinza.ang + 90})`"
          v-bind="pieza('frenos', tono)"
          stroke-width="1.4"
        />
      </svg>

      <!-- Puntos táctiles (>= 44×44 px) fijados a coordenadas del viewBox -->
      <RouterLink
        v-for="p in puntos"
        :key="p.id"
        :to="`/consumable/${p.id}`"
        class="focus-ring group absolute inline-flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        :style="{ left: `${((p.x - 58) / 204) * 100}%`, top: `${((p.y - 8) / 102) * 100}%` }"
        :aria-label="`Ver ${mapa[p.id]?.nombre ?? p.id}: ${ETIQUETA_ESTADO[estadoDe(p.id)]}`"
        :data-zone="p.id"
      >
        <span class="block rounded-full transition-transform group-hover:scale-125" :class="dotClass(p.id)" />
      </RouterLink>
    </div>
  </section>
</template>
