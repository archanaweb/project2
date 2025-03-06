import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isSidebarSmall: false,
    isMobileSidebar: false,
    pageTitle: 'Dashboard',
}
const adminCommonSlice = createSlice({
    name: 'adminCommon',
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
    }
});

export const { setIsSidebarSmall, setIsMobileSidebar, setPageTitle } = adminCommonSlice.actions;

export default adminCommonSlice.reducer;