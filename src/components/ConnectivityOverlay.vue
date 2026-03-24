<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 z-[100] bg-surface/80 backdrop-blur-md flex items-center justify-center"
    >
      <div class="bg-surface-container p-8 rounded-2xl border border-outline-variant/20 text-center max-w-xs space-y-6 shadow-2xl">
        <div class="relative inline-block">
          <div class="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <span class="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary">cloud_off</span>
        </div>
        <div>
          <h3 class="text-xl font-headline font-black text-on-surface mb-2">
            {{ store.connectionStatus === 'offline' ? 'OFFLINE' : 'RECONNECTING' }}
          </h3>
          <p class="text-sm text-on-surface-variant">
            Attempting to re-establish secure WebSocket tunnel. Trades are paused.
          </p>
        </div>
        <button
          class="w-full py-3 bg-primary text-on-primary font-bold rounded-xl text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity"
          @click="reload"
        >
          Force Reload
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMarketStore } from '@/stores/market.store'

const store = useMarketStore()
const show = computed(() =>
  store.connectionStatus === 'reconnecting' || store.connectionStatus === 'offline'
)
function reload() { location.reload() }
</script>
