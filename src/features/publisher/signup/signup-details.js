import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    userDetails: {},
    isPublisherRegister: false
}

export const signupSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
    setUserDetails: (state, action) => {
        state.userDetails = action.payload;
    },
    setPublisherRegister: (state, action) => {
        state.isPublisherRegister = action.payload;
    },
  },
})

// Action creators are generated for each case reducer function
export const { setUserDetails, setPublisherRegister } = signupSlice.actions

export default signupSlice.reducer
