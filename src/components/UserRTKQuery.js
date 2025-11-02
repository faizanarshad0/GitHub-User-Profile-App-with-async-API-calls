import React, { useState, useEffect } from 'react'
import { useGetUserByUsernameQuery, useGetUserReposQuery } from '../services/githubApi'
import { getSearchHistory, addToSearchHistory } from '../utils/searchHistory'

const UserRTKQuery = () => {
  const [username, setUsername] = useState('')
  const [submitted, setSubmitted] = useState('')
  const [searchHistory, setSearchHistory] = useState([])

  const { data, error, isLoading, isFetching, refetch } = useGetUserByUsernameQuery(submitted, {
    skip: !submitted,
  })

  const { data: repos, isLoading: reposLoading } = useGetUserReposQuery(submitted, {
    skip: !submitted || !data,
  })

  useEffect(() => {
    setSearchHistory(getSearchHistory())
  }, [])

  const handleSearch = (searchUsername = username) => {
    const trimmedUsername = searchUsername.trim()
    if (trimmedUsername) {
      setSubmitted(trimmedUsername)
      addToSearchHistory(trimmedUsername)
      setSearchHistory(getSearchHistory())
      if (searchUsername === username) {
        setUsername('')
      }
    }
  }

  const handleRefetch = () => {
    if (submitted) refetch()
  }

  const handleHistoryClick = (historyUsername) => {
    setUsername(historyUsername)
    handleSearch(historyUsername)
  }

  const renderError = () => {
    if (!error) return null
    
    const isNetworkError = error.status === 'FETCH_ERROR'
    const isNotFound = error.status === 404
    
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
            {isNotFound 
              ? `The user "${submitted}" doesn't exist on GitHub.`
              : isNetworkError 
              ? 'Please check your internet connection.'
              : 'An unexpected error occurred.'
            }
          </p>
          <button 
            onClick={handleRefetch} 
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
      }}>RTK Query – GitHub User Search (Cached)</h3>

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
          placeholder="Enter GitHub username (e.g., torvalds)"
          onChange={(e) => setUsername(e.target.value)}
          style={{ flex: 1, minWidth: '200px' }}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={() => handleSearch()}>Search</button>
        <button onClick={handleRefetch} style={{ background: '#f39c12' }}>Refetch</button>
      </div>

      {(isLoading || isFetching) && (
        <div style={{ 
          textAlign: 'center', 
          padding: '20px',
          color: '#667eea',
          fontSize: '16px'
        }}>
          {isFetching ? '🔄 Refetching data...' : '🔍 Loading user data...'}
        </div>
      )}
      
      {renderError()}

      {data && (
        <>
          <div className="user-card">
            <img 
              src={data.avatar_url} 
              alt={data.login} 
              className="profile-image"
              onError={(e) => {
                e.target.src = 'https://github.com/identicons/' + data.login + '.png';
              }}
            />
            <div className="user-info">
              <h4 className="user-name">{data.name || data.login}</h4>
              <p className="user-bio">{data.bio || 'No bio available'}</p>
              
              {/* Enhanced Stats Card */}
              <div className="stats-card">
                <div className="stat-item">
                  <span className="stat-number">{data.followers}</span>
                  <div className="stat-label">👥 Followers</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{data.following}</span>
                  <div className="stat-label">👤 Following</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{data.public_repos}</span>
                  <div className="stat-label">📚 Repositories</div>
                </div>
              </div>

              {data.location && (
                <p style={{ color: '#7f8c8d', margin: '8px 0' }}>
                  📍 {data.location}
                </p>
              )}
              <a href={data.html_url} target="_blank" rel="noreferrer" className="github-link">
                View on GitHub →
              </a>
            </div>
          </div>

          {/* Top Repositories */}
          {repos && repos.length > 0 && (
            <div className="repos-section">
              <h4 style={{ margin: '0 0 16px 0', color: '#2c3e50' }}>
                🌟 Top Repositories
              </h4>
              {reposLoading ? (
                <p>Loading repositories...</p>
              ) : (
                repos.slice(0, 5).map((repo) => (
                  <div key={repo.id} className="repo-item">
                    <div className="repo-info">
                      <h5>
                        <a href={repo.html_url} target="_blank" rel="noreferrer">
                          {repo.name}
                        </a>
                      </h5>
                      <div className="repo-meta">
                        {repo.description || 'No description available'}
                      </div>
                    </div>
                    <div className="repo-stats">
                      <span>⭐ {repo.stargazers_count}</span>
                      <span>🍴 {repo.forks_count}</span>
                      {repo.language && (
                        <span style={{ 
                          background: '#667eea', 
                          color: 'white', 
                          padding: '2px 8px', 
                          borderRadius: '12px',
                          fontSize: '10px'
                        }}>
                          {repo.language}
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default UserRTKQuery
