<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import BrandMark from '../components/BrandMark.vue'
import { diaSemanaYFecha } from '../domain/fechas'
import { etiquetaTiempo, FACTOR } from '../domain/reglas'
import { aplicarCheckin } from '../domain/servicio'
import { app, avisar, hoy, itemEval } from '../store'

const router = useRouter()
const respondido = ref(false)

const textoAceite = computed(() => {
  const a = itemEval('aceite')
  if (!a) return ''
  if (a.estado === 'crit') return 'Tu aceite: ya toca el cambio. Atiéndelo pronto.'
  return `Tu aceite: te toca cambio ${etiquetaTiempo(a.principal.dias)}. Ve juntando para el servicio.`
})

function responder(factor: number) {
  if (app.vehiculo) app.vehiculo = aplicarCheckin(app.vehiculo, factor, hoy)
  respondido.value = true
  avisar('Listo, lo tomamos en cuenta')
}

const opciones = [
  { label: 'Sí', factor: FACTOR.si },
  { label: 'Menos', factor: FACTOR.menos },
  { label: 'Más', factor: FACTOR.mas },
]
</script>

<template>
  <div class="relative flex h-full flex-col overflow-hidden bg-lock text-lock-ink">
    <!-- Brillo ambiental sutil monocromático -->
    <div
      class="pointer-events-none absolute inset-0"
      aria-hidden="true"
      style="background: radial-gradient(circle at 50% 16%, rgba(255, 255, 255, 0.08), transparent 52%), radial-gradient(circle at 80% 85%, rgba(230, 235, 232, 0.06), transparent 45%);"
    />

    <div class="relative px-5 pt-14 text-center">
      <p class="font-tech text-3xl font-bold tracking-[-0.03em]">19:00</p>
      <p class="mt-1 text-lg font-medium text-lock-muted first-letter:uppercase">{{ diaSemanaYFecha(hoy) }}</p>
    </div>

    <div class="relative mt-8 flex flex-col gap-3 px-4">
      <article
        v-if="!respondido"
        class="rounded-[24px] bg-lock-glass/95 px-4 pb-3.5 pt-3.5 text-ink shadow-[0_14px_32px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md"
        aria-label="Notificación de Itinera"
        data-notif="checkin"
      >
        <header class="flex items-center gap-2 text-sm text-ink-muted">
          <BrandMark :size="20" />
          <span class="font-bold text-ink">Itinera</span>
          <span>ahora</span>
        </header>
        <p class="mt-2 text-base font-bold leading-snug text-ink">¿Usaste tu moto como siempre esta semana?</p>
        <div class="mt-3 grid grid-cols-3 gap-2">
          <button
            v-for="o in opciones"
            :key="o.label"
            type="button"
            class="focus-ring min-h-11 rounded-full bg-surface text-base font-bold text-ink cursor-pointer hover:bg-surface-alt active:bg-brand active:text-brand-ink transition-colors"
            @click="responder(o.factor)"
          >
            {{ o.label }}
          </button>
        </div>
      </article>

      <button
        v-if="textoAceite"
        type="button"
        class="focus-ring rounded-[24px] bg-lock-glass/95 px-4 py-3.5 text-left text-ink shadow-[0_14px_32px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md cursor-pointer"
        data-notif="aceite"
        @click="router.push('/consumable/aceite')"
      >
        <span class="flex items-center gap-2 text-sm text-ink-muted">
          <BrandMark :size="20" />
          <span class="font-bold text-ink">Itinera</span>
          <span>hace 2 h</span>
        </span>
        <span class="mt-1.5 block text-base leading-snug text-ink">{{ textoAceite }}</span>
      </button>
    </div>

    <div class="relative mt-auto flex justify-center pb-6">
      <RouterLink to="/home" class="focus-ring inline-flex min-h-11 items-center rounded-full bg-white/12 px-5 text-base font-medium text-lock-ink hover:bg-white/18 transition-colors">
        Abrir Itinera
      </RouterLink>
    </div>
  </div>
</template>
