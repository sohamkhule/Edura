// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   ActivityIndicator,
//   Alert,
//   TouchableOpacity,
//   FlatList,
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import API_ENDPOINTS from '../../Api/ApiConfig';

// const StudentDetails = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [students, setStudents] = useState([]);
//   const [searchText, setSearchText] = useState('');  // New search text state

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch(API_ENDPOINTS.CLASS_URL);
//       const data = await res.json();
//       setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
//     } catch (error) {
//       Alert.alert('Error', 'Failed to load classes');
//     }
//   };

//   const fetchSections = async classId => {
//     try {
//       const res = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
//       const data = await res.json();
//       setSections(data.map(sec => ({ id: sec.id, name: sec.Section })));
//     } catch (error) {
//       Alert.alert('Error', 'Failed to load sections');
//     }
//   };

//   const onClassChange = value => {
//     setSelectedClassId(value);
//     setSelectedSectionId(null);
//     setSections([]);
//     if (value) fetchSections(value);
//   };

//   const fetchStudents = async () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Select Class and Section first');
//       return;
//     }

//     setLoading(true);
//     try {
//       const url = `${API_ENDPOINTS.STUDENTS_URL_BASE}/${selectedClassId}/${selectedSectionId}`;
//       const res = await fetch(url);
//       const data = await res.json();
//       setStudents(data);
//     } catch (error) {
//       Alert.alert('Error', 'Failed to fetch students');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // **Filtered student list based on search input**
//   const filteredStudents = students.filter(student =>
//     (`${student.firstName} ${student.lastName} ${student.roll_no}`.toLowerCase()).includes(searchText.toLowerCase())
//   );

//   const renderStudent = ({ item }) => (
//     <View style={styles.studentItem}>
//       <Text style={styles.studentText}>{item.firstName} {item.lastName} (Roll: {item.roll_no})</Text>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <Text style={styles.header}>Student Details</Text>

//       <Text style={styles.label}>Class *</Text>
//       <Picker
//         selectedValue={selectedClassId}
//         onValueChange={onClassChange}
//         style={styles.picker}
//       >
//         <Picker.Item label="Select Class" value={null} />
//         {classes.map(cls => (
//           <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//         ))}
//       </Picker>

//       <Text style={styles.label}>Section *</Text>
//       <Picker
//         selectedValue={selectedSectionId}
//         onValueChange={setSelectedSectionId}
//         style={styles.picker}
//         enabled={sections.length > 0}
//       >
//         <Picker.Item label="Select Section" value={null} />
//         {sections.map(sec => (
//           <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//         ))}
//       </Picker>

//       <TouchableOpacity onPress={fetchStudents} style={styles.fetchButton}>
//         <Text style={styles.fetchButtonText}>Fetch Students</Text>
//       </TouchableOpacity>

//       {/* Search Input */}
//       <TextInput
//         style={styles.searchInput}
//         placeholder="Search students..."
//         value={searchText}
//         onChangeText={setSearchText}
//       />

//       {loading ? (
//         <ActivityIndicator size="large" color="#2196F3" />
//       ) : (
//         <FlatList
//           data={filteredStudents} // Use filtered students
//           keyExtractor={item => item.id?.toString()}
//           renderItem={renderStudent}
//           ListEmptyComponent={<Text style={styles.emptyText}>No students found.</Text>}
//         />
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     backgroundColor: '#fff',
//     flex: 1,
//   },
//   header: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     color: '#333',
//   },
//   label: {
//     fontSize: 16,
//     marginTop: 10,
//   },
//   picker: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     marginTop: 5,
//   },
//   fetchButton: {
//     backgroundColor: '#2196F3',
//     padding: 12,
//     borderRadius: 8,
//     marginTop: 20,
//     alignItems: 'center',
//   },
//   fetchButtonText: {
//     color: '#fff',
//     fontSize: 16,
//   },
//   searchInput: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     padding: 10,
//     marginTop: 15,
//     marginBottom: 10,
//     backgroundColor: '#f9f9f9',
//   },
//   studentItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   studentText: {
//     fontSize: 15,
//   },
//   emptyText: {
//     textAlign: 'center',
//     marginTop: 20,
//     color: '#999',
//   },
// });

// export default StudentDetails;



import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import API_ENDPOINTS from '../../Api/ApiConfig';

