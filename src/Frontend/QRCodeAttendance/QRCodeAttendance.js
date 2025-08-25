import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const QRCodeAttendance = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>QR Code Attendance Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5fffa',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});

export default QRCodeAttendance;
