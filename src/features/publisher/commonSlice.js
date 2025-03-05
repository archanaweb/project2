import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    isSidebarSmall: false,
    isMobileSidebar: false,
    pageTitle: 'Dashboard',
}

export const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    setIsSidebarSmall: (state, action) => {
        state.isSidebarSmall = action.payload;
    },
    setIsMobileSidebar: (state, action) => {
        state.isMobileSidebar = action.payload;
    },
    setPageTitle: (state, action) => {
        state.pageTitle = action.payload;
    },
  },
})

// Action creators are generated for each case reducer function
export const { setIsSidebarSmall, setIsMobileSidebar, setPageTitle } = commonSlice.actions

export default commonSlice.reducer
