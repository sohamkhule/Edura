// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, TextInput, Button, FlatList, Alert, StyleSheet, TouchableOpacity, ScrollView
// } from 'react-native';

// const Class = () => {
//   const [className, setClassName] = useState('');
//   const [sections, setSections] = useState([]);
//   const [selectedSections, setSelectedSections] = useState([]);
//   const [classList, setClassList] = useState([]);

//   const SECTION_API = 'http://10.0.2.2:3000/section/section';
//   const ADD_CLASS_API = 'http://localhost:3000/class/addClass';
//   const FETCH_CLASSES_API = 'http://localhost:3000/classSections/createClassSection';

//   useEffect(() => {
//     fetchSections();
//     fetchClassList();
//   }, []);

//   // Fetch sections from backend
//   const fetchSections = async () => {
//     try {
//       const response = await fetch(SECTION_API);
//       const data = await response.json();
//       setSections(data);
//     } catch (error) {
//       console.error('Fetch Sections Error:', error);
//       Alert.alert('Error', 'Unable to fetch sections.');
//     }
//   };

//   // Fetch existing class list
//   const fetchClassList = async () => {
//     try {
//       const response = await fetch(FETCH_CLASSES_API);
//       const data = await response.json();
//       setClassList(data);
//     } catch (error) {
//       console.error('Fetch Class List Error:', error);
//       Alert.alert('Error', 'Unable to fetch classes.');
//     }
//   };

//   // Handle section selection
//   const toggleSection = (sectionName) => {
//     setSelectedSections((prev) =>
//       prev.includes(sectionName)
//         ? prev.filter((s) => s !== sectionName)
//         : [...prev, sectionName]
//     );
//   };

//   // Save class with selected sections
//   const saveClass = async () => {
//     if (!className.trim()) {
//       Alert.alert('Validation Error', 'Class name is required.');
//       return;
//     }
//     if (selectedSections.length === 0) {
//       Alert.alert('Validation Error', 'Please select at least one section.');
//       return;
//     }

//     try {
//       const response = await fetch(ADD_CLASS_API, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           className,
//           sections: selectedSections,
//         }),
//       });

//       if (response.ok) {
//         Alert.alert('Success', 'Class added successfully.');
//         setClassName('');
//         setSelectedSections([]);
//         fetchClassList();
//       } else {
//         Alert.alert('Error', 'Failed to add class.');
//       }
//     } catch (error) {
//       console.error('Add Class Error:', error);
//       Alert.alert('Error', 'Something went wrong.');
//     }
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>Add Class</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter Class Name"
//         value={className}
//         onChangeText={setClassName}
//       />

//       <Text style={styles.subTitle}>Select Sections</Text>
//       {sections.map((section, index) => (
//         <TouchableOpacity
//           key={index}
//           style={styles.checkboxContainer}
//           onPress={() => toggleSection(data.section)}
//         >
//           <View style={styles.checkbox}>
//             {selectedSections.includes(data.section) && <View style={styles.checkedBox} />}
//           </View>
//           <Text style={styles.checkboxLabel}>{data.section}</Text>
//         </TouchableOpacity>
//       ))}

//       <Button title="Save" onPress={saveClass} />

//       <Text style={styles.listTitle}>Class List</Text>
//       <FlatList
//         data={classList}
//         keyExtractor={(item, index) => index.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.classItem}>
//             <Text style={styles.classText}>
//               Class: {item.className}
//             </Text>
//             <Text style={styles.sectionText}>
//               Sections: {item.sections.join(', ')}
//             </Text>
//           </View>
//         )}
//         ListEmptyComponent={<Text>No classes available.</Text>}
//       />
//     </ScrollView>
//   );
// };

// export default Class;

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     backgroundColor: '#F9F9F9',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
//   subTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 20,
//     marginBottom: 8,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#CCC',
//     borderRadius: 6,
//     padding: 10,
//     backgroundColor: '#FFF',
//   },
//   checkboxContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   checkbox: {
//     width: 22,
//     height: 22,
//     borderWidth: 1,
//     borderColor: '#555',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 10,
//   },
//   checkedBox: {
//     width: 14,
//     height: 14,
//     backgroundColor: '#007BFF',
//   },
//   checkboxLabel: {
//     fontSize: 16,
//   },
//   listTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginTop: 30,
//     marginBottom: 10,
//   },
//   classItem: {
//     backgroundColor: '#FFF',
//     padding: 12,
//     borderRadius: 6,
//     marginBottom: 10,
//     borderWidth: 1,
//     borderColor: '#EEE',
//   },
//   classText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   sectionText: {
//     fontSize: 14,
//     color: '#555',
//   },
// });



