import React from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useRideViewModel } from '@viewmodels/useRideViewModel';

export const DriverListScreen: React.FC = () => {
  const { currentUser } = useSelector((state: RootState) => state.user);
  const { availableRides, isLoading, requestRide, refreshRides } =
    useRideViewModel();

  const handleRequestRide = async (rideId: string) => {
    if (!currentUser?.children.length) {
      alert('Primero debe registrar un niño en su perfil');
      return;
    }

    const success = await requestRide(rideId, currentUser.children[0].id);
    if (success) {
      alert('¡Solicitud de viaje enviada!');
    } else {
      alert('Error al enviar la solicitud');
    }
  };

  if (isLoading && availableRides.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text style={styles.loadingText}>
          Buscando conductores disponibles...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Conductores Disponibles</Text>
        <Text style={styles.subtitle}>
          {availableRides.length} rutas encontradas
        </Text>
      </View>

      <FlatList
        data={availableRides}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.rideCard}>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>{item.driver.name}</Text>
              <Text style={styles.rideDetails}>
                {item.route.name} • {item.availableSeats} asientos disponibles
              </Text>
              <Text style={styles.ridePrice}>
                ${item.price} • {item.schedule.time}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.requestButton}
              onPress={() => handleRequestRide(item.id)}
            >
              <Text style={styles.requestButtonText}>Solicitar</Text>
            </TouchableOpacity>
          </View>
        )}
        refreshing={isLoading}
        onRefresh={refreshRides}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  listContent: {
    padding: 16,
  },
  rideCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  rideDetails: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
  },
  ridePrice: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '500',
  },
  requestButton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  requestButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  loadingText: {
    marginTop: 16,
    color: '#64748b',
    fontSize: 16,
  },
});
