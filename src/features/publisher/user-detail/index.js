import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  userData: localStorage.getItem('userData') ? JSON.parse(localStorage.getItem('userData')) : {}, 
  token: localStorage.getItem('token') ?? '', 
}

export const userDataSlice = createSlice({
  name: 'userData',
  initialState,
  reducers: {
    setUserData: (state, action) => {
        localStorage.setItem('userData', JSON.stringify(action.payload));
        state.userData = action.payload;
    },
    setToken: (state, action) => {
        const token = action.payload;
        localStorage.setItem('token', token);
        state.token = token;
    },
    logout: (state) => {
      localStorage.removeItem('token');
      state.token = '';
      localStorage.removeItem('userData');
      state.userData = {};
    }
  },
})

export const { setUserData, setToken, logout } = userDataSlice.actions

export default userDataSlice.reducer
