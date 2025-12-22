// src/services/RideService.ts
import { RideOffer, Booking, Route, Schedule } from '@/core/types';
import { BehaviorSubject } from 'rxjs';

export interface CreateRideData {
  availableSeats: number;
  route: Route;
  schedule: Schedule;
  price?: number;
}

export interface RideFilters {
  maxDistance: number;
  availableSeats: number;
  timeRange: 'morning' | 'afternoon';
}

export class RideService {
  private static ridesSubject = new BehaviorSubject<RideOffer[]>([]);
  private static mockRides: RideOffer[] = [
    {
      id: '1',
      driverId: 'driver1',
      driver: {
        id: 'driver1',
        areaCode: '57',
        typeId: 'CC',
        lastname: 'Perez',
        name: 'Ernesto',
        email: 'ernesto@email.com',
        phone: '3004567890',
        role: 'driver',
        children: [
          {
            id: 'child1',
            typeId: 'TI',
            lastName: 'García',
            name: 'Carlos',
            age: 8,
            school: 'Colegio ABC',
            grade: '3rd',
          },
        ],
        isOnline: true,
      },
      availableSeats: 3,
      route: {
        id: 'route1',
        name: 'Zona Norte a Colegio ABC',
        start: {
          coordinates: { latitude: 19.4326, longitude: -99.1332 },
          address: 'Av. Principal 123, Zona Norte',
          name: 'Punto de encuentro Norte',
        },
        end: {
          coordinates: { latitude: 19.4345, longitude: -99.1356 },
          address: 'Colegio ABC, Centro',
          name: 'Colegio ABC',
        },
        waypoints: [],
        estimatedDuration: 20,
        distance: 5.2,
      },
      schedule: {
        days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
        time: '07:30',
        isRecurring: true,
      },
      currentLocation: { latitude: 19.4326, longitude: -99.1332 },
      status: 'active',
      price: 45,
    },
  ];

  static get rides$() {
    return this.ridesSubject.asObservable();
  }

  static async initialize() {
    // Simular carga inicial de datos
    await new Promise((resolve) => setTimeout(resolve, 1000));
    this.ridesSubject.next(this.mockRides);
  }

  static async findNearbyRides(filters: RideFilters): Promise<RideOffer[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return this.mockRides.filter(
      (ride) =>
        ride.availableSeats >= filters.availableSeats &&
        ride.status === 'active',
    );
  }

  static async createRideOffer(rideData: CreateRideData): Promise<RideOffer> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newRide: RideOffer = {
      id: Math.random().toString(36).substr(2, 9),
      driverId: 'current-user',
      driver: {
        id: 'current-user',
        typeId: 'CC',
        areaCode: '57',
        name: 'Usuario',
        lastname: 'Actual',
        phone: '3004567890',
        email: 'current@email.com',
        role: 'driver',
        children: [],
        isOnline: true,
      },
      ...rideData,
      currentLocation: { latitude: 19.4326, longitude: -99.1332 },
      status: 'active',
    };

    this.mockRides.push(newRide);
    this.ridesSubject.next([...this.mockRides]);
    return newRide;
  }

  static async requestBooking(
    rideOfferId: string,
    childId: string,
  ): Promise<Booking> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    return {
      id: Math.random().toString(36).substr(2, 9),
      rideOfferId,
      parentId: 'current-user',
      childId,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
}
