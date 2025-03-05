import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    page: 1,
}

export const reversalReportsSlice = createSlice({
  name: 'reversalReports',
  initialState,
  reducers: {
    setPage: (state, action) => {
        state.page = action.payload;
    },
  },
})

export const { setPage } = reversalReportsSlice.actions

export default reversalReportsSlice.reducer
