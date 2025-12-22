import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import { store } from '@/store';
import { AppNavigator } from '@/presentation/navigation/AppNavigator';
import { LocationService } from '@/services/location.service';
import { RideService } from '@/services/ride.service';

export default function App() {
  useEffect(() => {
    const initializeApp = async () => {
      try {
        await LocationService.initialize();
        await RideService.initialize();
      } catch (error) {
        console.warn('Error initializing app:', error);
      }
    };

    initializeApp();
  }, []);

  return (
    <Provider store={store}>
      <StatusBar style="light" backgroundColor="#4F46E5" />
      <AppNavigator />
    </Provider>
  );
}
