<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-white md:flex">
    <AppSidebar :title="sidebarTitle" :items="navItems" />
    <div class="min-w-0 flex-1">
      <AppTopbar
        :title="topbarTitle"
        :subtitle="topbarSubtitle"
        :profile="profile"
        :profile-route="profileRoute"
        @logout="$emit('logout')"
      />
      <main class="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import AppSidebar from './AppSidebar.vue'
import AppTopbar from './AppTopbar.vue'

defineProps({
  sidebarTitle: { type: String, default: '' },
  topbarTitle: { type: String, default: '' },
  topbarSubtitle: { type: String, default: '' },
  navItems: { type: Array, default: () => [] },
  profile: { type: Object, default: null },
  profileRoute: { type: String, default: '/' }
})

defineEmits(['logout'])
</script>
