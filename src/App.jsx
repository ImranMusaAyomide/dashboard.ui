import { useState } from 'react'
import './App.css'
import Aside from './Aside'
import Dashboard from './Dashboard'

function App() {
  const [activeSection, setActiveSection] = useState('dashboard')

  return (
    <div className="app">
      <Aside 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />
      <main className="main-content">
        <Dashboard />
      </main>
    </div>
  )
}

export default App