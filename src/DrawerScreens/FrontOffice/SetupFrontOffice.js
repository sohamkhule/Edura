import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SetupFrontOffice = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admission Admission Enquiry</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});

export default SetupFrontOffice; 
