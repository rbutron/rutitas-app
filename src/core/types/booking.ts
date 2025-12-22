import { BookingStatus } from '@core/types/global.type';

export interface Booking {
  id: string;
  rideOfferId: string;
  parentId: string;
  childId: string;
  status: BookingStatus;
  pickupTime?: Date;
  createdAt: Date;
  updatedAt: Date;
}
