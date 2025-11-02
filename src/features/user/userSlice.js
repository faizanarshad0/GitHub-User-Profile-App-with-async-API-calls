import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (username, thunkAPI) => {
    try {
      const response = await axios.get(`https://api.github.com/users/${username}`)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Error fetching user')
    }
  }
)

const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearUser(state) {
      state.user = null
      state.error = null
      state.loading = false
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Failed'
      })
  },
})

export const { clearUser } = userSlice.actions
export default userSlice.reducer
