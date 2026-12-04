<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 36 })
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    class="shrink-0"
  >
    <circle cx="32" cy="32" r="32" class="fill-brand" />
    <path
      d="M17 40.5A17 17 0 1 1 47 40.5"
      class="stroke-brand-ink"
      stroke-width="4"
      stroke-linecap="round"
      stroke-opacity="0.24"
    />
    <path
      d="M17 40.5A17 17 0 0 1 43.8 22.2"
      class="stroke-brand-ink"
      stroke-width="4"
      stroke-linecap="round"
    />
    <path
      d="M32 37L42 24.5"
      class="stroke-brand-ink"
      stroke-width="3.8"
      stroke-linecap="round"
    />
    <circle cx="32" cy="37" r="4" class="fill-brand-ink" />
    <circle cx="44.5" cy="21.5" r="3.2" class="fill-ok-solid" />
  </svg>
</template>
