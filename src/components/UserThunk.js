import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUser, clearUser } from '../features/user/userSlice'
import { getSearchHistory, addToSearchHistory } from '../utils/searchHistory'

const UserThunk = () => {
  const [username, setUsername] = useState('')
  const [searchHistory, setSearchHistory] = useState([])
  const dispatch = useDispatch()
  const { user, loading, error } = useSelector((state) => state.user)

  useEffect(() => {
    setSearchHistory(getSearchHistory())
  }, [])

  const handleSearch = (searchUsername = username) => {
    const trimmedUsername = searchUsername.trim()
    if (trimmedUsername) {
      dispatch(fetchUser(trimmedUsername))
      addToSearchHistory(trimmedUsername)
      setSearchHistory(getSearchHistory())
      if (searchUsername === username) {
        setUsername('')
      }
    }
  }

  const handleClear = () => {
    setUsername('')
    dispatch(clearUser())
  }

  const handleHistoryClick = (historyUsername) => {
    setUsername(historyUsername)
    handleSearch(historyUsername)
  }

  const handleRetry = () => {
    if (username.trim()) {
      handleSearch()
    }
  }

  const renderError = () => {
    if (!error) return null
    
    const isNotFound = error.includes('404') || error.includes('not found')
    const isNetworkError = error.includes('Network Error') || error.includes('fetch')
    
    return (
      <div className="error-container">
        <div className="error-icon">
          {isNotFound ? '👤❌' : isNetworkError ? '🌐❌' : '⚠️'}
        </div>
        <div style={{ 
          color: '#e74c3c', 
          background: '#ffeaea',
          padding: '16px',
          borderRadius: '12px',
          border: '1px solid #f5c6cb'
        }}>
          <strong>
            {isNotFound ? 'User Not Found' : isNetworkError ? 'Network Error' : 'Something went wrong'}
          </strong>
          <p style={{ margin: '8px 0', fontSize: '14px' }}>
            {error}
          </p>
          <button 
            onClick={handleRetry} 
            className="retry-button"
            style={{ 
              background: '#e74c3c',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            🔄 Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ 
      border: '1px solid rgba(255, 255, 255, 0.2)', 
      padding: 24, 
      marginBottom: 24, 
      background: 'rgba(255, 255, 255, 0.9)',
      borderRadius: '16px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      backdropFilter: 'blur(10px)'
    }}>
      <h3 style={{ 
        color: '#2c3e50', 
        fontSize: '20px', 
        fontWeight: '600',
        marginBottom: '16px'
      }}>Redux Thunk – GitHub User Search</h3>

      {/* Search History */}
      {searchHistory.length > 0 && (
        <div className="search-history">
          <h4>Recent Searches:</h4>
          <div className="history-items">
            {searchHistory.map((item, index) => (
              <span 
                key={index} 
                className="history-item"
                onClick={() => handleHistoryClick(item)}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginBottom: 20, display: 'flex', gap: '12px', alignItems: 'center' }}>
        <input
          type="text"
          value={username}
          placeholder="Enter GitHub username (e.g., octocat)"
          onChange={(e) => setUsername(e.target.value)}
          style={{ flex: 1, minWidth: '200px' }}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={() => handleSearch()}>Search</button>
        <button onClick={handleClear} style={{ background: '#e74c3c' }}>Clear</button>
      </div>

      {loading && (
        <div style={{ 
          textAlign: 'center', 
          padding: '20px',
          color: '#667eea',
          fontSize: '16px'
        }}>
          🔍 Searching for user...
        </div>
      )}
      
      {renderError()}

      {user && (
        <div className="user-card">
          <img 
            src={user.avatar_url} 
            alt={user.login} 
            className="profile-image"
            onError={(e) => {
              e.target.src = 'https://github.com/identicons/' + user.login + '.png';
            }}
          />
          <div className="user-info">
            <h4 className="user-name">{user.name || user.login}</h4>
            <p className="user-bio">{user.bio || 'No bio available'}</p>
            
            {/* Enhanced Stats Card */}
            <div className="stats-card">
              <div className="stat-item">
                <span className="stat-number">{user.followers}</span>
                <div className="stat-label">👥 Followers</div>
              </div>
              <div className="stat-item">
                <span className="stat-number">{user.following}</span>
                <div className="stat-label">👤 Following</div>
              </div>
              <div className="stat-item">
                <span className="stat-number">{user.public_repos}</span>
                <div className="stat-label">📚 Repositories</div>
              </div>
            </div>

            {user.location && (
              <p style={{ color: '#7f8c8d', margin: '8px 0' }}>
                📍 {user.location}
              </p>
            )}
            <a href={user.html_url} target="_blank" rel="noreferrer" className="github-link">
              View on GitHub →
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserThunk
