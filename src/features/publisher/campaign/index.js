import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    campaignDetail: {},
}

export const campaignSlice = createSlice({
  name: 'campaign',
  initialState,
  reducers: {
    setCampaignDetail: (state, action) => {
        state.campaignDetail = action.payload;
    },
  },
})

export const { setCampaignDetail } = campaignSlice.actions

export default campaignSlice.reducer
