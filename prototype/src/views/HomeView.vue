<script setup lang="ts">
import { computed } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import BrandMark from '../components/BrandMark.vue'
import Icon from '../components/Icon.vue'
import MotorcycleSilhouette2D from '../components/MotorcycleSilhouette2D.vue'
import SavingsPlanner from '../components/SavingsPlanner.vue'
import StatusShape from '../components/StatusShape.vue'
import TopBar from '../components/TopBar.vue'
import WearSegments from '../components/WearSegments.vue'
import { NOMBRE_TRANSMISION, plantillaTitulo, rutinaEnPalabras } from '../domain/catalogo'
import { ETIQUETA_ESTADO } from '../domain/reglas'
import { bannerPrioridad, margenTexto } from '../domain/textos'
import { app, evaluacion } from '../store'

/** `bajoHoja`: se dibuja debajo de la hoja de /calibrate (sin barra inferior). */
const props = defineProps<{ bajoHoja?: boolean }>()

const v = computed(() => app.vehiculo!)
const banner = computed(() => bannerPrioridad(evaluacion.value, v.value.transmision))

const apodoPartes = computed(() => {
  const txt = v.value.apodo.trim()
  const idx = txt.indexOf(' ')
  if (idx > 0) return { prefijo: txt.slice(0, idx), resto: txt.slice(idx + 1) }
  return { prefijo: '', resto: txt }
})

const pendientes = computed(() => evaluacion.value.filter((i) => i.estado !== 'ok'))
const alDia = computed(() => evaluacion.value.filter((i) => i.estado === 'ok'))

const CARD_ALERTA = {
  ok: 'bg-ok-surface',
  warn: 'bg-warn-surface',
  crit: 'bg-crit-surface',
} as const
const TEXTO = { ok: 'text-ok-text', warn: 'text-warn-text', crit: 'text-crit-text' } as const
</script>

