<template>
  <AppLayout>
    <template #badge>
      <ConnectionBadge />
    </template>
    <!-- KPI row -->
    <KpiGrid />
    <!-- Main grid -->
    <div class="grid grid-cols-12 gap-6">
      <MainChart class="col-span-12 lg:col-span-8" />
      <div class="col-span-12 lg:col-span-4 flex flex-col gap-6">
        <OrderBook />
        <TradesFeed />
      </div>
      <MomentumSignals class="col-span-12 lg:col-span-8" />
      <TerminalOutput class="col-span-12 lg:col-span-4" />
    </div>
  </AppLayout>
  <ConnectivityOverlay />
</template>

<script setup lang="ts">
import AppLayout from '@/components/layout/AppLayout.vue'
import ConnectionBadge from '@/components/ConnectionBadge.vue'
import ConnectivityOverlay from '@/components/ConnectivityOverlay.vue'
import KpiGrid from '@/components/KpiGrid.vue'
import MainChart from '@/components/MainChart.vue'
import OrderBook from '@/components/OrderBook.vue'
import TradesFeed from '@/components/TradesFeed.vue'
import MomentumSignals from '@/components/MomentumSignals.vue'
import TerminalOutput from '@/components/TerminalOutput.vue'
import { useBinanceStream } from '@/composables/useBinanceStream'

useBinanceStream()
</script>
