<script setup lang="ts">
import { computed, ref } from 'vue'
import BrandMark from '../components/BrandMark.vue'
import Icon from '../components/Icon.vue'
import QrDemo from '../components/QrDemo.vue'
import StatusShape from '../components/StatusShape.vue'
import WearSegments from '../components/WearSegments.vue'
import { CODIGO_DEMO, PRUEBA_CLIENTES_GRATIS } from '../data/seed'
import type { Estado } from '../domain/types'
import { app, avisar } from '../store'

/** Códigos de ejemplo que existen en la demostración. */
const VALIDOS = [CODIGO_DEMO, 'ITN-517', 'ITN-903']

const codigo = ref(CODIGO_DEMO)
// La vista abre mostrando la comprobación recién hecha del código de ejemplo.
const resultado = ref<'valido' | 'usado' | 'no-encontrado'>('valido')

function comprobar() {
  const c = codigo.value.trim().toUpperCase()
  if (!VALIDOS.includes(c)) {
    resultado.value = 'no-encontrado'
    return
  }
  const usados = app.comercio.usados
  if (c === CODIGO_DEMO || usados.includes(c)) {
    resultado.value = 'usado'
    return
  }
  app.comercio.usados = [...usados, c]
  app.comercio.comprobados = Math.min(PRUEBA_CLIENTES_GRATIS, app.comercio.comprobados + 1)
  resultado.value = 'valido'
}

const RES: Record<typeof resultado.value, { estado: Estado; titulo: string; texto: string; clase: string }> = {
  valido: {
    estado: 'ok',
    titulo: 'Código válido',
    texto: 'Aplica 10% en cambio de aceite. Ya quedó contado.',
    clase: 'bg-ok-surface text-ok-text',
  },
  usado: {
    estado: 'warn',
    titulo: 'Ya usado',
    texto: 'Este código ya se cobró antes. No apliques el descuento.',
    clase: 'bg-warn-surface text-warn-text',
  },
  'no-encontrado': {
    estado: 'crit',
    titulo: 'No encontrado',
    texto: 'Revisa que esté bien escrito, por ejemplo ITN-482.',
    clase: 'bg-crit-surface text-crit-text',
  },
}
const r = computed(() => RES[resultado.value])
</script>

<template>
  <div class="h-full overflow-y-auto bg-canvas">
    <div class="flex flex-col gap-3 px-4 pb-5 pt-4">
      <!-- Cabecera abierta limpia sobre el canvas -->
      <header class="px-1">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <BrandMark :size="32" />
            <span class="text-sm font-medium text-ink-muted">Itinera para negocios · Xalapa</span>
          </div>
        </div>
        <h1 class="mt-2 text-2xl leading-tight tracking-[-0.02em] text-ink">
          <span class="font-normal">Comprobar </span><span class="font-bold">clientes</span>
        </h1>
        <p class="text-sm text-ink-muted">Refaccionaria Ejemplo</p>
      </header>

      <section class="rounded-[24px] bg-surface px-4 py-3.5" aria-label="Comprobar un código">
        <label for="codigo" class="text-base font-medium text-ink">Escribe el código del cliente</label>
        <input
          id="codigo"
          v-model="codigo"
          class="field font-tech mt-1.5 bg-elevated! text-lg font-bold tracking-[0.08em] uppercase"
          autocomplete="off"
          @keydown.enter="comprobar"
        />
        <button type="button" class="btn-primary mt-2.5 w-full" @click="comprobar">Comprobar código</button>
        <div class="mt-3 flex items-start gap-3 rounded-[18px] px-3.5 py-2.5" :class="r.clase" role="status" data-resultado>
          <StatusShape :estado="r.estado" :size="24" class="mt-0.5" />
          <div>
            <p class="text-lg font-bold leading-tight">{{ r.titulo }}</p>
            <p class="text-sm text-ink">{{ r.texto }}</p>
          </div>
        </div>
      </section>

      <section class="rounded-[24px] bg-surface px-4 py-3.5" aria-label="Tu prueba y tu mes">
        <p class="text-base font-bold text-ink">
          Clientes comprobados gratis: <span class="font-tech">{{ app.comercio.comprobados }} de {{ PRUEBA_CLIENTES_GRATIS }}</span>
        </p>
        <WearSegments
          class="mt-2"
          :fraccion="app.comercio.comprobados / PRUEBA_CLIENTES_GRATIS"
          :segments="10"
          tone="brand"
          size="sm"
          :aria-label="`Clientes comprobados gratis: ${app.comercio.comprobados} de ${PRUEBA_CLIENTES_GRATIS}`"
        />
        <p class="mt-2.5 text-base text-ink">
          Este mes: {{ app.comercio.vieron }} personas vieron su promoción y {{ app.comercio.llegaron }} llegaron con código.
        </p>
        <p class="mt-1 text-sm text-ink-muted">Al terminar la prueba eliges: cuota fija al mes o pago por cada cliente comprobado.</p>
      </section>

      <section class="rounded-[24px] bg-surface flex items-center gap-3.5 px-4 py-3" aria-label="Cartel para tu mostrador">
        <QrDemo :size="84" />
        <div class="min-w-0">
          <p class="text-base font-bold text-ink">Código QR de ejemplo</p>
          <p class="text-sm text-ink-muted">Tu cartel de mostrador para que tus clientes descarguen la app.</p>
          <button type="button" class="btn-elevated mt-2 px-3.5" @click="avisar('En la app real aquí se abre el menú para imprimir')">
            <Icon name="share" :size="18" />
            Imprimir cartel
          </button>
        </div>
      </section>
    </div>
  </div>
</template>
