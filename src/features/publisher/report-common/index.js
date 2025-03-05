import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    page: 1,
    responseData: {},
    reports: [],
}

export const reportCommonSlice = createSlice({
  name: 'reportCommon',
  initialState,
  reducers: {
    setPage: (state, action) => {
        state.page = action.payload;
    },
    
    setResponseData: (state, action) => {
        state.responseData = action.payload;
    },

    setReports: (state, action) => {
        state.reports = action.payload;
    },

  },
})

export const { setPage, setResponseData, setReports } = reportCommonSlice.actions

export default reportCommonSlice.reducer