import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
import Checkbox from 'expo-checkbox';

const ClassManagement = () => {
  const [className, setClassName] = useState('');
  const [sections, setSections] = useState([]);
  const [selectedSectionIds, setSelectedSectionIds] = useState([]);
  const [classList, setClassList] = useState([]);

  // URLs
  const FETCH_SECTIONS_URL = 'http://10.0.2.2:3000/section/section';       // GET sections
  const ADD_CLASS_URL = 'http://10.0.2.2:3000/class/addclass';            // POST class
  const FETCH_CLASSES_URL = 'http://10.0.2.2:3000/class/class';           // GET classes

  useEffect(() => {
    fetchSections();
    fetchClasses();
  }, []);

  // Fetch existing sections with their IDs
  const fetchSections = async () => {
    try {
      const response = await fetch(FETCH_SECTIONS_URL);
      const data = await response.json();
      setSections(data);
    } catch (error) {
      console.error('Error fetching sections:', error);
      Alert.alert('Error', 'Failed to fetch sections.');
    }
  };

  // Fetch saved classes
  const fetchClasses = async () => {
    try {
      const response = await fetch(FETCH_CLASSES_URL);
      const data = await response.json();
      setClassList(data);
    } catch (error) {
      console.error('Error fetching classes:', error);
      Alert.alert('Error', 'Failed to fetch classes.');
    }
  };

  // Toggle checkbox for section ID
  const toggleSection = (sectionId) => {
    setSelectedSectionIds(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  // Save class with selected section IDs to backend
  const saveClass = async () => {
    if (className.trim() === '') {
      Alert.alert('Validation Error', 'Please enter a class name.');
      return;
    }

    if (selectedSectionIds.length === 0) {
      Alert.alert('Validation Error', 'Select at least one section.');
      return;
    }

    try {
      const response = await fetch(ADD_CLASS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          className: className,
          sectionIds: selectedSectionIds, // Send section IDs
        }),
      });

      if (response.ok) {
        Alert.alert('Success', 'Class added successfully!');
        setClassName('');
        setSelectedSectionIds([]);
        fetchClasses();
      } else {
        const errorText = await response.text();
        console.error('Backend error:', errorText);
        Alert.alert('Error', 'Failed to add class.');
      }
    } catch (error) {
      console.error('Error saving class:', error);
      Alert.alert('Error', 'Something went wrong.');
    }
  };

  const renderSectionItem = ({ item }) => (
    <View style={styles.checkboxContainer}>
      <Checkbox
        value={selectedSectionIds.includes(item.section_id)}
        onValueChange={() => toggleSection(item.section_id)}
        style={styles.checkbox}
      />
      <Text style={styles.label}>{item.Section}</Text>
    </View>
  );

  const renderClassItem = ({ item }) => (
    <View style={styles.classItem}>
      <Text style={styles.classText}>Class: {item.className}</Text>
      <Text style={styles.sectionText}>
        Sections: {item.sections.map(sec => sec.Section).join(', ')}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Class</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Class Name"
        value={className}
        onChangeText={setClassName}
      />

      <Text style={styles.listTitle}>Select Sections</Text>
      <FlatList
        data={sections}
        keyExtractor={(item) => item.section_id.toString()}
        renderItem={renderSectionItem}
        ListEmptyComponent={<Text>No sections available.</Text>}
      />

      <Button title="Save Class" onPress={saveClass} />

      <Text style={styles.listTitle}>Class List</Text>
      <FlatList
        data={classList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderClassItem}
        ListEmptyComponent={<Text>No classes found.</Text>}
      />
    </View>
  );
};

export default ClassManagement;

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
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  checkbox: {
    marginRight: 8,
  },
  label: {
    fontSize: 16,
  },
  classItem: {
    padding: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderColor: '#EEE',
    borderRadius: 4,
    marginBottom: 6,
  },
  classText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionText: {
    fontSize: 14,
    color: '#666',
  },
});

