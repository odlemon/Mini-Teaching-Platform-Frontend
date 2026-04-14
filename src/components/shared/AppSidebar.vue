<template>
  <aside class="hidden w-64 shrink-0 border-r border-blue-100 bg-white md:flex md:flex-col">
    <div class="border-b border-blue-100 px-5 py-5">
      <p class="text-xs font-semibold uppercase tracking-wide text-blue-700">EduPlatform</p>
      <h1 class="mt-1 text-lg font-bold text-slate-900">{{ title }}</h1>
    </div>
    <nav class="flex-1 space-y-1 p-3">
      <RouterLink
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        class="block rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
        active-class="bg-blue-100 text-blue-800"
      >
        {{ item.label }}
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  title: { type: String, default: '' },
  items: { type: Array, default: () => [] }
})
</script>
