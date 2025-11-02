import React from 'react'
import UserThunk from './components/UserThunk'
import UserRTKQuery from './components/UserRTKQuery'
import { ThemeProvider, useTheme } from './context/ThemeContext'

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme()
  
  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {isDark ? '☀️' : '🌙'}
    </button>
  )
}

const AppContent = () => {
  return (
    <>
      <ThemeToggle />
      <div style={{ 
        maxWidth: 1000, 
        margin: '32px auto', 
        padding: '24px',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <h1 style={{ 
          textAlign: 'center', 
          color: '#2c3e50', 
          fontSize: '32px',
          fontWeight: '700',
          marginBottom: '8px'
        }}>GitHub Profile Search</h1>
        <p style={{ 
          textAlign: 'center', 
          color: '#7f8c8d', 
          fontSize: '16px',
          marginBottom: '32px'
        }}>Search for GitHub users using Redux Thunk and RTK Query</p>
        <UserThunk />
        <hr style={{ 
          margin: '32px 0', 
          border: 'none', 
          height: '1px', 
          background: 'linear-gradient(90deg, transparent, #e1e8ed, transparent)' 
        }} />
        <UserRTKQuery />
      </div>
    </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
