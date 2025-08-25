


import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';

const Sections = () => {
  const [sectionName, setSectionName] = useState('');
  const [sections, setSections] = useState([]);

  // GET sections from this URL
  const FETCH_URL = 'https://api.rademo.in//section/section';

  // POST new section to this URL
  const ADD_SECTION_URL = 'https://api.rademo.in//section/addsection';

  useEffect(() => {
    fetchSections();
  }, []);

  // Fetch sections from backend
  const fetchSections = async () => {
    try {
      const response = await fetch(FETCH_URL); // GET request
      const data = await response.json();
      setSections(data);
    } catch (error) {
      console.error('Error fetching sections:', error);
      Alert.alert('Error', 'Failed to fetch sections.');
    }
  };

  // Save section to backend (POST to /addsection)
  const saveSection = async () => {
    if (sectionName.trim() === '') {
      Alert.alert('Validation Error', 'Please enter a section name.');
      return;
    }

    try {
      const response = await fetch(ADD_SECTION_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // Make sure backend expects 'Section' key
        body: JSON.stringify({ Section: sectionName }),
      });

      if (response.ok) {
        Alert.alert('Success', 'Section added successfully!');
        setSectionName('');
        fetchSections(); // Refresh the list after adding
      } else {
        const errorText = await response.text();
        console.error('Backend error:', errorText);
        Alert.alert('Error', 'Failed to add section.');
      }
    } catch (error) {
      console.error('Error saving section:', error);
      Alert.alert('Error', 'Something went wrong.');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.sectionItem}>
      <Text style={styles.sectionText}>{item.Section}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Section</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Section Name"
        value={sectionName}
        onChangeText={setSectionName}
      />
      <Button title="Save" onPress={saveSection} />

      <Text style={styles.listTitle}>Section List</Text>
      <FlatList
        data={sections}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No sections found.</Text>}
      />
    </View>
  );
};

export default Sections;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F9F9F9',
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#FFF',
  },
  sectionItem: {
    padding: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderColor: '#EEE',
    borderRadius: 4,
    marginBottom: 6,
  },
  sectionText: {
    fontSize: 16,
  },
});
 