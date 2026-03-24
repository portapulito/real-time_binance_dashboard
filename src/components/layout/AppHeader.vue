<template>
  <header class="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#1a1c20]">
    <!-- Left: logo + nav -->
    <div class="flex items-center gap-8">
      <span class="text-xl font-extrabold tracking-tighter text-[#c3c0ff]">Obsidian BTC</span>
      <nav class="hidden md:flex items-center gap-6">
        <a class="text-[#c3c0ff] font-bold border-b-2 border-[#c3c0ff] pb-1 font-headline tracking-tight text-sm uppercase" href="#">Market</a>
      </nav>
    </div>
    <!-- Right: badge + icons + avatar -->
    <div class="flex items-center gap-4">
      <slot name="badge" />
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 bg-primary-container flex items-center justify-center">
          <span class="text-xs font-bold text-on-primary">BT</span>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>
