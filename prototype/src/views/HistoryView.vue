<script setup lang="ts">
import { ToggleGroupItem, ToggleGroupRoot } from 'reka-ui'
import { computed, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { ITEMS, itemDeTarea, nombreCortoItem, nombreServicio } from '../domain/catalogo'
import { fechaCorta } from '../domain/fechas'
import { app } from '../store'

const v = computed(() => app.vehiculo!)
const filtroModalidad = ref<'todos' | 'yo' | 'taller'>('todos')
const filtroPieza = ref<string>('todas')

const lista = computed(() =>
  [...app.registros]
    .filter((r) => {
      if (filtroModalidad.value !== 'todos' && r.modalidad !== filtroModalidad.value) return false
      if (filtroPieza.value !== 'todas' && !r.tareas.some((t) => itemDeTarea(t) === filtroPieza.value)) return false
      return true
    })
    .sort((a, b) => b.fecha.localeCompare(a.fecha)),
)

const total = computed(() => app.registros.reduce((s, r) => s + (r.costo ?? 0), 0))
const hayFiltroActivo = computed(() => filtroModalidad.value !== 'todos' || filtroPieza.value !== 'todas')

const modalidades: { id: 'todos' | 'yo' | 'taller'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'yo', label: 'Hecho por mí' },
  { id: 'taller', label: 'Taller' },
]

const piezas = computed(() => [
  { id: 'todas', label: 'Todas' },
  ...ITEMS.map((i) => ({ id: i, label: nombreCortoItem(i, v.value.transmision) })),
])

function cambiarModalidad(x: unknown) {
  if (x === 'todos' || x === 'yo' || x === 'taller') filtroModalidad.value = x
}

function cambiarPieza(x: unknown) {
  filtroPieza.value = typeof x === 'string' && x ? x : 'todas'
}

function limpiarFiltros() {
  filtroModalidad.value = 'todos'
  filtroPieza.value = 'todas'
}
</script>

<template>
  <AppScreen tabs>
    <template #header>
      <header class="shrink-0 px-4 pb-2 pt-4">
        <h1 class="screen-title">Bitácora</h1>
      </header>
    </template>

    <div class="flex flex-col gap-3 px-4 pb-5">
      <section class="card px-4 py-3" aria-label="Resumen">
        <div>
          <p class="text-lg font-bold text-ink">{{ app.registros.length }} {{ app.registros.length === 1 ? 'servicio' : 'servicios' }}</p>
          <p class="font-tech text-sm text-ink-muted">Total gastado: ${{ total.toLocaleString('es-MX') }} MXN</p>
        </div>
        <RouterLink to="/export" class="btn-elevated mt-2.5 w-full text-base">
          <Icon name="share" :size="20" />
          Exportar resumen gratis
        </RouterLink>
      </section>

      <!-- Filtros en 2 niveles combinables -->
      <div class="flex flex-col gap-2">
        <!-- Nivel 1: Quién lo hizo -->
        <ToggleGroupRoot
          :model-value="filtroModalidad"
          type="single"
          class="flex gap-1 rounded-full bg-surface p-1"
          aria-label="Filtrar por quién lo hizo"
          @update:model-value="cambiarModalidad"
        >
          <ToggleGroupItem v-for="m in modalidades" :key="m.id" :value="m.id" class="tab-item">
            {{ m.label }}
          </ToggleGroupItem>
        </ToggleGroupRoot>

        <!-- Nivel 2: Pieza (fila horizontal sin saltos) -->
        <ToggleGroupRoot
          :model-value="filtroPieza"
          type="single"
          class="flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Filtrar por pieza"
          @update:model-value="cambiarPieza"
        >
          <ToggleGroupItem
            v-for="p in piezas"
            :key="p.id"
            :value="p.id"
            class="chip shrink-0 whitespace-nowrap px-3.5 text-sm"
          >
            {{ p.label }}
          </ToggleGroupItem>
        </ToggleGroupRoot>
      </div>

      <div v-if="!app.registros.length" class="card flex flex-col items-start gap-3 px-4 py-5">
        <p class="text-base text-ink">Aquí queda cada servicio que hagas, en taller o por tu cuenta. Te sirve para recordar fechas, costos y para cotizar.</p>
        <RouterLink to="/log-service" class="btn-primary">Registrar mi primer servicio</RouterLink>
      </div>

      <ul v-else-if="lista.length" class="flex flex-col gap-2" aria-label="Servicios registrados">
        <li v-for="r in lista" :key="r.id">
          <RouterLink :to="`/history/${r.id}`" class="card row-tap justify-between px-4 py-3" data-registro>
            <span class="min-w-0 flex-1">
              <span class="block text-sm text-ink-muted">{{ fechaCorta(r.fecha) }}</span>
              <span class="block text-base font-bold text-ink">
                {{ [...r.tareas.map(nombreServicio), ...(r.otro ? ['Reparación general'] : [])].join(', ') }}
              </span>
              <span class="mt-1 flex flex-wrap items-center gap-1.5">
                <span class="badge-neutral">{{ r.tipo === 'preventivo' ? 'Preventivo' : 'Correctivo' }}</span>
                <span class="badge-neutral">{{ r.modalidad === 'yo' ? 'Hecho por mí' : r.taller || 'Taller' }}</span>
                <span v-if="r.foto" class="badge-neutral"><Icon name="photo" :size="16" />Con foto</span>
              </span>
            </span>
            <span class="font-tech flex shrink-0 items-center gap-1 text-base font-bold text-ink">
              {{ r.costo != null ? `$${r.costo}` : '' }}
              <Icon name="chevron" :size="20" class="text-ink-muted" />
            </span>
          </RouterLink>
        </li>
      </ul>

      <div v-else class="card flex flex-col items-start gap-2.5 px-4 py-4">
        <p class="text-base text-ink-muted">No hay servicios con esta combinación de filtros.</p>
        <button v-if="hayFiltroActivo" type="button" class="btn-elevated px-4" @click="limpiarFiltros">
          Limpiar filtros
        </button>
      </div>
    </div>
  </AppScreen>
</template>
