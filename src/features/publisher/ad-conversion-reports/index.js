import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    page: 1,
}

export const adConversionReportsSlice = createSlice({
  name: 'adConversionReports',
  initialState,
  reducers: {
    setPage: (state, action) => {
        state.page = action.payload;
    },
  },
})

export const { setPage } = adConversionReportsSlice.actions

export default adConversionReportsSlice.reducer
