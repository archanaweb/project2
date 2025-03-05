import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  scrollToId: null,
}

export const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    setScrollToId: (state, action) => {
      state.scrollToId = action.payload;
    },
  },
})

// Action creators are generated for each case reducer function
export const { setScrollToId } = commonSlice.actions

export default commonSlice.reducer
