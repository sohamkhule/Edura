import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import axios from 'axios';

const UploadContentScreen = () => {
  const [contentTitle, setContentTitle] = useState('');
  const [contentType, setContentType] = useState(null);
  const [contentTypes, setContentTypes] = useState([]);
  const [availableFor, setAvailableFor] = useState({
    superAdmin: false,
    student: false,
    allClasses: false,
  });

  const [classes, setClasses] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [sections, setSections] = useState([]);
  const [selectedSectionId, setSelectedSectionId] = useState(null);

  const [uploadDate, setUploadDate] = useState('');
  const [description, setDescription] = useState('');

  const contentList = [
    {
      title: 'abc',
      type: 'Study Material',
      date: '08/14/2023',
      available: 'student',
      class: '1 (Emerald)',
    },
    {
      title: 'Demo',
      type: 'Assignments',
      date: '07/04/2024',
      available: 'student',
      class: '1 (Diamond)',
    },
  ];

  // ✅ Fetch content types
  useEffect(() => {
    const fetchContentTypes = async () => {
      try {
        const response = await axios.get('https://edura.rademo.in/api/content/contentByType/:id');
        const data = response.data;
        const formatted = data.map(item => ({
          label:  item.type,
          value:  item.id,
        }));
        setContentTypes(formatted);
      } catch (error) {
        Alert.alert('Error', 'Failed to load content types.');
        console.error(error);
      }
    };
    fetchContentTypes();
  }, []);

  // ✅ Fetch classes
// ✅ Updated Fetch Classes using same logic as MultiClassStudent.js
useEffect(() => {
  const fetchClasses = async () => {
    try {
      const res = await fetch('https://edura.rademo.in/api/class/class');
      const data = await res.json();
      const formatted = data.map(cls => ({ id: cls.id, name: cls.Class }));
      setClasses(formatted);
    } catch (error) {
      Alert.alert('Error', 'Failed to load classes');
    }
  };
  fetchClasses();
}, []);


  // ✅ Fetch sections for selected class
  useEffect(() => {
    const fetchSections = async () => {
      if (!selectedClassId) return; // Prevent fetch if class ID is not selected
      
      try {
        console.log("Fetching sections for class:", selectedClassId); // Log selected class ID
        const res = await fetch(`https://edura.rademo.in/api/classSections/SectionsByClass/${selectedClassId}`);
        const data = await res.json(); // Ensure you're parsing the JSON response
        console.log("Sections data:", data); // Log fetched data to ensure it's correct
        
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data.map(sec => ({ id: sec.id, name: sec.Section }));
          setSections(formatted);
        } else {
          setSections([]); // If no sections are found, set to empty array
        }
      } catch (error) {
        console.error("Error fetching sections:", error);
        Alert.alert('Error', 'Failed to load sections.');
      }
    };
    fetchSections();
  }, [selectedClassId]);
  

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Content Title:</Text>
      <TextInput
        style={styles.input}
        value={contentTitle}
        onChangeText={setContentTitle}
        placeholder="Enter title"
      />

      <Text style={styles.label}>Content Type:</Text>
      <Dropdown
        style={styles.dropdown}
        data={contentTypes.map(con =>({label:con.type,value:con.id}))}
        labelField="label"
        valueField="value"
        value={contentType}
        onChange={item => setContentType(item.value)}
        placeholder="Select content type"
      />

      <Text style={styles.label}>Select Class:</Text>
      <Dropdown
  style={styles.dropdown}
  data={classes.map(cls => ({ label: cls.name, value: cls.id }))}
  labelField="label"
  valueField="value"
  value={selectedClassId}
  onChange={item => {
    setSelectedClassId(item.value);
    setSelectedSectionId(null);
  }}
  placeholder="Select class"
/>

      

      <Text style={styles.label}>Select Section:</Text>
      <Dropdown
        style={styles.dropdown}
        data={sections.map(sec => ({ label: sec.name, value: sec.id }))}
        labelField="label"
        valueField="value"
        value={selectedSectionId}
        onChange={item => setSelectedSectionId(item.value)}
        placeholder="Select section"
      />

      <Text style={styles.label}>Upload Date:</Text>
      <TextInput
        style={styles.input}
        value={uploadDate}
        onChangeText={setUploadDate}
        placeholder="MM/DD/YYYY"
      />

      <Text style={styles.label}>Description:</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        value={description}
        onChangeText={setDescription}
        placeholder="Enter description"
        multiline
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Upload Content</Text>
      </TouchableOpacity>

      <Text style={styles.listTitle}>Uploaded Content</Text>
      <FlatList
        data={contentList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text>{item.title}</Text>
            <Text>{item.type}</Text>
            <Text>{item.date}</Text>
            <Text>{item.class}</Text>
            <Text>{item.available}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { marginTop: 10, fontWeight: 'bold' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginTop: 5,
    borderRadius: 5,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 5,
  },
  button: {
    backgroundColor: '#2e86de',
    padding: 12,
    marginTop: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  listTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 30 },
  listItem: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    marginTop: 8,
    borderRadius: 6,
  },
});

export default UploadContentScreen;




