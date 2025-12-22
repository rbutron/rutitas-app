import * as Location from 'expo-location';
import { Coordinates } from '@/core/types';
import { BehaviorSubject } from 'rxjs';

export class LocationService {
  private static locationSubject = new BehaviorSubject<Coordinates | null>(
    null,
  );
  private static watchSubscription: Location.LocationSubscription | null = null;

  static get location$() {
    return this.locationSubject.asObservable();
  }

  static async initialize(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        return false;
      }

      const location = await Location.getCurrentPositionAsync({});
      this.locationSubject.next({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      return true;
    } catch (error) {
      console.error('Error initializing location:', error);
      return false;
    }
  }

  static async startRealTimeTracking() {
    this.watchSubscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        distanceInterval: 10, // metros
        timeInterval: 5000, // milisegundos
      },
      (location) => {
        this.locationSubject.next({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      },
    );
  }

  static stopRealTimeTracking() {
    if (this.watchSubscription) {
      this.watchSubscription.remove();
    }
  }
}
