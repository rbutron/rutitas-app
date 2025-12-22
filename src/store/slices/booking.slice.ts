import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Booking } from '@/core/types';

interface BookingsState {
  activeBookings: Booking[];
  pendingRequests: Booking[];
  history: Booking[];
}

const initialState: BookingsState = {
  activeBookings: [],
  pendingRequests: [],
  history: [],
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    addBooking: (state, action: PayloadAction<Booking>) => {
      state.pendingRequests.push(action.payload);
    },
    updateBookingStatus: (
      state,
      action: PayloadAction<{ bookingId: string; status: Booking['status'] }>,
    ) => {
      const booking = state.pendingRequests.find(
        (b) => b.id === action.payload.bookingId,
      );
      if (booking) {
        booking.status = action.payload.status;
        booking.updatedAt = new Date();
      }
    },
  },
});

export const { addBooking, updateBookingStatus } = bookingsSlice.actions;
export default bookingsSlice.reducer;
