import { ref, computed, watch } from 'vue'
import type { Ref } from 'vue'
import dayjs from 'dayjs'
import { useMarketStore } from '@/stores/market.store'

const INTERVAL_MAP: Record<string, string> = {
  '1m': '1m',
  '5m': '5m',
  '1h': '1h',
  '1d': '1d',
}

function labelFormat(range: string, ts: number): string {
  if (range === '1d') return dayjs(ts).format('MM/DD')
  if (range === '1h') return dayjs(ts).format('HH:mm')
  return dayjs(ts).format('HH:mm:ss')
}

export function usePriceHistory(range: Ref<string>) {
  const store = useMarketStore()

  const priceHistory = ref<number[]>([])
  const timeLabels = ref<string[]>([])

  async function fetchKlines(r: string) {
    const interval = INTERVAL_MAP[r] ?? '1m'
    try {
      const res = await fetch(
        `https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=${interval}&limit=100`
      )
      const data = (await res.json()) as (string | number)[][]
      priceHistory.value = data.map((k) => parseFloat(k[4] as string))
      timeLabels.value = data.map((k) => labelFormat(r, k[0] as number))
    } catch {
      // fallback: keep existing data
    }
  }

  // Initial fetch
  fetchKlines(range.value)

  // Re-fetch on range change
  watch(range, (r) => fetchKlines(r))

  // Append live price ticks
  watch(
    () => store.ticker.price,
    (newPrice) => {
      priceHistory.value.push(newPrice)
      timeLabels.value.push(labelFormat(range.value, Date.now()))
      if (priceHistory.value.length > 200) {
        priceHistory.value.shift()
        timeLabels.value.shift()
      }
    },
    { flush: 'sync' }
  )

  const chartOption = computed(() => ({
    backgroundColor: 'transparent',
    animation: false,
    grid: { top: 20, right: 12, bottom: 24, left: 12, containLabel: false },
    xAxis: {
      type: 'category',
      data: timeLabels.value,
      show: false,
    },
    yAxis: {
      type: 'value',
      show: false,
      min: 'dataMin',
      max: 'dataMax',
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#1e2024',
      borderColor: '#464555',
      textStyle: { color: '#e2e2e8', fontSize: 11, fontFamily: 'JetBrains Mono' },
      axisPointer: {
        type: 'cross',
        lineStyle: { color: '#c3c0ff', opacity: 0.4 },
        crossStyle: { color: '#c3c0ff', opacity: 0.4 },
      },
      formatter: (params: { value: number }[]) => {
        const p = params[0]
        if (!p) return ''
        return `$${p.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
      },
    },
    series: [
      {
        type: 'line',
        data: priceHistory.value,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#c3c0ff', width: 2 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(195,192,255,0.3)' },
              { offset: 1, color: 'rgba(195,192,255,0)' },
            ],
          },
        },
      },
    ],
  }))

  return { priceHistory, timeLabels, chartOption }
}
