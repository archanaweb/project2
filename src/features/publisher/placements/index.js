import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    page: 1,
    placementDetail: {},
}

const placementsSlice = createSlice({
    name: 'placements',
    initialState,
    reducers: {
        setPage: (state, action) => {
            state.page = action.payload;
        },
        setPlacementDetail: (state, action) => {
            state.placementDetail = action.payload;
        }
    }
});

export const { setPage, setPlacementDetail } = placementsSlice.actions

export default placementsSlice.reducer;