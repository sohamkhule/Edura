import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HomeWork = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>HomeWork Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffebcd',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});

export default HomeWork;
