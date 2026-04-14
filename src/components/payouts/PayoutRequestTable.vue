<template>
  <AppTable>
    <thead class="bg-blue-50/70 text-slate-600">
      <tr>
        <th class="px-4 py-3 text-left font-semibold">Amount</th>
        <th class="px-4 py-3 text-left font-semibold">Status</th>
        <th class="px-4 py-3 text-left font-semibold">Requested</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="request in requests" :key="request.id" class="border-t border-blue-100 hover:bg-blue-50/30">
        <td class="px-4 py-3">{{ formatMoney(request.amount) }}</td>
        <td class="px-4 py-3">
          <AppBadge :tone="request.status === 'approved' ? 'success' : request.status === 'rejected' ? 'danger' : 'warning'">
            {{ request.status }}
          </AppBadge>
        </td>
        <td class="px-4 py-3">{{ formatDateTime(request.requestedAt) }}</td>
      </tr>
    </tbody>
  </AppTable>
</template>

<script setup>
import AppTable from '@/components/shared/AppTable.vue'
import AppBadge from '@/components/shared/AppBadge.vue'
import { formatDateTime, formatMoney } from '@/utils/formatters'

defineProps({
  requests: { type: Array, default: () => [] }
})
</script>
