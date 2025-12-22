import { configureStore } from '@reduxjs/toolkit';
import userSlice from '@store/slices/user.slice';
import ridesReducer from '@store/slices/ride.slice';
import locationReducer from '@store/slices/location.slice';
import bookingsReducer from '@store/slices/booking.slice';

export const store = configureStore({
  reducer: {
    user: userSlice,
    rides: ridesReducer,
    location: locationReducer,
    bookings: bookingsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
