import { LocationPoint } from '@core/types/location-point';

export interface Route {
  id: string;
  name: string;
  start: LocationPoint;
  end: LocationPoint;
  waypoints: LocationPoint[];
  estimatedDuration: number;
  distance: number;
}
