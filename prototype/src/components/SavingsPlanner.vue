<script setup lang="ts">
import { computed } from 'vue'
import { itemDeTarea } from '../domain/catalogo'
import type { ItemId, Registro, Transmision } from '../domain/types'
import type { EvalItem } from '../domain/vehiculo'
import Icon from './Icon.vue'

const props = defineProps<{
  items: readonly EvalItem[]
  registros: readonly Registro[]
  transmision: Transmision
}>()

const COSTO_BASE = computed<Record<ItemId, number>>(() => ({
  aceite: 320,
  transmision: props.transmision === 'cadena' ? 120 : 450,
  frenos: 280,
  bujia: 95,
  llantas: 950,
}))

function costoReferencia(id: ItemId): number {
  const ultimo = [...props.registros]
    .filter((r) => r.costo != null && r.costo > 0 && r.tareas.some((t) => itemDeTarea(t) === id))
    .sort((a, b) => b.fecha.localeCompare(a.fecha))[0]
  return ultimo?.costo ?? COSTO_BASE.value[id]
}

const pendientes = computed(() => props.items.filter((i) => i.estado !== 'ok'))

const resumen = computed(() => {
  if (!pendientes.value.length) return { monto: 0, cantidad: 0 }
  const total = pendientes.value.reduce((acc, it) => acc + costoReferencia(it.id), 0)
  const maxDias = Math.max(...pendientes.value.map((it) => Math.max(0, it.principal.dias)))
  const quincenas = Math.max(1, Math.ceil(maxDias / 15))
  const porQuincena = Math.max(50, Math.ceil(total / quincenas / 10) * 10)
  return { monto: porQuincena, cantidad: pendientes.value.length }
})
</script>

<template>
  <section
    class="flex items-center justify-between gap-2.5"
    aria-label="Planeador de ahorro"
    data-savings
  >
    <div class="flex min-w-0 items-center gap-2.5">
      <span class="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-elevated text-ink">
        <Icon name="wallet" :size="16" />
      </span>
      <p v-if="resumen.cantidad" class="min-w-0 text-sm text-ink-muted">
        Aparta <span class="font-tech font-bold text-ink">~${{ resumen.monto }}</span>/quincena
      </p>
      <p v-else class="min-w-0 text-sm font-medium text-ink-muted">Sin gastos próximos</p>
    </div>

    <RouterLink
      to="/settings/pro"
      class="focus-ring -my-1.5 inline-flex min-h-11 shrink-0 items-center rounded-full"
      aria-label="Ver detalles de Itinera Pro"
    >
      <span class="inline-flex h-8 items-center gap-1 rounded-full bg-elevated px-3 text-xs font-bold text-ink shadow-[0_1px_2px_rgba(17,18,21,0.06)] transition-colors hover:bg-surface-alt">
        <Icon name="spark" :size="13" />
        Pro
      </span>
    </RouterLink>
  </section>
</template>
