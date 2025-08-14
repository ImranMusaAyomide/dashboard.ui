import { useState, useEffect } from 'react'
import { getTopCryptos } from './CryptoService'
import './LivePrices.css'

const LivePrices = () => {
  const [cryptos, setCryptos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPrices()
    // Update prices every 30 seconds
    const interval = setInterval(fetchPrices, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const fetchPrices = async () => {
    try {
      const data = await getTopCryptos(15)
      setCryptos(data)
    } catch (error) {
      console.error('Error fetching prices:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="live-prices loading">Loading prices...</div>

  return (
    <div className="live-prices">
      <div className="prices-header">
        <h3>Live Cryptocurrency Prices</h3>
        <div className="update-indicator">
          <span className="pulse"></span>
          Live
        </div>
      </div>
      
      <div className="prices-scroll">
        {cryptos.map(crypto => (
          <div key={crypto.id} className="price-card">
            <div className="crypto-info">
              <img src={crypto.image} alt={crypto.name} className="crypto-logo" />
              <div className="crypto-details">
                <span className="crypto-symbol">{crypto.symbol.toUpperCase()}</span>
                <span className="crypto-name">{crypto.name}</span>
              </div>
            </div>
            
            <div className="price-info">
              <span className="current-price">${crypto.current_price.toLocaleString()}</span>
              <span className={`price-change ${crypto.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}`}>
                {crypto.price_change_percentage_24h >= 0 ? '+' : ''}
                {crypto.price_change_percentage_24h.toFixed(2)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LivePrices