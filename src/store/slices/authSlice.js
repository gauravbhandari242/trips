import { createSlice } from '@reduxjs/toolkit';

const initialAdminToken = localStorage.getItem('adminToken') || '';
const initialAdminUser = JSON.parse(localStorage.getItem('adminUser') || 'null');
const initialUserToken = localStorage.getItem('userToken') || '';
const initialCurrentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    adminToken: initialAdminToken,
    adminUser: initialAdminUser,
    userToken: initialUserToken,
    currentUser: initialCurrentUser,
  },
  reducers: {
    setAdminAuth: (state, action) => {
      const { token, user } = action.payload;
      state.adminToken = token;
      state.adminUser = user;
      localStorage.setItem('adminToken', token);
      localStorage.setItem('adminUser', JSON.stringify(user));
    },
    clearAdminAuth: (state) => {
      state.adminToken = '';
      state.adminUser = null;
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
    },
    setUserAuth: (state, action) => {
      const { token, user } = action.payload;
      state.userToken = token;
      state.currentUser = user;
      localStorage.setItem('userToken', token);
      localStorage.setItem('currentUser', JSON.stringify(user));
    },
    clearUserAuth: (state) => {
      state.userToken = '';
      state.currentUser = null;
      localStorage.removeItem('userToken');
      localStorage.removeItem('currentUser');
    },
  },
});

export const { setAdminAuth, clearAdminAuth, setUserAuth, clearUserAuth } = authSlice.actions;
export default authSlice.reducer;
