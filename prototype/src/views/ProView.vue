<script setup lang="ts">
import { ToggleGroupItem, ToggleGroupRoot } from 'reka-ui'
import { ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import BrandMark from '../components/BrandMark.vue'
import Icon from '../components/Icon.vue'
import { avisar } from '../store'

const ciclo = ref<'mensual' | 'anual'>('mensual')

function cambiarCiclo(v: unknown) {
  if (v === 'mensual' || v === 'anual') ciclo.value = v
}

function probarPro() {
  avisar(
    ciclo.value === 'mensual'
      ? 'Simulación: suscripción mensual de $49 MXN/mes activada'
      : 'Simulación: suscripción anual de $449 MXN/año activada',
  )
}
</script>

<template>
  <AppScreen title="Itinera Pro" back="/settings">
    <div class="flex flex-col gap-3 px-4 pb-4 pt-2">
      <!-- Encabezado Pro sin borde -->
      <section class="rounded-[24px] bg-surface px-4 py-3.5" data-pro-hero>
        <div class="flex items-center gap-3">
          <BrandMark :size="36" />
          <div>
            <h2 class="text-lg font-bold leading-tight text-ink">Itinera Pro</h2>
            <p class="text-sm text-ink-muted">Para quienes tienen 2 o más motos o buscan respaldo en nube.</p>
          </div>
        </div>

        <!-- Selector Mensual / Anual -->
        <ToggleGroupRoot
          :model-value="ciclo"
          type="single"
          class="mt-3 flex gap-1 rounded-full bg-elevated p-1"
          aria-label="Frecuencia de cobro"
          @update:model-value="cambiarCiclo"
        >
          <ToggleGroupItem value="mensual" class="tab-item">
            Mensual · $49
          </ToggleGroupItem>
          <ToggleGroupItem value="anual" class="tab-item">
            Anual · $449
          </ToggleGroupItem>
        </ToggleGroupRoot>

        <div class="mt-3 flex items-baseline justify-between gap-2" data-pro-precio>
          <p v-if="ciclo === 'mensual'" class="font-tech text-2xl font-bold text-ink">
            $49 <span class="font-sans text-sm font-medium text-ink-muted">MXN / mes</span>
          </p>
          <p v-else class="font-tech text-2xl font-bold text-ink">
            $449 <span class="font-sans text-sm font-medium text-ink-muted">MXN / año</span>
          </p>
          <span class="rounded-full bg-brand px-3 py-0.5 text-xs font-bold text-brand-ink">
            {{ ciclo === 'anual' ? 'Ahorras ~2.5 meses' : 'O $449 MXN al año' }}
          </span>
        </div>
      </section>

      <!-- Beneficios Pro -->
      <section class="rounded-[22px] bg-surface px-4 py-3.5" aria-labelledby="pro-incluye" data-pro-beneficios>
        <h3 id="pro-incluye" class="text-base font-bold text-ink">Qué incluye Itinera Pro</h3>
        <ul class="mt-2.5 flex flex-col gap-2.5 text-sm text-ink">
          <li class="flex items-start gap-2.5">
            <Icon name="check" :size="18" class="mt-0.5 text-ink" />
            <span><strong>Multimoto:</strong> lleva 2 o más motos personales o familiares en la misma app.</span>
          </li>
          <li class="flex items-start gap-2.5">
            <Icon name="cloud" :size="18" class="mt-0.5 text-ink" />
            <span><strong>Respaldo en la nube con fotos:</strong> recupera tus servicios y tickets si cambias de celular.</span>
          </li>
          <li class="flex items-start gap-2.5">
            <Icon name="gauge" :size="18" class="mt-0.5 text-ink" />
            <span><strong>Silueta 2D interactiva:</strong> ubica cada pieza en tu moto con su semáforo real.</span>
          </li>
          <li class="flex items-start gap-2.5">
            <Icon name="wallet" :size="18" class="mt-0.5 text-ink" />
            <span><strong>Planeador de ahorro:</strong> calcula cuánto apartar por quincena para el siguiente servicio.</span>
          </li>
        </ul>
      </section>

      <!-- Comparativa con versión gratuita -->
      <section class="rounded-[22px] bg-ok-surface px-4 py-3" aria-labelledby="pro-gratis" data-pro-gratis>
        <div class="flex items-center justify-between gap-2">
          <h3 id="pro-gratis" class="text-base font-bold text-ink">Versión gratuita</h3>
          <span class="font-tech text-sm font-bold text-ok-text">$0 siempre</span>
        </div>
        <p class="mt-1 text-sm text-ink-muted">
          1 moto guardada en tu teléfono, semáforo de las 5 piezas, resumen exportable gratis y cero anuncios invasivos.
        </p>
      </section>

      <!-- Transparencia y privacidad -->
      <section class="rounded-[22px] bg-surface px-4 py-3" aria-label="Cancelación y privacidad">
        <div class="flex items-start gap-2.5">
          <Icon name="shield" :size="18" class="mt-0.5 text-ink-muted" />
          <p class="text-xs text-ink-muted">
            Cobro vía Google Play o App Store. Cancela cuando quieras sin penalizaciones. Puedes borrar tu cuenta y datos en nube en cualquier momento.
          </p>
        </div>
      </section>
    </div>

    <template #footer>
      <button type="button" class="btn-primary w-full" @click="probarPro">
        <Icon name="spark" :size="20" />
        {{ ciclo === 'mensual' ? 'Probar Pro ($49 MXN/mes)' : 'Probar Pro ($449 MXN/año)' }}
      </button>
    </template>
  </AppScreen>
</template>
