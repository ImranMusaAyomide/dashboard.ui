import { useState, useEffect } from 'react'
import './PriceTicker.css'

const PriceTicker = () => {
  const [prices, setPrices] = useState({})

  useEffect(() => {
    // Connect to multiple WebSocket streams
    const symbols = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'ADAUSDT', 'SOLUSDT']
    
    symbols.forEach(symbol => {
      const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@ticker`)
      
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data)
        setPrices(prev => ({
          ...prev,
          [symbol]: {
            price: parseFloat(data.c).toFixed(2),
            change: parseFloat(data.P).toFixed(2),
            symbol: data.s
          }
        }))
      }
    })

    return () => {
      // Clean up WebSocket connections
    }
  }, [])

  return (
    <div className="price-ticker">
      <div className="ticker-scroll">
        {Object.values(prices).map(coin => (
          <div key={coin.symbol} className="ticker-item">
            <span className="coin-symbol">{coin.symbol}</span>
            <span className="coin-price">${coin.price}</span>
            <span className={`coin-change ${parseFloat(coin.change) >= 0 ? 'positive' : 'negative'}`}>
              {coin.change}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PriceTicker