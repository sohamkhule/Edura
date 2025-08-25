 


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import API_ENDPOINTS from '../../Api/ApiConfig';

const BulkDelete = () => {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [loadingSections, setLoadingSections] = useState(false);
  const [students, setStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState([]);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.CLASS_URL);
      const data = await response.json();
      setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
    } catch (error) {
      Alert.alert('Error', 'Failed to load classes');
    } finally {
      setLoadingClasses(false);
    }
  };

  const loadSectionsByClass = async classId => {
    try {
      setLoadingSections(true);
      const response = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
      const data = await response.json();
      setSections(data.map(sec => ({ id: sec.id, name: sec.Section })));
    } catch (error) {
      Alert.alert('Error', 'Failed to load sections');
    } finally {
      setLoadingSections(false);
    }
  };

  const handleClassChange = value => {
    setSelectedClassId(value);
    setSelectedSectionId(null);
    setSections([]);
    setStudents([]);
    setSelectedStudents([]);
    if (value) loadSectionsByClass(value);
  };

  const handleSearchStudents = async () => {
    if (!selectedClassId || !selectedSectionId) {
      Alert.alert('Validation', 'Please select Class and Section.');
      return;
    }
    setLoadingStudents(true);
    try {
      const response = await fetch(`${API_ENDPOINTS.STUDENTS_URL_BASE}/${selectedClassId}/${selectedSectionId}`);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch students');
    } finally {
      setLoadingStudents(false);
    }
  };

  const toggleSelectStudent = id => {
    setSelectedStudents(prev => prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]);
  };

  const handleDeleteSelected = async () => {
    if (selectedStudents.length === 0) {
      Alert.alert('Validation', 'Please select at least one student to delete.');
      return;
    }

    Alert.alert(
      'Confirm Delete',
      `Are you sure you want to delete ${selectedStudents.length} student(s)?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              for (const id of selectedStudents) {
                await fetch(`${API_ENDPOINTS.DELETE_STUDENT_URL}/${id}`, { method: 'DELETE' });
              }
              Alert.alert('Success', 'Selected students deleted.');
              handleSearchStudents();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete some students');
            }
          },
        },
      ]
    );
  };

  const renderStudent = ({ item }) => {
    const isChecked = selectedStudents.includes(item.id);
    return (
      <View style={styles.studentItem}>
        <Text style={styles.studentText}>
          {item.firstName} {item.lastName} (Roll: {item.roll_no})
        </Text>
        <TouchableOpacity onPress={() => toggleSelectStudent(item.id)}>
          <Icon name={isChecked ? 'check-box' : 'check-box-outline-blank'} size={24} color={isChecked ? '#007AFF' : '#aaa'} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bulk Delete</Text>

      <Text style={styles.label}>Class:</Text>
      {loadingClasses ? <ActivityIndicator size="small" color="#0000ff" /> : (
        <Picker selectedValue={selectedClassId} onValueChange={handleClassChange} style={styles.picker}>
          <Picker.Item label="Select Class" value={null} />
          {classes.map(cls => <Picker.Item key={cls.id} label={cls.name} value={cls.id} />)}
        </Picker>
      )}

      <Text style={styles.label}>Section:</Text>
      {loadingSections ? <ActivityIndicator size="small" color="#0000ff" /> : (
        <Picker selectedValue={selectedSectionId} onValueChange={setSelectedSectionId} style={styles.picker} enabled={sections.length > 0}>
          <Picker.Item label="Select Section" value={null} />
          {sections.map(sec => <Picker.Item key={sec.id} label={sec.name} value={sec.id} />)}
        </Picker>
      )}

      <TouchableOpacity onPress={handleSearchStudents} style={styles.searchBtn}>
        <Text style={styles.searchBtnText}>Load Students</Text>
      </TouchableOpacity>

      {loadingStudents ? <ActivityIndicator size="large" color="#2196F3" /> : (
        <FlatList data={students} keyExtractor={item => item.id.toString()} renderItem={renderStudent} ListEmptyComponent={<Text>No students found.</Text>} />
      )}

      {students.length > 0 && (
        <TouchableOpacity onPress={handleDeleteSelected} style={styles.deleteBtn}>
          <Text style={styles.deleteBtnText}>Delete Selected</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, marginTop: 10 },
  picker: { height: 50 },
  searchBtn: { backgroundColor: '#2196F3', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  searchBtnText: { color: '#fff', fontSize: 16 },
  studentItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#ddd' },
  studentText: { fontSize: 16 },
  deleteBtn: { backgroundColor: 'red', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  deleteBtnText: { color: '#fff', fontSize: 16 },
});

export default BulkDelete;




// import React, { useEffect, useState } from 'react';
// import { View, Text, Button, StyleSheet } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useFocusEffect } from '@react-navigation/native';

// const BulkDelete = () => {
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [sections, setSections] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [classList, setClassList] = useState([]);
//   const [token, setToken] = useState('');

//   useFocusEffect(
//     React.useCallback(() => {
//       fetchData();
//     }, [])
//   );

//   const fetchData = async () => {
//     try {
//       const storedToken = await AsyncStorage.getItem('token');
//       if (!storedToken) {
//         console.error('No token found');
//         return;
//       }
//       setToken(storedToken);

//       const response = await axios.get('https://schoolapii.onrender.com/api/admin/class-section', {
//         headers: { Authorization: `Bearer ${storedToken}` },
//       });
//       setSections(response.data.data);
//     } catch (error) {
//       console.error('Error fetching sections:', error);
//     }
//   };

//   const handleDelete = async () => {
//     if (!selectedClass) {
//       alert('Please select a class to delete.');
//       return;
//     }
//     try {
//       await axios.delete(`https://schoolapii.onrender.com/api/admin/class/${selectedClass}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       alert('Class deleted successfully!');
//       fetchData();
//     } catch (error) {
//       console.error('Error deleting class:', error);
//       alert('Failed to delete class.');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>Select Section:</Text>
//       <View style={styles.pickerContainer}>
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={setSelectedSectionId}
//           style={styles.picker}
//           dropdownIconColor="black"
//           mode="dropdown"
//         >
//           <Picker.Item label="Select Section" value={null} color="black" />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} color="black" />
//           ))}
//         </Picker>
//       </View>

//       <Text style={styles.label}>Select Class:</Text>
//       <View style={styles.pickerContainer}>
//         <Picker
//           selectedValue={selectedClass}
//           onValueChange={setSelectedClass}
//           style={styles.picker}
//           dropdownIconColor="black"
//           mode="dropdown"
//         >
//           <Picker.Item label="Select Class" value={null} color="black" />
//           {classList.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} color="black" />
//           ))}
//         </Picker>
//       </View>

//       <Button title="Delete Class" onPress={handleDelete} color="red" />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: 'white',
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 5,
//     color: 'black',
//   },
//   pickerContainer: {
//     backgroundColor: 'white',
//     borderRadius: 5,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     marginBottom: 20,
//   },
//   picker: {
//     color: 'black',
//   },
// });

// export default BulkDelete;


