import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  adminUserData: localStorage.getItem('adminUserData') ? JSON.parse(localStorage.getItem('adminUserData')) : {}, 
  adminToken: localStorage.getItem('adminToken') ?? '', 
}

export const adminUserDataSlice = createSlice({
  name: 'adminUserData',
  initialState,
  reducers: {
    setAdminUserData: (state, action) => {
        localStorage.setItem('adminUserData', JSON.stringify(action.payload));
        state.adminUserData = action.payload;
    },
    setAdminToken: (state, action) => {
        const token = action.payload;
        localStorage.setItem('adminToken', token);
        state.adminToken = token;
    },
    logout: (state) => {
      localStorage.removeItem('adminToken');
      state.adminToken = '';
      localStorage.removeItem('adminUserData');
      state.adminUserData = {};
    }
  },
})

export const { setAdminUserData, setAdminToken, logout } = adminUserDataSlice.actions

export default adminUserDataSlice.reducer
