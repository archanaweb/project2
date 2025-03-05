import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    page: 1,
}

export const clickReportsSlice = createSlice({
  name: 'clickReports',
  initialState,
  reducers: {
    setPage: (state, action) => {
        state.page = action.payload;
    },
  },
})

export const { setPage } = clickReportsSlice.actions

export default clickReportsSlice.reducer
