import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedApp: null,
    isAppDropdownOpen: false
}

const appChangerSlice = createSlice({
    name: 'appChanger',
    initialState,
    reducers: {
        setIsAppDropdownOpen: (state, action) => {
            state.isAppDropdownOpen = action.payload;
        },
        setSelectedApp: (state, action) => {
            state.selectedApp = action.payload;
        }
    }
});

export const { setIsAppDropdownOpen, setSelectedApp } = appChangerSlice.actions;

export default appChangerSlice.reducer;