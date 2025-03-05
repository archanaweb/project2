import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    page: 1,
}

export const conversionReportsSlice = createSlice({
  name: 'conversionReports',
  initialState,
  reducers: {
    setPage: (state, action) => {
        state.page = action.payload;
    },
  },
})

export const { setPage } = conversionReportsSlice.actions

export default conversionReportsSlice.reducer
