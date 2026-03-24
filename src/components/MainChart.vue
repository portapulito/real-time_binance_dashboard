<template>
  <div class="bg-surface-container rounded-xl border border-outline-variant/10 overflow-hidden flex flex-col min-h-[500px]">
    <!-- Header bar -->
    <div class="p-4 flex items-center justify-between border-b border-outline-variant/5 bg-surface-container-low/50">
      <div class="flex items-center gap-4">
        <h2 class="font-headline font-bold text-lg">BTC / USDT</h2>
        <TimeRangeSelector v-model="activeRange" />
      </div>
      <!-- OHLC stats -->
      <div v-if="store.ticker" class="flex items-center gap-4 text-xs font-mono">
        <span class="text-on-surface-variant">O: <span class="text-on-surface">{{ fmt(store.ticker.open) }}</span></span>
        <span class="text-on-surface-variant">H: <span class="text-secondary">{{ fmt(store.ticker.high) }}</span></span>
        <span class="text-on-surface-variant">L: <span class="text-tertiary">{{ fmt(store.ticker.low) }}</span></span>
        <span class="text-on-surface-variant">C: <span class="text-on-surface">{{ fmt(store.ticker.close) }}</span></span>
      </div>
    </div>
    <!-- Chart body -->
    <div class="flex-1 relative bg-[#0c0e12]">
      <!-- Dot grid background -->
      <div class="absolute inset-0 opacity-10 pointer-events-none">
        <div class="w-full h-full" style="background-image: radial-gradient(#464555 1px, transparent 1px); background-size: 40px 40px;"></div>
      </div>
      <PriceLineChart ref="lineChart" :option="chartOption" class="absolute inset-0" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMarketStore } from '@/stores/market.store'
import { usePriceHistory } from '@/composables/usePriceHistory'
import TimeRangeSelector from './TimeRangeSelector.vue'
import PriceLineChart from './PriceLineChart.vue'

const store = useMarketStore()
const activeRange = ref('1m')
const { chartOption } = usePriceHistory(activeRange)
const lineChart = ref<InstanceType<typeof PriceLineChart> | null>(null)

function fmt(v: number): string {
  return v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}

defineExpose({ resize: () => lineChart.value?.resize() })
</script>
