<template>
  <div class="min-h-screen bg-slate-100 text-slate-900">
    <RouterView />
    <AppToast />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import AppToast from '@/components/shared/AppToast.vue'
</script>
