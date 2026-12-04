<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SimToolbar from './components/SimToolbar.vue'
import ToastHost from './components/ToastHost.vue'
import { fijarLimpio, ui } from './store'

const route = useRoute()
const router = useRouter()

const mq = window.matchMedia('(max-width: 479px)')
const angosto = ref(mq.matches)
const actualizar = () => {
  angosto.value = mq.matches
}
onMounted(() => {
  actualizar()
  mq.addEventListener('change', actualizar)
})
onBeforeUnmount(() => mq.removeEventListener('change', actualizar))

function mostrarSimulador() {
  fijarLimpio(false)
  if ('clean' in route.query) {
    const { clean: _omit, ...rest } = route.query
    router.replace({ path: route.path, query: rest })
  }
}
</script>

<template>
  <div
    v-if="!angosto"
    class="min-h-dvh flex flex-wrap items-center justify-center gap-10 px-6 py-8 bg-stage"
  >
    <SimToolbar v-if="!ui.limpio" />
    <button
      v-else
      type="button"
      class="focus-ring fixed top-4 right-4 z-50 rounded-full border border-line bg-canvas/95 px-3.5 py-2 text-sm font-medium text-ink shadow-sm backdrop-blur hover:bg-surface"
      @click="mostrarSimulador"
    >
      Mostrar simulador
    </button>
    <div
      id="phone-frame"
      data-phone-frame
      class="relative overflow-hidden [transform:translateZ(0)] w-[390px] h-[844px] shrink-0 rounded-[32px] bg-canvas ring-[6px] ring-ink/90 shadow-[0_24px_60px_-24px_rgba(17,18,21,0.32)]"
    >
      <RouterView />
      <ToastHost />
      <div id="sheet-root" />
    </div>
  </div>
  <div
    v-else
    id="phone-frame"
    data-phone-frame
    class="relative overflow-hidden [transform:translateZ(0)] w-full h-dvh bg-canvas"
  >
    <RouterView />
    <ToastHost />
    <div id="sheet-root" />
  </div>
</template>
