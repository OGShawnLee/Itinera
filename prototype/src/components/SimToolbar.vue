<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import type { Tema } from '../data/seed'
import type { TipoMoto } from '../domain/types'
import { app, avisar, empezarDesdeCero, fijarLimpio, fijarTema, restablecerDatosDePrueba } from '../store'

const router = useRouter()
const route = useRoute()

interface Captura {
  n: number
  to: string
  tema: Tema
  nota: string
}

const capturas: Captura[] = [
  { n: 1, to: '/onboarding?paso=2', tema: 'claro', nota: 'Configuración inicial' },
  { n: 2, to: '/home', tema: 'claro', nota: 'Inicio con semáforo' },
  { n: 3, to: '/notificaciones', tema: 'claro', nota: 'Pantalla de bloqueo' },
  { n: 4, to: '/export', tema: 'claro', nota: 'Resumen gratis' },
  { n: 5, to: '/consumable/aceite', tema: 'claro', nota: 'Aceite con promoción' },
  { n: 6, to: '/comercio', tema: 'claro', nota: 'Vista del comercio' },
  { n: 7, to: '/home', tema: 'oscuro', nota: 'Inicio en modo oscuro' },
  { n: 8, to: '/settings/pro', tema: 'claro', nota: 'Itinera Pro' },
]

function abrirCaptura(c: Captura) {
  restablecerDatosDePrueba()
  fijarTema(c.tema)
  router.push(c.to)
}

const siluetas: { id: TipoMoto; label: string }[] = [
  { id: 'calle', label: 'Calle' },
  { id: 'motoneta', label: 'Motoneta' },
  { id: 'doble', label: 'Doble' },
  { id: 'deportiva', label: 'Deportiva' },
]

function elegirSilueta(tipo: TipoMoto) {
  if (!app.vehiculo) return
  app.vehiculo.tipo = tipo
  app.vehiculo.transmision = tipo === 'motoneta' ? 'CVT' : 'cadena'
}

const esCVT = computed({
  get: () => app.vehiculo?.transmision === 'CVT',
  set: (v: boolean) => {
    if (app.vehiculo) app.vehiculo.transmision = v ? 'CVT' : 'cadena'
  },
})

const esOscuro = computed({
  get: () => app.prefs.tema === 'oscuro',
  set: (v: boolean) => fijarTema(v ? 'oscuro' : 'claro'),
})

function restablecer() {
  restablecerDatosDePrueba()
  avisar('Datos de prueba restablecidos')
  router.replace('/home')
}
function desdeCero() {
  empezarDesdeCero()
  router.replace('/onboarding')
}
function limpio() {
  fijarLimpio(true)
  router.replace({ path: route.path, query: { ...route.query, clean: '1' } })
}
</script>

<template>
  <aside
    data-sim-toolbar
    class="w-80 shrink-0 self-center rounded-[24px] bg-canvas p-5 text-ink shadow-[0_14px_36px_-18px_rgba(17,18,21,0.18)]"
    aria-label="Simulador"
  >
    <h2 class="section-title">Simulador del prototipo</h2>
    <p class="mt-1 text-sm text-ink-muted">Datos de ejemplo, sin conexión a nada real.</p>

    <h3 class="mt-4 text-base font-bold">Capturas de revisión</h3>
    <ul class="mt-1 flex flex-col">
      <li v-for="c in capturas" :key="c.n">
        <button
          type="button"
          class="focus-ring flex w-full min-h-11 items-center justify-between gap-2 rounded-[14px] px-2 text-left text-base font-medium text-ink hover:bg-surface"
          @click="abrirCaptura(c)"
        >
          <span>Captura {{ c.n }}</span>
          <span class="text-sm font-normal text-ink-muted">{{ c.nota }}</span>
        </button>
      </li>
    </ul>

    <div class="mt-4 flex flex-col gap-2">
      <button type="button" class="btn-secondary" @click="restablecer">Restablecer datos de prueba</button>
      <button type="button" class="btn-secondary" @click="desdeCero">Empezar desde cero</button>
      <button type="button" class="btn-secondary" @click="limpio">Modo captura limpio</button>
    </div>

    <div class="mt-4">
      <p class="text-sm font-bold text-ink">Silueta de moto</p>
      <div class="mt-1.5 grid grid-cols-2 gap-1.5">
        <button
          v-for="s in siluetas"
          :key="s.id"
          type="button"
          class="chip justify-center px-3 text-sm"
          :aria-pressed="app.vehiculo?.tipo === s.id"
          :disabled="!app.vehiculo"
          @click="elegirSilueta(s.id)"
        >
          {{ s.label }}
        </button>
      </div>
    </div>

    <div class="mt-3 flex flex-col divide-y divide-line/60">
      <label class="flex min-h-12 cursor-pointer items-center justify-between gap-3">
        <span class="text-base font-medium">Transmisión: {{ esCVT ? 'Banda CVT' : 'Cadena' }}</span>
        <SwitchRoot v-model="esCVT" class="switch-root" :disabled="!app.vehiculo" aria-label="Usar banda CVT">
          <SwitchThumb class="switch-thumb" />
        </SwitchRoot>
      </label>

      <label class="flex min-h-12 cursor-pointer items-center justify-between gap-3">
        <span class="text-base font-medium">Tema: {{ esOscuro ? 'Oscuro' : 'Claro' }}</span>
        <SwitchRoot v-model="esOscuro" class="switch-root" aria-label="Activar modo oscuro">
          <SwitchThumb class="switch-thumb" />
        </SwitchRoot>
      </label>
    </div>
  </aside>
</template>
