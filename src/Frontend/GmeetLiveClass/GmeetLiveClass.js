import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

const GmeetLiveClass = () => {
  const openGoogleMeet = () => {
    const meetLink = 'https://meet.google.com/'; // Replace with your actual Gmeet link
    Linking.openURL(meetLink);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Google Meet Live Class</Text>
      <TouchableOpacity style={styles.button} onPress={openGoogleMeet}>
        <Text style={styles.buttonText}>Join Live Class</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d1e7ff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#4285F4',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default GmeetLiveClass;
/////////////////////////......................................................................./////////////////////////////////////////////////////////////////////////////////////////////////////////////////