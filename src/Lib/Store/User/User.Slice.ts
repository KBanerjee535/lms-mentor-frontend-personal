import { createSlice } from '@reduxjs/toolkit';

import { appStore } from 'Lib/appStore';
import { AccountResponse, LoginPayload } from 'Page/Auth/Login/login.interface';
import appConfig from 'Lib/appConfig';
import { PermissionsData, UserSliceState } from './user.interface';

const store = appStore.get();

const initialState: UserSliceState = {
  currentUser: store.user,
  privileges: store.privileges
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, { payload }: { payload: LoginPayload }) => {
      console.log('logging in', state.currentUser, payload);
    },
    setUser: (state, { payload }: { payload: AccountResponse | null }) => {
      state.currentUser = payload;
      if (payload) {
        localStorage.setItem(appConfig.storage.user, JSON.stringify(payload));
      } else {
        localStorage.removeItem(appConfig.storage.user);
      }
    },
    setPrivileges: (state, { payload }: { payload: PermissionsData | null }) => {
      state.privileges = payload;
      if (payload) {
        localStorage.setItem(appConfig.storage.privileges, JSON.stringify(payload));
      } else {
        localStorage.removeItem(appConfig.storage.privileges);
      }
    },
    getCurrentUser: () => {
      console.log('initiating load current user');
    },
    getPrivileges: () => {
      console.log('initiating load privileges');
    },
    logout: (state) => {
      state.currentUser = null;
      localStorage.removeItem(appConfig.storage.user);
      localStorage.removeItem(appConfig.storage.token);
      localStorage.removeItem(appConfig.storage.refreshToken);
      localStorage.removeItem(appConfig.storage.privileges);
      localStorage.setItem(appConfig.storage.apiURL, '');
    },
  },
});

// Action creators are generated for each case reducer function
export const userSliceActions = userSlice.actions;

export default userSlice.reducer;
