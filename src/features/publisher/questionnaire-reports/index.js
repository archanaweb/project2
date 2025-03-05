import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    page: 1,
}

export const questionnaireReportsSlice = createSlice({
  name: 'questionnaireReports',
  initialState,
  reducers: {
    setPage: (state, action) => {
        state.page = action.payload;
    },
  },
})

export const { setPage } = questionnaireReportsSlice.actions

export default questionnaireReportsSlice.reducer