const StudentDetails = () => {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [students, setStudents] = useState([]);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await fetch(API_ENDPOINTS.CLASS_URL);
      const data = await res.json();
      setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
    } catch (error) {
      Alert.alert('Error', 'Failed to load classes');
    }
  };

  const fetchSections = async classId => {
    try {
      const res = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
      const data = await res.json();
      setSections(data.map(sec => ({ id: sec.id, name: sec.Section })));
    } catch (error) {
      Alert.alert('Error', 'Failed to load sections');
    }
  };

  const onClassChange = value => {
    setSelectedClassId(value);
    setSelectedSectionId(null);
    setSections([]);
    if (value) fetchSections(value);
  };

  const fetchStudents = async () => {
    if (!selectedClassId || !selectedSectionId) {
      Alert.alert('Validation', 'Select Class and Section first');
      return;
    }

    setLoading(true);
    try {
      const url = `${API_ENDPOINTS.STUDENTS_URL_BASE}/${selectedClassId}/${selectedSectionId}`;
      const res = await fetch(url);
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  // Filter students based on search input
  const filteredStudents = students.filter(student =>
    (`${student.firstName} ${student.lastName} ${student.roll_no}`).toLowerCase().includes(searchText.toLowerCase())
  );

  const renderStudentRow = ({ item }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, styles.roll]}>{item.roll_no}</Text>
      <Text style={[styles.cell, styles.name]}>{item.firstName} {item.lastName}</Text>
      <Text style={[styles.cell, styles.admission]}>{item.admission_no}</Text>
      <Text style={[styles.cell, styles.father]}>{item.fatherName}</Text>
      <Text style={[styles.cell, styles.dob]}>{item.dob}</Text>
      <Text style={[styles.cell, styles.gender]}>{item.gender}</Text>
      <Text style={[styles.cell, styles.cast]}>{item.cast}</Text>
      <Text style={[styles.cell, styles.phone]}>{item.fatherPhone}</Text>
      <Text style={[styles.cell, styles.info]}>{item.studentinfo}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Details</Text>

      <Text style={styles.label}>Class *</Text>
      <Picker selectedValue={selectedClassId} onValueChange={onClassChange} style={styles.picker}>
        <Picker.Item label="Select Class" value={null} />
        {classes.map(cls => (
          <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
        ))}
      </Picker>

      <Text style={styles.label}>Section *</Text>
      <Picker selectedValue={selectedSectionId} onValueChange={setSelectedSectionId} style={styles.picker} enabled={sections.length > 0}>
        <Picker.Item label="Select Section" value={null} />
        {sections.map(sec => (
          <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
        ))}
      </Picker>

      <TouchableOpacity onPress={fetchStudents} style={styles.fetchButton}>
        <Text style={styles.fetchButtonText}>Fetch Students</Text>
      </TouchableOpacity>

      {/* Search Input */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search students..."
        value={searchText}
        onChangeText={setSearchText}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" />
      ) : (
        <ScrollView horizontal>
          <View style={styles.table}>
            {/* Table Header */}
            <View style={styles.headerRow}>
              <Text style={[styles.headerCell, styles.roll]}>Roll No</Text>
              <Text style={[styles.headerCell, styles.name]}>Name</Text>
              <Text style={[styles.headerCell, styles.admission]}>Admission No</Text>
              <Text style={[styles.headerCell, styles.father]}>Father Name</Text>
              <Text style={[styles.headerCell, styles.dob]}>Date Of Birth</Text>
              <Text style={[styles.headerCell, styles.gender]}>Gender</Text>
              <Text style={[styles.headerCell, styles.cast]}>Cast</Text>
              <Text style={[styles.headerCell, styles.phone]}>Father Phone</Text>
              <Text style={[styles.headerCell, styles.info]}>Student Info</Text>
            </View>

            <FlatList
              data={filteredStudents}
              keyExtractor={item => item.id?.toString()}
              renderItem={renderStudentRow}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    flex: 1,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  label: {
    fontSize: 16,
    marginTop: 10,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginTop: 5,
  },
  fetchButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  fetchButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 15,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  table: {
    borderWidth: 1,
    borderColor: '#ccc',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#007BFF',
  },
  headerCell: {
    fontWeight: 'bold',
    padding: 10,
    color: 'white',
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  cell: {
    padding: 10,
    textAlign: 'center',
  },
  roll: { width: 80 },
  name: { width: 150 },
  admission: { width: 120 },
  father: { width: 150 },
  dob: { width: 100 },
  gender: { width: 80 },
  cast: { width: 100 },
  phone: { width: 130 },
  info: { width: 180 },
});

export default StudentDetails;



