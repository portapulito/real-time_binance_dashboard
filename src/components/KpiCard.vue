<template>
  <div class="bg-surface-container rounded-xl p-4 border border-outline-variant/5 group hover:border-primary/30 transition-all">
    <div class="flex justify-between items-start mb-2">
      <span class="text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">{{ label }}</span>
      <span :class="badgeClasses">{{ formattedChange }}</span>
    </div>
    <div class="flex items-end justify-between">
      <div class="text-2xl font-black font-headline tracking-tighter">{{ displayValue }}</div>
      <div class="h-10 w-24">
        <svg viewBox="0 0 100 40" class="w-full h-full fill-none stroke-2" :class="strokeClass">
          <polyline :points="sparklinePoints" />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, toRef } from 'vue'
import { useTransition, TransitionPresets } from '@vueuse/core'

const props = withDefaults(defineProps<{
  label: string
  value: number
  change: number
  sparklineData: number[]
  prefix?: string
  suffix?: string
  formatter?: (v: number) => string
  changeStyle?: 'signed' | 'neutral'
}>(), {
  prefix: '',
  suffix: '',
  changeStyle: 'signed',
})

const animatedValue = useTransition(toRef(() => props.value), {
  duration: 500,
  transition: TransitionPresets.easeOutCubic,
})

const displayValue = computed(() => {
  const v = animatedValue.value
  if (props.formatter) return props.formatter(v)
  return `${props.prefix}${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${props.suffix}`
})

const isPositive = computed(() => props.change >= 0)
const isNeutral = computed(() => props.changeStyle === 'neutral')

const badgeClasses = computed(() => {
  if (isNeutral.value) return 'text-primary text-[10px] font-bold px-1.5 py-0.5 bg-primary/10 rounded'
  return isPositive.value
    ? 'text-secondary text-[10px] font-bold px-1.5 py-0.5 bg-secondary/10 rounded'
    : 'text-tertiary text-[10px] font-bold px-1.5 py-0.5 bg-tertiary/10 rounded'
})

const strokeClass = computed(() => {
  if (isNeutral.value) return 'stroke-primary'
  return isPositive.value ? 'stroke-secondary' : 'stroke-tertiary'
})

const formattedChange = computed(() => {
  if (isNeutral.value) return `${props.change.toFixed(1)}%`
  const sign = props.change >= 0 ? '+' : ''
  return `${sign}${props.change.toFixed(2)}%`
})

// Compute polyline points from sparklineData, normalized to 0-40 range
const sparklinePoints = computed(() => {
  const data = props.sparklineData
  if (!data.length) return ''
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  return data.map((v, i) => {
    const x = (i / (data.length - 1)) * 100
    const y = 40 - ((v - min) / range) * 36 - 2
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')
})
</script>
