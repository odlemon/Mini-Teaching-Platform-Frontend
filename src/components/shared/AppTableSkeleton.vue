<template>
  <div class="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-blue-100 text-sm">
        <thead v-if="showHeader" class="bg-blue-50/70">
          <tr>
            <th v-for="col in columnCount" :key="`h-${col}`" class="px-4 py-3 text-left">
              <div class="h-4 w-20 max-w-full animate-pulse rounded-md bg-slate-200" />
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-blue-100">
          <tr v-for="row in rows" :key="`r-${row}`">
            <td v-for="col in columnCount" :key="`${row}-${col}`" class="px-4 py-3">
              <div
                class="h-4 max-w-full animate-pulse rounded-md bg-slate-100"
                :style="{ width: widths[(row + col) % widths.length] }"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  columns: { type: Number, default: 5 },
  rows: { type: Number, default: 6 },
  showHeader: { type: Boolean, default: true }
})

const columnCount = computed(() => Math.max(1, props.columns))
const widths = ['72%', '88%', '64%', '56%', '92%']
</script>
