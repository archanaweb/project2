import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  tab: 'Continue',
  conituesOffers: [],
  completedOffers: [],
}

export const rewardStatusSlice = createSlice({
  name: 'rewardStatus',
  initialState,
  reducers: {
    setTab: (state, action) => {
      state.tab = action.payload;
    },
    setContinuesOffers: (state, action) => {
      state.conituesOffers = action.payload;
    },
    setCompletedOffers: (state, action) => {
      state.completedOffers = action.payload;
    }
  },
})

// Action creators are generated for each case reducer function
export const { setTab, setContinuesOffers, setCompletedOffers } = rewardStatusSlice.actions

export default rewardStatusSlice.reducer