<template>
  <AppScreen :tabs="!props.bajoHoja">
    <template #header>
      <TopBar v-if="props.bajoHoja" title="Mi moto" fallback="/home" />
    </template>

    <!-- Cabecera abierta minimalista sobre canvas -->
    <header class="px-5 pt-2 pb-0.5" aria-labelledby="moto-apodo">
      <div class="flex items-center justify-between gap-3">
        <BrandMark :size="32" />
        <RouterLink
          to="/calibrate"
          class="btn-secondary px-3.5 text-sm font-medium"
        >
          <Icon name="gauge" :size="16" />
          Ajustar uso
        </RouterLink>
      </div>

      <div class="mt-1 flex items-baseline justify-between gap-2">
        <h1 id="moto-apodo" class="min-w-0 truncate text-2xl leading-tight tracking-[-0.02em] text-ink">
          <span v-if="apodoPartes.prefijo" class="font-normal">{{ apodoPartes.prefijo }}</span>{{ apodoPartes.prefijo ? ' ' : '' }}<span class="font-bold">{{ apodoPartes.resto }}</span>
        </h1>
        <div class="flex shrink-0 items-center gap-1.5">
          <span class="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-muted">
            {{ plantillaTitulo(v.plantilla) }}
          </span>
          <span
            class="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-muted"
            data-transmision
          >
            {{ NOMBRE_TRANSMISION[v.transmision] }}
          </span>
        </div>
      </div>
      <p class="text-xs text-ink-muted">{{ rutinaEnPalabras(v.rutina, v.dias) }}</p>
    </header>

    <!-- 4 bloques tranquilos sin bordes -->
    <div class="flex flex-col gap-2.5 px-4 pb-1 pt-1.5">
      <!-- Bloque 1: Hero unificado (Silueta 2D + Estado prioritario + Ahorro) -->
      <section class="rounded-[24px] bg-surface px-4 py-2.5">
        <MotorcycleSilhouette2D
          :tipo="v.tipo"
          :transmision="v.transmision"
          :items="evaluacion"
        />

        <div
          class="mt-1.5 flex items-start gap-2 border-t border-line/60 pt-2"
          aria-live="polite"
          data-banner
        >
          <StatusShape :estado="banner.tono" :size="16" class="mt-0.5" />
          <div class="min-w-0 flex-1">
            <h2 class="text-sm font-bold leading-tight" :class="TEXTO[banner.tono]">{{ banner.titulo }}</h2>
            <p class="text-xs leading-snug text-ink-muted">{{ banner.cuerpo }}</p>
          </div>
        </div>

        <div class="mt-2 border-t border-line/60 pt-2">
          <SavingsPlanner
            :items="evaluacion"
            :registros="app.registros"
            :transmision="v.transmision"
          />
        </div>
      </section>

      <h2 class="sr-only">Tus 5 piezas</h2>

      <!-- Bloques 2 y 3: Piezas que requieren atención (warn / crit) -->
      <ul v-if="pendientes.length" class="flex flex-col gap-2.5">
        <li
          v-for="i in pendientes"
          :key="i.id"
          class="relative rounded-[22px] px-4 py-2.5"
          :class="CARD_ALERTA[i.estado]"
          :data-item="i.id"
        >
          <RouterLink
            :to="`/consumable/${i.id}`"
            class="focus-ring absolute inset-0 rounded-[22px]"
            :aria-label="`Ver ${i.nombre}`"
          />
          <div class="flex items-center justify-between gap-2.5">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                <span class="text-base font-bold leading-5 text-ink">{{ i.nombre }}</span>
                <span class="inline-flex items-center gap-1 text-xs font-bold leading-4" :class="TEXTO[i.estado]">
                  <StatusShape :estado="i.estado" :size="13" />
                  {{ ETIQUETA_ESTADO[i.estado] }}
                </span>
              </div>
              <p class="mt-0.5 text-xs leading-snug text-ink-muted" data-margen>{{ margenTexto(i) }}</p>
            </div>
            <RouterLink
              :to="{ path: '/log-service', query: { consumableId: i.id } }"
              class="focus-ring relative z-1 -my-1 inline-flex min-h-11 shrink-0 items-center rounded-full"
            >
              <span class="inline-flex h-8 items-center rounded-full bg-elevated px-3 text-xs font-bold text-ink shadow-[0_1px_2px_rgba(17,18,21,0.06)] transition-colors hover:bg-surface-alt">
                Registrar
              </span>
            </RouterLink>
          </div>
          <WearSegments
            class="mt-2"
            :fraccion="i.principal.p"
            :estado="i.estado"
            :aria-label="`Desgaste de ${i.nombre}: ${Math.round(i.principal.p * 100)}%`"
          />
        </li>
      </ul>

      <!-- Bloque 4: Piezas en estado Bien agrupadas en un solo contenedor suave -->
      <section v-if="alDia.length" class="rounded-[22px] bg-surface px-4 py-1" aria-label="Piezas al día">
        <ul class="divide-y divide-line/60">
          <li
            v-for="i in alDia"
            :key="i.id"
            :data-item="i.id"
          >
            <RouterLink
              :to="`/consumable/${i.id}`"
              class="focus-ring flex min-h-11 items-center justify-between gap-2"
              :aria-label="`Ver ${i.nombre}`"
            >
              <span class="flex min-w-0 items-center gap-2">
                <StatusShape :estado="i.estado" :size="15" />
                <span class="truncate text-base font-bold text-ink">{{ i.nombre }}</span>
              </span>
              <span class="flex shrink-0 items-center gap-1.5 text-sm text-ink-muted" data-margen>
                <span class="font-bold text-ok-text">{{ ETIQUETA_ESTADO[i.estado] }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ margenTexto(i) }}</span>
              </span>
            </RouterLink>
          </li>
        </ul>
      </section>
    </div>

    <template #footer>
      <RouterLink to="/log-service" class="btn-primary w-full">
        <Icon name="plus" :size="20" />
        Registrar servicio
      </RouterLink>
    </template>
  </AppScreen>
</template>
