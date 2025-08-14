import { useState, useEffect } from 'react'
import { getTopCryptos, getTrendingCryptos } from './CryptoService'
import './TopTraders.css'

const TopTraders = () => {
  const [traders, setTraders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateTradersFromCryptoData()
  }, [])

  const generateTradersFromCryptoData = async () => {
    try {
      const [topCryptos, trendingData] = await Promise.all([
        getTopCryptos(10),
        getTrendingCryptos()
      ])

      // Create realistic traders based on crypto performance
      const generatedTraders = topCryptos.slice(0, 7).map((crypto, index) => {
        const randomMultiplier = 0.5 + Math.random() * 2 // 0.5x to 2.5x multiplier
        const traderPnL = crypto.price_change_percentage_24h * randomMultiplier
        
        return {
          id: crypto.id,
          name: generateTraderName(crypto.symbol),
          avatar: crypto.image,
          pnl: `${traderPnL >= 0 ? '+' : ''}${traderPnL.toFixed(1)}%`,
          volume: `$${(crypto.total_volume / 1000000 * (0.1 + Math.random() * 0.5)).toFixed(1)}M`,
          trades: Math.floor(Math.random() * 45) + 15,
          status: Math.random() > 0.3 ? 'online' : Math.random() > 0.5 ? 'away' : 'offline',
          coin: crypto.symbol.toUpperCase(),
          coinPrice: `$${crypto.current_price.toLocaleString()}`,
          marketCap: `$${(crypto.market_cap / 1000000000).toFixed(1)}B`,
          change7d: crypto.price_change_percentage_7d_in_currency
        }
      })

      setTraders(generatedTraders)
    } catch (error) {
      console.error('Error generating traders:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateTraderName = (symbol) => {
    const prefixes = ['Crypto', 'Block', 'Chain', 'Dex', 'Yield', 'Moon', 'Diamond']
    const suffixes = ['Master', 'Trader', 'Pro', 'King', 'Whale', 'Bull', 'Expert']
    
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)]
    
    return `${prefix}${suffix}${symbol.toUpperCase()}`
  }

  if (loading) return <div className="loading">Loading top traders...</div>

  return (
    <div className="top-traders-section">
      <div className="section-header">
        <h2 className="section-title">Top Crypto Traders (Live Performance)</h2>
        <button className="refresh-btn" onClick={generateTradersFromCryptoData}>
          🔄 Refresh
        </button>
      </div>

      <div className="traders-grid">
        {traders.map(trader => (
          <div key={trader.id} className="trader-card">
            <div className="trader-header">
              <div className="trader-avatar">
                <img src={trader.avatar} alt={trader.coin} />
                <div className={`status-indicator ${trader.status}`}></div>
              </div>
              <div className="trader-info">
                <h3 className="trader-name">{trader.name}</h3>
                <span className="trader-coin">{trader.coin} - {trader.coinPrice}</span>
              </div>
            </div>

            <div className="trader-stats">
              <div className="stat-item">
                <span className="stat-label">24h P&L</span>
                <span className={`stat-value ${parseFloat(trader.pnl) >= 0 ? 'positive' : 'negative'}`}>
                  {trader.pnl}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Volume</span>
                <span className="stat-value">{trader.volume}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Trades</span>
                <span className="stat-value">{trader.trades}</span>
              </div>
            </div>

            <div className="additional-info">
              <div className="market-cap">
                <span className="label">Market Cap:</span>
                <span className="value">{trader.marketCap}</span>
              </div>
              {trader.change7d && (
                <div className="week-change">
                  <span className="label">7d:</span>
                  <span className={`value ${trader.change7d >= 0 ? 'positive' : 'negative'}`}>
                    {trader.change7d >= 0 ? '+' : ''}{trader.change7d.toFixed(1)}%
                  </span>
                </div>
              )}
            </div>

            <div className="trader-actions">
              <button className="follow-btn">Follow</button>
              <button className="copy-btn">Copy Trade</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TopTraders