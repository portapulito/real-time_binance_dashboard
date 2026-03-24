import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { seedTicker, seedTrades, seedOrderBook } from '@/composables/useMockData'
import type { BinanceTicker, Trade, OrderBook, ConnectionStatus } from '@/types/market'

export const useMarketStore = defineStore('market', () => {
  // State
  const ticker = ref<BinanceTicker>(seedTicker())
  const trades = ref<Trade[]>(seedTrades(50))
  const orderBook = ref<OrderBook>(seedOrderBook(5))
  const connectionStatus = ref<ConnectionStatus>('live')

  // Actions
  function updateTicker(data: BinanceTicker) {
    ticker.value = data
  }

  function addTrade(trade: Trade) {
    trades.value.unshift(trade)
    if (trades.value.length > 50) {
      trades.value.length = 50
    }
  }

  function updateOrderBook(book: OrderBook) {
    orderBook.value = book
  }

  function setConnectionStatus(status: ConnectionStatus) {
    connectionStatus.value = status
  }

  // Getters
  const formattedPrice = computed(() =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(ticker.value.price)
  )

  const spreadValue = computed(() => {
    const book = orderBook.value
    const firstAsk = book.asks[0]
    const firstBid = book.bids[0]
    if (!firstAsk || !firstBid) return 0
    return parseFloat((firstAsk.price - firstBid.price).toFixed(2))
  })

  const buyPressure = computed(() => {
    const book = orderBook.value
    if (!book.bids.length && !book.asks.length) return 50
    const totalBid = book.bids.reduce((s, l) => s + l.quantity, 0)
    const totalAsk = book.asks.reduce((s, l) => s + l.quantity, 0)
    return Math.round((totalBid / (totalBid + totalAsk)) * 100)
  })

  return {
    ticker,
    trades,
    orderBook,
    connectionStatus,
    updateTicker,
    addTrade,
    updateOrderBook,
    setConnectionStatus,
    formattedPrice,
    spreadValue,
    buyPressure,
  }
})
