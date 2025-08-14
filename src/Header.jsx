import { useState } from 'react'
import './Header.css'

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="page-title">Block AI Trading Live</h1>
        <div className="breadcrumb">
          <span>Dashboard</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search traders, strategies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>
      </div>

      <div className="header-right">
        <div className="header-actions">
          <button className="action-btn">
            <span className="notification-badge">3</span>
            🔔
          </button>
          <button className="action-btn">⚙️</button>
          <div className="user-menu">
            <div className="user-avatar">
              <img src="/api/placeholder/32/32" alt="User" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header