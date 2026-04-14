<template>
  <div class="pointer-events-none fixed right-4 top-4 z-50 flex w-80 flex-col gap-2">
    <div
      v-for="item in toast.state.items"
      :key="item.id"
      class="rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg"
      :class="item.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600'"
    >
      {{ item.message }}
    </div>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const toast = inject('toast')
</script>
