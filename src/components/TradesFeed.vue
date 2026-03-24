<template>
  <div class="bg-surface-container rounded-xl border border-outline-variant/10 flex flex-col h-[280px]">
    <!-- Header -->
    <div class="p-4 border-b border-outline-variant/5 flex justify-between items-center">
      <h3 class="text-sm font-bold uppercase tracking-widest text-on-surface">Recent Trades</h3>
      <span class="text-[10px] text-on-surface-variant font-mono">{{ currentTime }}</span>
    </div>
    <!-- Trades table -->
    <div class="flex-1 overflow-y-auto no-scrollbar">
      <table class="w-full text-[11px] font-mono">
        <TransitionGroup name="trade-slide" tag="tbody" class="divide-y divide-outline-variant/5">
          <tr
            v-for="trade in store.trades"
            :key="trade.id"
            class="hover:bg-surface-container-highest/20 transition-colors"
          >
            <td class="pl-4 py-2" :class="trade.isBuyerMaker ? 'text-tertiary' : 'text-secondary'">
              {{ trade.price.toLocaleString('en-US', { minimumFractionDigits: 1 }) }}
            </td>
            <td class="py-2 text-right">{{ trade.quantity.toFixed(3) }}</td>
            <td class="pr-4 py-2 text-right text-on-surface-variant/60">{{ formatTime(trade.time) }}</td>
          </tr>
        </TransitionGroup>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import dayjs from 'dayjs'
import { useMarketStore } from '@/stores/market.store'
import { useIntervalFn } from '@vueuse/core'

const store = useMarketStore()

const currentTime = ref(dayjs().format('HH:mm:ss'))
useIntervalFn(() => { currentTime.value = dayjs().format('HH:mm:ss') }, 1000)

function formatTime(timestamp: number): string {
  return dayjs(timestamp).format('HH:mm:ss')
}
</script>

<style scoped>
.trade-slide-enter-active {
  transition: all 0.3s ease-out;
}
.trade-slide-enter-from {
  opacity: 0;
  transform: translateY(-16px);
}
.trade-slide-leave-active {
  transition: all 0.2s ease-in;
}
.trade-slide-leave-to {
  opacity: 0;
}
</style>
