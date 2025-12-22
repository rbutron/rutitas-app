import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const RideOfferScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ofrecer Ruta</Text>
      <Text style={styles.subtitle}>Pantalla en desarrollo...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
  },
});
