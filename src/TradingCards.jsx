import { useState, useEffect } from 'react'
import './TradingCards.css'
import ImageService from './ImageService'

const TradingCards = () => {
  const [tradingStrategies, setTradingStrategies] = useState([
    {
      id: 1,
      title: "ETHW - The earliest fastest leading Swap!",
      subtitle: "Best swap rates guaranteed in crypto!",
      image: "/api/placeholder/300/200",
      category: "DeFi",
      readTime: "5 min read",
      author: "CryptoExpert"
    },
    {
      id: 2,
      title: "Cross-to-work: Software Engineer Technical Interview Guide",
      subtitle: "Complete technical interview preparation",
      image: "/api/placeholder/300/200",
      category: "Education",
      readTime: "15 min read",
      author: "TechGuru"
    },
    {
      id: 3,
      title: "Let's Meme it Big PUMP Supercycle MEME",
      subtitle: "Analyzing meme coin market trends",
      image: "/api/placeholder/300/200",
      category: "Analysis",
      readTime: "8 min read",
      author: "MemeAnalyst"
    },
    {
      id: 4,
      title: "Let's Meme it Big is BTC Halving Set for New All-Time High",
      subtitle: "Bitcoin halving impact analysis",
      image: "/api/placeholder/300/200",
      category: "Bitcoin",
      readTime: "12 min read",
      author: "BTCExpert"
    }
  ])

  // Handle image loading errors with multiple fallbacks
  const handleImageError = (event, strategyId, category) => {
    const imageUrls = ImageService.getImageForCard(category, strategyId)
    
    if (event.target.src === imageUrls.primary) {
      // If primary failed, try fallback
      event.target.src = imageUrls.fallback
    } else {
      // If both failed, use a simple gradient background
      event.target.style.display = 'none'
      event.target.parentElement.style.background = 'linear-gradient(45deg, #1a1a2e, #16213e)'
    }
  }

  // Update images when component mounts
  useEffect(() => {
    const updatedStrategies = tradingStrategies.map(strategy => {
      const imageUrls = ImageService.getImageForCard(strategy.category, strategy.id)
      return {
        ...strategy,
        image: imageUrls.primary
      }
    })
    setTradingStrategies(updatedStrategies)
  }, [])

  return (
    <div className="trading-cards-section">
      <div className="section-header">
        <h2 className="section-title">Latest Trading Insights</h2>
        <div className="filter-tabs">
          <button className="filter-tab active">All</button>
          <button className="filter-tab">DeFi</button>
          <button className="filter-tab">Analysis</button>
          <button className="filter-tab">Education</button>
        </div>
      </div>

      <div className="cards-grid">
        {tradingStrategies.map(strategy => (
          <div key={strategy.id} className="trading-card">
            <div className="card-image">
              <img src={strategy.image} alt={strategy.title} onError={(e) => handleImageError(e, strategy.id, strategy.category)} />
              <div className="card-overlay">
                <span className="category-badge">{strategy.category}</span>
              </div>
            </div>
            
            <div className="card-content">
              <h3 className="card-title">{strategy.title}</h3>
              <p className="card-subtitle">{strategy.subtitle}</p>
              
              <div className="card-footer">
                <div className="author-info">
                  <span className="author-name">{strategy.author}</span>
                  <span className="read-time">{strategy.readTime}</span>
                </div>
                <button className="read-more-btn">Read More</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Duplicate rows like in your image */}
      <div className="cards-grid">
        {tradingStrategies.map(strategy => (
          <div key={`row2-${strategy.id}`} className="trading-card">
            <div className="card-image">
              <img src={strategy.image} alt={strategy.title} onError={(e) => handleImageError(e, strategy.id, strategy.category)} />
              <div className="card-overlay">
                <span className="category-badge">{strategy.category}</span>
              </div>
            </div>
            
            <div className="card-content">
              <h3 className="card-title">{strategy.title}</h3>
              <p className="card-subtitle">{strategy.subtitle}</p>
              
              <div className="card-footer">
                <div className="author-info">
                  <span className="author-name">{strategy.author}</span>
                  <span className="read-time">{strategy.readTime}</span>
                </div>
                <button className="read-more-btn">Read More</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cards-grid">
        {tradingStrategies.map(strategy => (
          <div key={`row3-${strategy.id}`} className="trading-card">
            <div className="card-image">
              <img src={strategy.image} alt={strategy.title} onError={(e) => handleImageError(e, strategy.id, strategy.category)} />
              <div className="card-overlay">
                <span className="category-badge">{strategy.category}</span>
              </div>
            </div>
            
            <div className="card-content">
              <h3 className="card-title">{strategy.title}</h3>
              <p className="card-subtitle">{strategy.subtitle}</p>
              
              <div className="card-footer">
                <div className="author-info">
                  <span className="author-name">{strategy.author}</span>
                  <span className="read-time">{strategy.readTime}</span>
                </div>
                <button className="read-more-btn">Read More</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TradingCards