import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Examinations = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Examinations Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e6e6fa',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});

export default Examinations;
