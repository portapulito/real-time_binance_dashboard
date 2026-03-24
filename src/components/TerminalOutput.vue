<template>
  <div class="bg-[#0c0e12] rounded-xl p-4 border border-outline-variant/10 font-mono text-[10px] h-[200px] flex flex-col">
    <!-- Header -->
    <div class="flex items-center justify-between mb-3">
      <span class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Terminal Output</span>
      <div class="flex items-center gap-1">
        <span class="w-2 h-2 rounded-full bg-secondary" />
        <span class="w-2 h-2 rounded-full bg-surface-container-highest" />
        <span class="w-2 h-2 rounded-full bg-surface-container-highest" />
      </div>
    </div>
    <!-- Log entries -->
    <div class="flex-1 overflow-y-auto no-scrollbar space-y-1 text-on-surface-variant/80">
      <div
        v-for="(entry, idx) in logs"
        :key="idx"
        :class="idx === logs.length - 1 ? 'animate-pulse' : ''"
      >
        <span class="text-on-surface-variant/40">[{{ entry.timestamp }}]</span>
        <span :class="levelClass(entry.level)" class="ml-1 font-bold">{{ entry.level }}</span>
        <span class="ml-1">{{ entry.message }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { seedLogEntries } from '@/composables/useMockData'
import type { LogEntry } from '@/types/market'

const logs = ref<LogEntry[]>(seedLogEntries())

function levelClass(level: LogEntry['level']): string {
  switch (level) {
    case 'INF': return 'text-secondary'
    case 'MSG': return 'text-primary'
    case 'SYS': return 'text-on-surface'
    case 'ERR': return 'text-tertiary'
  }
}

defineExpose({
  pushLog(entry: LogEntry) {
    logs.value.push(entry)
    if (logs.value.length > 50) logs.value.shift()
  },
})
</script>
