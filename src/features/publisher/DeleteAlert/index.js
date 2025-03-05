import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    idToDelete: '',
}

const deleteAlertSlice = createSlice({
    name: 'DeleteAlert',
    initialState,
    reducers: {
        setIdToDelete: (state, action) => {
            state.idToDelete = action.payload;
        }
    }
});

export const { setIdToDelete } = deleteAlertSlice.actions

export default deleteAlertSlice.reducer;