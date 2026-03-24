<template>
  <AppHeader>
    <template #badge>
      <slot name="badge" />
    </template>
  </AppHeader>
  <AppSidebar />
  <main class="ml-64 pt-16 h-screen flex flex-col overflow-y-auto no-scrollbar bg-surface">
    <div class="p-6 space-y-6 flex-1">
      <slot />
    </div>
    <AppFooter />
  </main>
</template>

<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
import AppFooter from './AppFooter.vue'
</script>
