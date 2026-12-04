<script setup lang="ts">
import { computed } from 'vue'
import { estado as estadoDe } from '../domain/reglas'
import type { Estado } from '../domain/types'

const props = withDefaults(
  defineProps<{
    fraccion: number | null
    segments?: number
    estado?: Estado
    size?: 'sm' | 'md'
    tone?: 'auto' | 'brand'
    ariaLabel?: string
  }>(),
  {
    segments: 8,
    size: 'sm',
    tone: 'auto',
  },
)

const llenos = computed(() => {
  if (props.fraccion == null || props.fraccion <= 0) return 0
  const clamped = Math.min(1, props.fraccion)
  return Math.min(props.segments, Math.max(clamped > 0.04 ? 1 : 0, Math.round(clamped * props.segments)))
})

const fillClass = computed(() => {
  if (props.tone === 'brand') return 'bg-brand'
  const e: Estado = props.estado ?? (props.fraccion == null ? 'ok' : estadoDe(props.fraccion))
  if (e === 'crit') return 'bg-crit-solid'
  if (e === 'warn') return 'bg-warn-solid'
  return 'bg-ok-solid'
})

const altoClass = computed(() => (props.size === 'md' ? 'h-8 rounded-[10px]' : 'h-[20px] rounded-[7px]'))
</script>

<template>
  <div
    class="flex w-full items-center gap-1.5"
    role="img"
    :aria-label="ariaLabel ?? (fraccion == null ? 'Sin límite' : `${Math.round(fraccion * 100)}% usado`)"
    data-wear-segments
  >
    <span
      v-for="n in segments"
      :key="n"
      class="flex-1 transition-colors"
      :class="[
        altoClass,
        n <= llenos ? fillClass : 'border border-dashed border-ink/20 bg-elevated/45',
      ]"
    />
  </div>
</template>
