<template>
  <div class="bg-surface-container-low rounded-xl p-6 border border-outline-variant/5 flex flex-col md:flex-row gap-8">
    <!-- Left: RSI + MACD -->
    <div class="flex-1">
      <div class="flex items-center gap-2 mb-4">
        <span class="material-symbols-outlined text-primary text-lg">bolt</span>
        <h3 class="font-headline font-bold text-sm uppercase tracking-widest text-on-surface">Momentum Signals</h3>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <!-- RSI -->
        <div class="bg-surface-container p-4 rounded-lg border-l-2 border-secondary">
          <div class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">RSI (14)</div>
          <div class="text-xl font-black font-headline text-secondary">62.4</div>
          <div class="text-[10px] text-on-surface-variant mt-1">Overbought threshold: 70</div>
        </div>
        <!-- MACD -->
        <div class="bg-surface-container p-4 rounded-lg border-l-2 border-primary">
          <div class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">MACD</div>
          <div class="text-xl font-black font-headline text-primary">+142.1</div>
          <div class="text-[10px] text-on-surface-variant mt-1">Bullish crossover confirmed</div>
        </div>
      </div>
    </div>
    <!-- Right: Buy/Sell Pressure -->
    <div class="w-full md:w-64 flex flex-col justify-center gap-3">
      <div class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Buy / Sell Pressure</div>
      <div class="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden flex">
        <div class="bg-secondary h-full transition-all duration-500" :style="{ width: store.buyPressure + '%' }" />
        <div class="bg-tertiary h-full flex-1" />
      </div>
      <div class="flex justify-between text-[10px] font-bold font-mono">
        <span class="text-secondary">{{ store.buyPressure.toFixed(0) }}% BUY</span>
        <span class="text-tertiary">{{ (100 - store.buyPressure).toFixed(0) }}% SELL</span>
      </div>
      <button class="mt-2 text-[10px] font-bold text-primary border border-primary/30 rounded-lg px-3 py-2 hover:bg-primary/10 transition-colors">
        View Full Report
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMarketStore } from '@/stores/market.store'

const store = useMarketStore()
</script>
