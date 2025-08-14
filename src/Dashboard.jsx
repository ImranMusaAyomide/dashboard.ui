import { useState, useEffect } from 'react'
import Header from './Header'
import TopTraders from './TopTraders'
import TradingCards from './TradingCards'
import LivePrices from './LivePrices'
import { getGlobalStats, getFearGreedIndex } from './CryptoService'
import './Dashboard.css'

const Dashboard = () => {
  const [globalStats, setGlobalStats] = useState({
    totalMarketCap: '0',
    totalVolume: '0',
    btcDominance: '0',
    ethDominance: '0'
  })
  const [fearGreedIndex, setFearGreedIndex] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
    // Refresh data every 2 minutes
    const interval = setInterval(fetchDashboardData, 120000)
    
    return () => clearInterval(interval)
  }, [])

  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      const [globalData, fearGreedData] = await Promise.all([
        getGlobalStats(),
        getFearGreedIndex()
      ])

      if (globalData) {
        setGlobalStats({
          totalMarketCap: `$${(globalData.total_market_cap.usd / 1000000000000).toFixed(2)}T`,
          totalVolume: `$${(globalData.total_volume.usd / 1000000000).toFixed(1)}B`,
          btcDominance: `${globalData.market_cap_percentage.btc.toFixed(1)}%`,
          ethDominance: `${globalData.market_cap_percentage.eth.toFixed(1)}%`
        })
      }

      if (fearGreedData && fearGreedData.data && fearGreedData.data[0]) {
        setFearGreedIndex(fearGreedData.data[0])
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getFearGreedColor = (value) => {
    if (value >= 75) return '#4ade80' // Extreme Greed - Green
    if (value >= 55) return '#84cc16' // Greed - Light Green
    if (value >= 45) return '#eab308' // Neutral - Yellow
    if (value >= 25) return '#f97316' // Fear - Orange
    return '#ef4444' // Extreme Fear - Red
  }

  return (
    <div className="dashboard">
      <Header />
      
      <div className="dashboard-content">
        <div className="dashboard-container">
          {/* Live Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card market-cap">
              <div className="stat-icon">🌍</div>
              <div className="stat-info">
                <span className="stat-value">{loading ? '...' : globalStats.totalMarketCap}</span>
                <span className="stat-label">Global Market Cap</span>
              </div>
            </div>
            
            <div className="stat-card volume">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <span className="stat-value">{loading ? '...' : globalStats.totalVolume}</span>
                <span className="stat-label">24h Volume</span>
              </div>
            </div>
            
            <div className="stat-card btc-dominance">
              <div className="stat-icon">₿</div>
              <div className="stat-info">
                <span className="stat-value">{loading ? '...' : globalStats.btcDominance}</span>
                <span className="stat-label">BTC Dominance</span>
              </div>
            </div>
            
            <div className="stat-card fear-greed">
              <div className="stat-icon">😱</div>
              <div className="stat-info">
                {fearGreedIndex ? (
                  <>
                    <span 
                      className="stat-value" 
                      style={{ color: getFearGreedColor(parseInt(fearGreedIndex.value)) }}
                    >
                      {fearGreedIndex.value}
                    </span>
                    <span className="stat-label">Fear & Greed</span>
                    <span className="stat-sublabel">{fearGreedIndex.value_classification}</span>
                  </>
                ) : (
                  <>
                    <span className="stat-value">...</span>
                    <span className="stat-label">Fear & Greed</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Live Prices Ticker */}
          <LivePrices />

          {/* Top Traders with Real Data */}
          <TopTraders />

          {/* Trading Cards */}
          <TradingCards />
        </div>
      </div>
    </div>
  )
}

export default Dashboard