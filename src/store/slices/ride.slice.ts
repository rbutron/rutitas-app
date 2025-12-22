import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RideOffer, Coordinates } from '@/core/types';

interface RidesState {
  availableRides: RideOffer[];
  myRides: RideOffer[];
  isLoading: boolean;
  error: string | null;
}

const initialState: RidesState = {
  availableRides: [],
  myRides: [],
  isLoading: false,
  error: null,
};

const ridesSlice = createSlice({
  name: 'rides',
  initialState,
  reducers: {
    setAvailableRides: (state, action: PayloadAction<RideOffer[]>) => {
      state.availableRides = action.payload;
    },
    setMyRides: (state, action: PayloadAction<RideOffer[]>) => {
      state.myRides = action.payload;
    },
    updateRideLocation: (
      state,
      action: PayloadAction<{ rideId: string; location: Coordinates }>,
    ) => {
      const ride = state.availableRides.find(
        (r) => r.id === action.payload.rideId,
      );
      if (ride) {
        ride.currentLocation = action.payload.location;
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setAvailableRides,
  setMyRides,
  updateRideLocation,
  setLoading,
  setError,
} = ridesSlice.actions;
export default ridesSlice.reducer;
