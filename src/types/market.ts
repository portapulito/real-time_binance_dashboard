export interface BinanceTicker {
  price: number
  priceChangePercent: number
  high: number
  low: number
  volume: number       // BTC volume
  quoteVolume: number  // USDT volume
  open: number
  close: number
}

export interface Trade {
  id: string
  price: number
  quantity: number
  time: number         // Unix ms
  isBuyerMaker: boolean
}

export interface OrderBookLevel {
  price: number
  quantity: number
}

export interface OrderBook {
  bids: OrderBookLevel[]
  asks: OrderBookLevel[]
  lastUpdateId: number
}

export type ConnectionStatus = 'connecting' | 'live' | 'reconnecting' | 'offline'

export interface LogEntry {
  timestamp: string
  level: 'INF' | 'MSG' | 'SYS' | 'ERR'
  message: string
}
