import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Coordinates } from '@/core/types';

interface LocationState {
  currentLocation: Coordinates | null;
  hasPermission: boolean;
  isTracking: boolean;
}

const initialState: LocationState = {
  currentLocation: null,
  hasPermission: false,
  isTracking: false,
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setLocation: (state, action: PayloadAction<Coordinates>) => {
      state.currentLocation = action.payload;
    },
    setPermission: (state, action: PayloadAction<boolean>) => {
      state.hasPermission = action.payload;
    },
    setTracking: (state, action: PayloadAction<boolean>) => {
      state.isTracking = action.payload;
    },
  },
});

export const { setLocation, setPermission, setTracking } =
  locationSlice.actions;
export default locationSlice.reducer;
