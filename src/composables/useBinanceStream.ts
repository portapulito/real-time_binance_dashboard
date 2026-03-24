import { watch } from 'vue'
import { useWebSocket, useIntervalFn } from '@vueuse/core'
import { useMarketStore } from '@/stores/market.store'
import {
  generateMockTicker,
  generateMockTrade,
  generateMockOrderBook,
} from './useMockData'
import type { BinanceTicker, Trade, OrderBook } from '@/types/market'

const WS_URL =
  'wss://stream.binance.com:9443/stream?streams=btcusdt@trade/btcusdt@ticker/btcusdt@depth5'

export function useBinanceStream() {
  const store = useMarketStore()

  function startMockFallback() {
    store.setConnectionStatus('offline')
    useIntervalFn(() => {
      store.updateTicker(generateMockTicker(store.ticker))
      store.addTrade(generateMockTrade(store.ticker.price))
      store.updateOrderBook(generateMockOrderBook(store.ticker.price, 5))
    }, 500)
  }

  const { data } = useWebSocket(WS_URL, {
    autoReconnect: {
      retries: 5,
      delay: 3000,
      onFailed() {
        startMockFallback()
      },
    },
    onConnected() {
      store.setConnectionStatus('live')
    },
    onDisconnected() {
      store.setConnectionStatus('reconnecting')
    },
    onError() {
      store.setConnectionStatus('reconnecting')
    },
  })

  watch(data, (raw: string | null) => {
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as { stream: string; data: unknown }
      const stream = parsed.stream
      const payload = parsed.data as Record<string, unknown>

      if (stream === 'btcusdt@ticker') {
        const ticker: BinanceTicker = {
          price: parseFloat(payload['c'] as string),
          priceChangePercent: parseFloat(payload['P'] as string),
          high: parseFloat(payload['h'] as string),
          low: parseFloat(payload['l'] as string),
          volume: parseFloat(payload['v'] as string),
          quoteVolume: parseFloat(payload['q'] as string),
          open: parseFloat(payload['o'] as string),
          close: parseFloat(payload['c'] as string),
        }
        store.updateTicker(ticker)
      } else if (stream === 'btcusdt@trade') {
        const trade: Trade = {
          id: String(payload['t']),
          price: parseFloat(payload['p'] as string),
          quantity: parseFloat(payload['q'] as string),
          time: payload['T'] as number,
          isBuyerMaker: payload['m'] as boolean,
        }
        store.addTrade(trade)
      } else if (stream === 'btcusdt@depth5') {
        const bids = (payload['bids'] as string[][]).map((level) => ({
          price: parseFloat(level[0] ?? '0'),
          quantity: parseFloat(level[1] ?? '0'),
        }))
        const asks = (payload['asks'] as string[][]).map((level) => ({
          price: parseFloat(level[0] ?? '0'),
          quantity: parseFloat(level[1] ?? '0'),
        }))
        const book: OrderBook = { bids, asks, lastUpdateId: payload['lastUpdateId'] as number }
        store.updateOrderBook(book)
      }
    } catch {
      // ignore parse errors
    }
  })
}
