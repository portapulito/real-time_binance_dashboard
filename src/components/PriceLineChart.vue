<template>
  <VChart ref="chartRef" :option="option" autoresize class="w-full h-full" />
</template>

<script setup lang="ts">
import { ref, provide } from 'vue'
import VChart, { THEME_KEY } from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, DataZoomComponent } from 'echarts/components'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent, DataZoomComponent])

provide(THEME_KEY, 'dark')

defineProps<{ option: Record<string, unknown> }>()

const chartRef = ref<InstanceType<typeof VChart> | null>(null)

defineExpose({
  resize() {
    chartRef.value?.resize()
  },
})
</script>
