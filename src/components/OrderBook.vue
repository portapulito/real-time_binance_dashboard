<template>
  <div class="bg-surface-container rounded-xl border border-outline-variant/10 flex flex-col h-[380px]">
    <!-- Header -->
    <div class="p-4 border-b border-outline-variant/5">
      <h3 class="text-sm font-bold uppercase tracking-widest text-on-surface">Order Book</h3>
    </div>
    <div class="flex-1 overflow-hidden flex flex-col text-[11px] font-mono">
      <!-- Column headers -->
      <div class="grid grid-cols-3 px-4 py-2 text-on-surface-variant font-bold border-b border-outline-variant/5 uppercase tracking-tighter">
        <span>Price (USDT)</span>
        <span class="text-right">Amount (BTC)</span>
        <span class="text-right">Total</span>
      </div>
      <!-- Asks -->
      <div class="flex-1 overflow-y-auto no-scrollbar py-1">
        <div
          v-for="(ask, i) in store.orderBook.asks"
          :key="`ask-${i}`"
          class="relative grid grid-cols-3 px-4 py-1.5 hover:bg-surface-container-highest/30 transition-colors"
          :class="{ 'bg-tertiary/10': flashingAsks.has(i) }"
        >
          <div class="absolute inset-y-0 right-0 depth-bar-ask" :style="{ width: askDepth(ask.quantity) + '%' }"></div>
          <span class="text-tertiary font-bold relative z-10">{{ ask.price.toLocaleString('en-US', { minimumFractionDigits: 1 }) }}</span>
          <span class="text-right relative z-10">{{ ask.quantity.toFixed(3) }}</span>
          <span class="text-right text-on-surface-variant relative z-10">{{ askCumulative(i).toFixed(2) }}</span>
        </div>
      </div>
      <!-- Spread row -->
      <div class="px-4 py-2 bg-surface-container-low flex justify-between items-center">
        <span class="text-lg font-black font-headline text-secondary">
          {{ store.ticker.price.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
        </span>
        <span class="text-[10px] text-on-surface-variant uppercase font-bold">
          Spread {{ store.spreadValue.toFixed(2) }}
        </span>
      </div>
      <!-- Bids -->
      <div class="flex-1 overflow-y-auto no-scrollbar py-1">
        <div
          v-for="(bid, i) in store.orderBook.bids"
          :key="`bid-${i}`"
          class="relative grid grid-cols-3 px-4 py-1.5 hover:bg-surface-container-highest/30 transition-colors"
          :class="{ 'bg-secondary/10': flashingBids.has(i) }"
        >
          <div class="absolute inset-y-0 right-0 depth-bar-bid" :style="{ width: bidDepth(bid.quantity) + '%' }"></div>
          <span class="text-secondary font-bold relative z-10">{{ bid.price.toLocaleString('en-US', { minimumFractionDigits: 1 }) }}</span>
          <span class="text-right relative z-10">{{ bid.quantity.toFixed(3) }}</span>
          <span class="text-right text-on-surface-variant relative z-10">{{ bidCumulative(i).toFixed(2) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue'
import { useMarketStore } from '@/stores/market.store'

const store = useMarketStore()

const flashingAsks = ref<Set<number>>(new Set())
const flashingBids = ref<Set<number>>(new Set())

const maxAskQty = computed(() => Math.max(...store.orderBook.asks.map(a => a.quantity), 1))
const maxBidQty = computed(() => Math.max(...store.orderBook.bids.map(b => b.quantity), 1))

function askDepth(qty: number): number {
  return (qty / maxAskQty.value) * 100
}
function bidDepth(qty: number): number {
  return (qty / maxBidQty.value) * 100
}
function askCumulative(idx: number): number {
  return store.orderBook.asks.slice(0, idx + 1).reduce((s, a) => s + a.quantity, 0)
}
function bidCumulative(idx: number): number {
  return store.orderBook.bids.slice(0, idx + 1).reduce((s, b) => s + b.quantity, 0)
}

// Flash rows on order book change
watchEffect(() => {
  // Access orderBook to track dependency
  const _ = store.orderBook.lastUpdateId
  const askCount = store.orderBook.asks.length
  const bidCount = store.orderBook.bids.length

  // Flash all rows briefly
  const newAsks = new Set<number>()
  const newBids = new Set<number>()
  for (let i = 0; i < askCount; i++) newAsks.add(i)
  for (let i = 0; i < bidCount; i++) newBids.add(i)
  flashingAsks.value = newAsks
  flashingBids.value = newBids

  setTimeout(() => {
    flashingAsks.value = new Set()
    flashingBids.value = new Set()
  }, 300)
})
</script>
