import { RideOfferStatus } from '@core/types/global.type';
import { Coordinates } from '@core/types/coordinates';
import { Route } from '@core/types/route';
import { User } from '@core/types/user';
import { Vehicle } from '@core/types/vehicule';
import { Schedule } from '@core/types/schedule';

export interface RideOffer {
  id: string;
  driverId: string;
  driver: User;
  availableSeats: number;
  route: Route;
  schedule: Schedule;
  currentLocation: Coordinates;
  status: RideOfferStatus;
  price?: number;
  vehicle?: Vehicle;
}
