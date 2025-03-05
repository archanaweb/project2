import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    page: 1,
    offerDetails: {},
    offerDetailModal: false,
}

const offersSlice = createSlice({
    name: 'offers',
    initialState,
    reducers: {
        setPage: (state, action) => {
            state.page = action.payload;
        },
        setOfferDetails: (state, action) => {
            state.offerDetails = action.payload;
        },
        handleOfferDetailModal: (state, action) => {
            state.offerDetailModal = action.payload
        }
    }
});

export const { setPage, setOfferDetails, handleOfferDetailModal } = offersSlice.actions

export default offersSlice.reducer;