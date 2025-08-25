import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MultiBranch() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Multi Branch</Text>
      <Text style={styles.subtitle}>Manage and switch between branches.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginTop: 10,
  },
});
