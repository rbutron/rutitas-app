import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import {
  RideService,
  CreateRideData,
  RideFilters,
} from '@/services/ride.service';
import {
  setAvailableRides,
  setMyRides,
  setLoading,
  setError,
} from '@/store/slices/ride.slice';
import { Subscription } from 'rxjs';

export const useRideViewModel = () => {
  const dispatch = useDispatch();
  const { availableRides, myRides, isLoading } = useSelector(
    (state: RootState) => state.rides,
  );

  const [filters, setFilters] = useState<RideFilters>({
    maxDistance: 10,
    availableSeats: 1,
    timeRange: 'morning',
  });

  useEffect(() => {
    // Suscripción a actualizaciones en tiempo real
    const subscription: Subscription = RideService.rides$.subscribe((rides) => {
      const filteredRides = rides.filter(
        (ride) =>
          ride.availableSeats >= filters.availableSeats &&
          ride.status === 'active',
      );
      dispatch(setAvailableRides(filteredRides));
    });

    loadAvailableRides();

    return () => subscription.unsubscribe();
  }, [filters]);

  const loadAvailableRides = async () => {
    try {
      dispatch(setLoading(true));
      const rides = await RideService.findNearbyRides(filters);
      dispatch(setAvailableRides(rides));
    } catch (err) {
      dispatch(setError('Error al cargar rutas disponibles'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const offerRide = async (rideData: CreateRideData): Promise<boolean> => {
    try {
      dispatch(setLoading(true));
      const newRide = await RideService.createRideOffer(rideData);
      const updatedMyRides = [...myRides, newRide];
      dispatch(setMyRides(updatedMyRides));
      return true;
    } catch (err) {
      dispatch(setError('Error al crear la ruta'));
      return false;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const requestRide = async (
    rideOfferId: string,
    childId: string,
  ): Promise<boolean> => {
    try {
      await RideService.requestBooking(rideOfferId, childId);
      return true;
    } catch (err) {
      dispatch(setError('Error al solicitar el viaje'));
      return false;
    }
  };

  const updateFilters = (newFilters: Partial<RideFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  return {
    availableRides,
    myRides,
    isLoading,
    filters,
    offerRide,
    requestRide,
    updateFilters,
    refreshRides: loadAvailableRides,
  };
};
