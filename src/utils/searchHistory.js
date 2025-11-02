const SEARCH_HISTORY_KEY = 'github_search_history'
const MAX_HISTORY = 5

export const getSearchHistory = () => {
  try {
    const history = localStorage.getItem(SEARCH_HISTORY_KEY)
    return history ? JSON.parse(history) : []
  } catch (error) {
    return []
  }
}

export const addToSearchHistory = (username) => {
  if (!username || username.trim() === '') return
  
  const history = getSearchHistory()
  const trimmedUsername = username.trim().toLowerCase()
  
  // Remove if already exists
  const filteredHistory = history.filter(item => item.toLowerCase() !== trimmedUsername)
  
  // Add to beginning
  const newHistory = [trimmedUsername, ...filteredHistory].slice(0, MAX_HISTORY)
  
  try {
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(newHistory))
  } catch (error) {
    console.error('Failed to save search history:', error)
  }
}

export const clearSearchHistory = () => {
  try {
    localStorage.removeItem(SEARCH_HISTORY_KEY)
  } catch (error) {
    console.error('Failed to clear search history:', error)
  }
}