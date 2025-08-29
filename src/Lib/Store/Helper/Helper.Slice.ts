import { createSlice } from '@reduxjs/toolkit';

export interface HelperSlice {
  redirectUrl: string | null;
  notificationCount: number | null;
}

const initialState: HelperSlice = {
  redirectUrl: null,
  notificationCount: null,
};

export const helperSlice = createSlice({
  name: 'helper',
  initialState,
  reducers: {
    setRedirectUrl: (state, { payload }: { payload: string | null }) => {
      state.redirectUrl = payload;
    },
    getRedirectUrl: () => {
      console.log('getting redirect url');
    },
    setNotificationCount: (state, { payload }: { payload: number | null }) => {
      state.notificationCount = payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const helperSliceActions = helperSlice.actions;

export default helperSlice.reducer;
