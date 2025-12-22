import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { LoginScreen } from '@/presentation/screens/LoginScreen';
import { DriverListScreen } from '@/presentation/screens/DriverListScreen';
import { RideOfferScreen } from '@/presentation/screens/RideOfferScreen';
import { RootStackParamList } from '@presentation/types';

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4F46E5',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="DriverList"
          component={DriverListScreen}
          options={{ title: 'Conductores Disponibles' }}
        />
        <Stack.Screen
          name="RideOffer"
          component={RideOfferScreen}
          options={{ title: 'Ofrecer Ruta' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
