import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    page: 1,
}

export const dailyReportsSlice = createSlice({
  name: 'dailyReports',
  initialState,
  reducers: {
    setPage: (state, action) => {
        state.page = action.payload;
    }
  },
})

export const { setPage } = dailyReportsSlice.actions

export default dailyReportsSlice.reducer
