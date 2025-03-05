import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    page: 1,
}

export const postbackReportsSlice = createSlice({
  name: 'postbackReports',
  initialState,
  reducers: {
    setPage: (state, action) => {
        state.page = action.payload;
    },
  },
})

export const { setPage } = postbackReportsSlice.actions

export default postbackReportsSlice.reducer
