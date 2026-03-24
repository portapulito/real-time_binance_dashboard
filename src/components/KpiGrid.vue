<template>
  <section class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <KpiCard
      label="BTC Price"
      :value="store.ticker.price"
      :change="store.ticker.priceChangePercent"
      prefix="$"
      :sparkline-data="priceSparkline"
    />
    <KpiCard
      label="24h Volume"
      :value="store.ticker.quoteVolume"
      :change="-0.82"
      :formatter="formatVolume"
      :sparkline-data="volumeSparkline"
    />
    <KpiCard
      label="Market Cap"
      :value="1260000000000"
      :change="1.12"
      :formatter="formatMarketCap"
      :sparkline-data="capSparkline"
    />
    <KpiCard
      label="Dominance"
      :value="54.12"
      :change="52.4"
      suffix="%"
      change-style="neutral"
      :sparkline-data="domSparkline"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useMarketStore } from '@/stores/market.store'
import { seedSparkline } from '@/composables/useMockData'
import KpiCard from './KpiCard.vue'

const store = useMarketStore()

const priceSparkline = ref<number[]>(seedSparkline(20, store.ticker.price))
const volumeSparkline = ref<number[]>(seedSparkline(20, store.ticker.quoteVolume / 1e9))
const capSparkline = ref<number[]>(seedSparkline(20, 1260))
const domSparkline = ref<number[]>(seedSparkline(20, 54))

// Keep price sparkline in sync with live data
watch(() => store.ticker.price, (newPrice) => {
  priceSparkline.value.push(newPrice)
  if (priceSparkline.value.length > 20) priceSparkline.value.shift()
})

function formatVolume(v: number): string {
  return `$${(v / 1e9).toFixed(1)}B`
}

function formatMarketCap(v: number): string {
  return `$${(v / 1e12).toFixed(2)}T`
}
</script>
