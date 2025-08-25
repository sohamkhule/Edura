import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Academics = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Academics Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafad2',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});

export default Academics;
