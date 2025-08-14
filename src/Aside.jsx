import { useState } from 'react'
import './Aside.css'
import Logo from './assets/logo.svg'
import DashboardIcon from '@mui/icons-material/Dashboard'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'
import InfoIcon from '@mui/icons-material/Info'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import LockIcon from '@mui/icons-material/Lock'
import AssessmentIcon from '@mui/icons-material/Assessment'
import LinkIcon from '@mui/icons-material/Link'
import LanguageIcon from '@mui/icons-material/Language'
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import PersonIcon from '@mui/icons-material/Person'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

const Aside = ({ activeSection, setActiveSection }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuItems = [
    { id: 'dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
    { id: 'portfolio', icon: <AccountBalanceWalletIcon />, label: 'Portfolio' },
    { id: 'info', icon: <InfoIcon />, label: 'Info' },
    { id: 'market', icon: <TrendingUpIcon />, label: 'Market' },
    { id: 'staking', icon: <LockIcon />, label: 'Staking' },
    { id: 'metrics', icon: <AssessmentIcon />, label: 'Metrics' },
    { id: 'onchain', icon: <LinkIcon />, label: 'On Chain' },
    { id: 'crosschain', icon: <LanguageIcon />, label: 'Cross Chain' },
    { id: 'rewards', icon: <CardGiftcardIcon />, label: 'Rewards' },
    { id: 'banking', icon: <AccountBalanceIcon />, label: 'Banking DG' }
  ]

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon"><img src={Logo} alt="" className='original-logo'/>⚡</span>
          {!isCollapsed && <span className="logo-text"></span>}
        </div>
        <button 
          className="collapse-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setActiveSection(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {!isCollapsed && <span className="nav-label">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar"><PersonIcon /></div>
          {!isCollapsed && (
            <div className="user-info">
              <span className="username">Designer User</span>
              <span className="status">Online</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

export default Aside