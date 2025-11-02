import { configureStore } from '@reduxjs/toolkit'
import userReducer from '../features/user/userSlice'
import { githubApi } from '../services/githubApi'

export const store = configureStore({
  reducer: {
    user: userReducer,
    [githubApi.reducerPath]: githubApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(githubApi.middleware),
})
