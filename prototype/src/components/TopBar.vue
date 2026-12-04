<script setup lang="ts">
import { useRouter } from 'vue-router'
import Icon from './Icon.vue'

const props = withDefaults(defineProps<{ title: string; fallback?: string; showBack?: boolean; bordered?: boolean }>(), {
  bordered: false,
  fallback: '/home',
  showBack: true,
})
const router = useRouter()

function volver() {
  const st = window.history.state as { back?: string | null } | null
  if (st?.back) router.back()
  else router.replace(props.fallback)
}
</script>

<template>
  <header
    class="shrink-0 flex items-center gap-2 min-h-14 px-3 bg-canvas"
    :class="bordered ? 'border-b border-line/60' : ''"
  >
    <button
      v-if="showBack"
      type="button"
      class="focus-ring inline-flex items-center justify-center size-11 rounded-full bg-surface text-ink hover:bg-surface-alt cursor-pointer transition-colors"
      aria-label="Regresar"
      @click="volver"
    >
      <Icon name="back" :size="22" />
    </button>
    <span v-else class="w-1" />
    <h1 class="flex-1 min-w-0 truncate text-lg font-bold tracking-[-0.015em] text-ink">{{ title }}</h1>
    <slot name="right" />
  </header>
</template>
