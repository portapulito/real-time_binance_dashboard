<template>
  <div class="flex items-center gap-1 bg-surface-container-highest rounded-lg p-1">
    <button
      v-for="range in ranges"
      :key="range"
      class="px-2 py-1 text-[10px] font-bold rounded transition-colors"
      :class="modelValue === range
        ? 'bg-primary text-on-primary'
        : 'text-on-surface-variant hover:bg-surface-bright'"
      @click="$emit('update:modelValue', range)"
    >
      {{ range }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ modelValue: string }>()
defineEmits<{ (e: 'update:modelValue', v: string): void }>()
const ranges = ['1m', '5m', '1h', '1d']
</script>
