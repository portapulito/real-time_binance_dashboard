import { nanoid } from 'nanoid'
import dayjs from 'dayjs'
import type { BinanceTicker, Trade, OrderBook, OrderBookLevel, LogEntry } from '@/types/market'

const BASE_PRICE = 67_482.35

export function seedTicker(): BinanceTicker {
  return {
    price: BASE_PRICE,
    priceChangePercent: 2.34,
    high: 68_100.0,
    low: 66_800.0,
    volume: 23_847.5,
    quoteVolume: 38_200_000_000,
    open: 65_920.0,
    close: BASE_PRICE,
  }
}

export function seedTrades(count: number): Trade[] {
  const now = Date.now()
  return Array.from({ length: count }, (_, i) => {
    const offset = (Math.random() - 0.5) * 100
    const price = BASE_PRICE + offset
    return {
      id: nanoid(),
      price,
      quantity: parseFloat((Math.random() * 2.499 + 0.001).toFixed(4)),
      time: now - (count - i) * 6_000,
      isBuyerMaker: Math.random() > 0.5,
    }
  })
}

export function seedOrderBook(levels: number): OrderBook {
  const bids: OrderBookLevel[] = []
  const asks: OrderBookLevel[] = []
  let bidPrice = BASE_PRICE - 1.5
  let askPrice = BASE_PRICE + 1.5
  for (let i = 0; i < levels; i++) {
    bids.push({ price: parseFloat(bidPrice.toFixed(2)), quantity: parseFloat((Math.random() * 14.95 + 0.05).toFixed(4)) })
    asks.push({ price: parseFloat(askPrice.toFixed(2)), quantity: parseFloat((Math.random() * 14.95 + 0.05).toFixed(4)) })
    bidPrice -= 1 + Math.random() * 2
    askPrice += 1 + Math.random() * 2
  }
  return { bids, asks, lastUpdateId: 1 }
}

export function seedSparkline(points: number, base = BASE_PRICE): number[] {
  const result: number[] = [base]
  for (let i = 1; i < points; i++) {
    result.push((result[i - 1] ?? base) + (Math.random() - 0.5) * 200)
  }
  return result
}

export function seedLogEntries(): LogEntry[] {
  const now = dayjs()
  return [
    { timestamp: now.subtract(5, 'minute').format('HH:mm:ss'), level: 'INF', message: 'Connected to WebSocket: binance.btc_usdt@trade' },
    { timestamp: now.subtract(4, 'minute').format('HH:mm:ss'), level: 'SYS', message: 'Stream multiplexed: ticker + trade + depth5' },
    { timestamp: now.subtract(3, 'minute').format('HH:mm:ss'), level: 'INF', message: 'Heartbeat: latency 14ms' },
    { timestamp: now.subtract(2, 'minute').format('HH:mm:ss'), level: 'MSG', message: `Order filled: 0.25 BTC @ ${BASE_PRICE.toFixed(2)}` },
    { timestamp: now.subtract(1, 'minute').format('HH:mm:ss'), level: 'SYS', message: 'Buffer synchronized with main thread' },
    { timestamp: now.format('HH:mm:ss'), level: 'INF', message: 'Streaming real-time depth updates...' },
  ]
}

export function generateMockTicker(prev: BinanceTicker): BinanceTicker {
  const delta = prev.price * (Math.random() - 0.5) * 0.002
  const newPrice = parseFloat((prev.price + delta).toFixed(2))
  const change = parseFloat(((newPrice - prev.open) / prev.open * 100).toFixed(2))
  return {
    ...prev,
    price: newPrice,
    close: newPrice,
    priceChangePercent: change,
    high: Math.max(prev.high, newPrice),
    low: Math.min(prev.low, newPrice),
  }
}

export function generateMockTrade(basePrice: number): Trade {
  const offset = (Math.random() - 0.5) * basePrice * 0.001
  return {
    id: nanoid(),
    price: parseFloat((basePrice + offset).toFixed(2)),
    quantity: parseFloat((Math.random() * 2.499 + 0.001).toFixed(4)),
    time: Date.now(),
    isBuyerMaker: Math.random() > 0.5,
  }
}

export function generateMockOrderBook(basePrice: number, levels: number): OrderBook {
  const bids: OrderBookLevel[] = []
  const asks: OrderBookLevel[] = []
  let bidPrice = basePrice - 1.5
  let askPrice = basePrice + 1.5
  for (let i = 0; i < levels; i++) {
    bids.push({ price: parseFloat(bidPrice.toFixed(2)), quantity: parseFloat((Math.random() * 14.95 + 0.05).toFixed(4)) })
    asks.push({ price: parseFloat(askPrice.toFixed(2)), quantity: parseFloat((Math.random() * 14.95 + 0.05).toFixed(4)) })
    bidPrice -= 1 + Math.random() * 2
    askPrice += 1 + Math.random() * 2
  }
  return { bids, asks, lastUpdateId: Date.now() }
}
