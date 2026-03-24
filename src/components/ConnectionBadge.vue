<template>
  <div class="flex items-center gap-2 bg-surface-container px-3 py-1 rounded-full">
    <!-- LIVE -->
    <template v-if="store.connectionStatus === 'live'">
      <span class="relative flex h-2 w-2">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
        <span class="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
      </span>
      <span class="text-[10px] font-bold tracking-widest uppercase text-secondary">LIVE</span>
    </template>
    <!-- RECONNECTING -->
    <template v-else-if="store.connectionStatus === 'reconnecting'">
      <span class="material-symbols-outlined text-[14px] text-tertiary animate-spin">refresh</span>
      <span class="text-[10px] font-bold tracking-widest uppercase text-tertiary">RECONNECTING</span>
    </template>
    <!-- CONNECTING -->
    <template v-else-if="store.connectionStatus === 'connecting'">
      <span class="material-symbols-outlined text-[14px] text-primary animate-spin">refresh</span>
      <span class="text-[10px] font-bold tracking-widest uppercase text-primary">CONNECTING</span>
    </template>
    <!-- OFFLINE -->
    <template v-else>
      <span class="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
      <span class="text-[10px] font-bold tracking-widest uppercase text-tertiary">OFFLINE</span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useMarketStore } from '@/stores/market.store'
const store = useMarketStore()
</script>
