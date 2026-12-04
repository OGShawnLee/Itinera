<script setup lang="ts">
import Icon, { type IconName } from './Icon.vue'

const tabs: { to: string; label: string; icon: IconName }[] = [
  { to: '/home', label: 'Inicio', icon: 'home' },
  { to: '/history', label: 'Bitácora', icon: 'list' },
  { to: '/settings', label: 'Ajustes', icon: 'settings' },
]
</script>

<template>
  <nav class="shrink-0 grid grid-cols-3 bg-canvas border-t border-line/60 px-2 pb-1 pt-0.5" aria-label="Secciones">
    <RouterLink
      v-for="t in tabs"
      :key="t.to"
      :to="t.to"
      class="focus-ring relative flex flex-col items-center justify-center gap-0.5 min-h-14 rounded-[16px] text-sm font-medium text-ink-muted transition-colors"
      active-class="text-ink! font-bold!"
    >
      <Icon :name="t.icon" :size="21" />
      {{ t.label }}
    </RouterLink>
  </nav>
</template>
