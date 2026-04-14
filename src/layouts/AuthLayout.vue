<template>
  <div class="mx-auto flex min-h-screen w-full max-w-xl items-center px-4 py-10">
    <section class="w-full rounded-3xl border border-blue-100 bg-white p-7 shadow-sm">
      <RouterView />
    </section>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
</script>
