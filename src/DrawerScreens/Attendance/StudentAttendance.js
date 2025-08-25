// import React, { useState, useEffect } from 'react';
// import {
//   View, Text, StyleSheet,  Button, Alert
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';

// import DateTimePicker from '@react-native-community/datetimepicker'; // Install if needed

// const StudentAttendance = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [attendanceDate, setAttendanceDate] = useState(new Date());

//   const CLASS_URL = 'http://10.0.2.2:3000/class/allclasses';
//   const SECTION_URL = 'http://10.0.2.2:3000/section/sections-by-class/'; // Add classId at the end

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   // Fetch all classes
//   const fetchClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       setClasses(data);
//     } catch (error) {
//       console.error('Error fetching classes:', error);
//       Alert.alert('Error', 'Failed to load classes.');
//     }
//   };

//   // Fetch sections when class changes
//   const fetchSectionsByClass = async (classId) => {
//     try {
//       const response = await fetch(`${SECTION_URL}${classId}`);
//       const data = await response.json();
//       setSections(data);
//       setSelectedSectionId(null); // Reset section
//     } catch (error) {
//       console.error('Error fetching sections:', error);
//       Alert.alert('Error', 'Failed to load sections.');
//     }
//   };

//   const onClassChange = (classId) => {
//     setSelectedClassId(classId);
//     fetchSectionsByClass(classId);
//   };

//   const handleSearch = () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Please select both Class and Section.');
//       return;
//     }
//     Alert.alert(
//       'Search',
//       `Class ID: ${selectedClassId}, Section ID: ${selectedSectionId}, Date: ${attendanceDate.toDateString()}`
//     );
//     // Proceed to fetch attendance data here
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Select Criteria</Text>

//       {/* Class Dropdown */}
//       <Text style={styles.label}>Class *</Text>
//       <Picker
//         selectedValue={selectedClassId}
//         onValueChange={onClassChange}
//         style={styles.picker}
//       >
//         <Picker.Item label="Select Class" value={null} />
//         {classes.map((cls) => (
//           <Picker.Item
//             key={cls.id}
//             label={cls.className}
//             value={cls.id}
//           />
//         ))}
//       </Picker>

//       {/* Section Dropdown */}
//       <Text style={styles.label}>Section *</Text>
//       <Picker
//         selectedValue={selectedSectionId}
//         onValueChange={(itemValue) => setSelectedSectionId(itemValue)}
//         style={styles.picker}
//         enabled={sections.length > 0}
//       >
//         <Picker.Item label="Select Section" value={null} />
//         {sections.map((sec) => (
//           <Picker.Item
//             key={sec.id}
//             label={sec.sectionName}
//             value={sec.id}
//           />
//         ))}
//       </Picker>

//       {/* Date Picker */}
//       <Text style={styles.label}>Attendance Date</Text>
//       <DateTimePicker
//         value={attendanceDate}
//         mode="date"
//         display="default"
//         onChange={(event, selectedDate) => {
//           const currentDate = selectedDate || attendanceDate;
//           setAttendanceDate(currentDate);
//         }}
//       />

//       <View style={{ marginTop: 20 }}>
//         <Button title="Search" onPress={handleSearch} />
//       </View>
//     </View>
//   );
// };

// export default StudentAttendance;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#FAFAFA',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 16,
//     marginTop: 10,
//   },
//   picker: {
//     height: 50,
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#CCCCCC',
//     borderRadius: 5,
//     marginBottom: 10,
//   },
// });

// import React, { useState, useEffect } from 'react';
// import {
//   View, Text, StyleSheet, Button, Alert
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';

// const StudentAttendance = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [attendanceDate, setAttendanceDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);

//   const CLASS_URL = 'http://10.0.2.2:3000/class/class';
//   const SECTION_URL = 'http://10.0.2.2:3000/section/sections-by-class/'; // Add classId at end

//   // Fetch all classes on mount
//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       console.log('Fetched Classes:', data); // Debug log
//       if (Array.isArray(data)) {
//         setClasses(data);
//       } else if (Array.isArray(data.classes)) {
//         setClasses(data.classes);
//       } else {
//         Alert.alert('Error', 'Unexpected class data format.');
//       }
//     } catch (error) {
//       console.error('Error fetching classes:', error);
//       Alert.alert('Error', 'Failed to load classes.');
//     }
//   };

//   const fetchSectionsByClass = async (classId) => {
//     try {
//       const response = await fetch(`${SECTION_URL}${classId}`);
//       const data = await response.json();
//       console.log('Fetched Sections:', data); // Debug log
//       if (Array.isArray(data)) {
//         setSections(data);
//       } else if (Array.isArray(data.sections)) {
//         setSections(data.sections);
//       } else {
//         Alert.alert('Error', 'Unexpected section data format.');
//       }
//       setSelectedSectionId(null); // Reset section
//     } catch (error) {
//       console.error('Error fetching sections:', error);
//       Alert.alert('Error', 'Failed to load sections.');
//     }
//   };

//   const onClassChange = (classId) => {
//     setSelectedClassId(classId);
//     fetchSectionsByClass(classId);
//   };

//   const handleSearch = () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Please select both Class and Section.');
//       return;
//     }
//     Alert.alert(
//       'Search',
//       `Class ID: ${selectedClassId}, Section ID: ${selectedSectionId}, Date: ${attendanceDate.toDateString()}`
//     );
//     // Implement attendance search logic here
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Select Criteria</Text>

//       {/* Class Dropdown */}
//       <Text style={styles.label}>Class *</Text>
//       <Picker
//         selectedValue={selectedClassId}
//         onValueChange={onClassChange}
//         style={styles.picker}
//       >
//         <Picker.Item label="Select Class" value={null} />
//         {classes.map((cls) => (
//           <Picker.Item
//             key={cls.id}
//             label={cls.className}
//             value={cls.id}
//           />
//         ))}
//       </Picker>

//       {/* Section Dropdown */}
//       <Text style={styles.label}>Section *</Text>
//       <Picker
//         selectedValue={selectedSectionId}
//         onValueChange={(itemValue) => setSelectedSectionId(itemValue)}
//         style={styles.picker}
//         enabled={sections.length > 0}
//       >
//         <Picker.Item label="Select Section" value={null} />
//         {sections.map((sec) => (
//           <Picker.Item
//             key={sec.id}
//             label={sec.sectionName}
//             value={sec.id}
//           />
//         ))}
//       </Picker>

//       {/* Date Picker */}
//       <Text style={styles.label}>Attendance Date</Text>
//       <Button
//         title={attendanceDate.toDateString()}
//         onPress={() => setShowDatePicker(true)}
//       />

//       {showDatePicker && (
//         <DateTimePicker
//           value={attendanceDate}
//           mode="date"
//           display="default"
//           onChange={(event, selectedDate) => {
//             if (event.type === 'set') {
//               const currentDate = selectedDate || attendanceDate;
//               setAttendanceDate(currentDate);
//             }
//             setShowDatePicker(false); // Close picker
//           }}
//         />
//       )}

//       <View style={{ marginTop: 20 }}>
//         <Button title="Search" onPress={handleSearch} />
//       </View>
//     </View>
//   );
// };

// export default StudentAttendance;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#FAFAFA',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 16,
//     marginTop: 10,
//   },
//   picker: {
//     height: 50,
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#CCCCCC',
//     borderRadius: 5,
//     marginBottom: 10,
//   },
// });



// import React, { useState, useEffect } from 'react';
// import {
//   View, Text, StyleSheet, Button, Alert, Platform
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';

// const StudentAttendance = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [attendanceDate, setAttendanceDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);

//   const CLASS_URL = 'http://10.0.2.2:3000/class/class';
//   const SECTION_URL = 'http://10.0.2.2:3000/section/section';

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       console.log('Fetched Classes:', data);

//       // Map 'Class' to 'className' for picker display
//       const formattedClasses = data.map(cls => ({
//         id: cls.id,
//         className: cls.Class,  // Capital 'C' in backend
//       }));

//       setClasses(formattedClasses);
//     } catch (error) {
//       console.error('Error fetching classes:', error);
//       Alert.alert('Error', 'Failed to load classes.');
//     }
//   };

//   const fetchSectionsByClass = async (classId) => {
//     try {
//       const response = await fetch(`${SECTION_URL}${classId}`);
//       const data = await response.json();
//       console.log('Fetched Sections:', data);

//       const formattedSections = data.map(sec => ({
//         id: sec.id,
//         sectionName: sec.Section,  // Update if backend uses 'Section'
//       }));

//       setSections(formattedSections);
//       setSelectedSectionId(null);
//     } catch (error) {
//       console.error('Error fetching sections:', error);
//       Alert.alert('Error', 'Failed to load sections.');
//     }
//   };

//   const onClassChange = (classId) => {
//     setSelectedClassId(classId);
//     fetchSectionsByClass(classId);
//   };

//   const handleDateChange = (event, selectedDate) => {
//     setShowDatePicker(false);  // Hide date picker
//     if (selectedDate) {
//       setAttendanceDate(selectedDate);
//     }
//   };

//   const handleSearch = () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Please select both Class and Section.');
//       return;
//     }

//     Alert.alert(
//       'Search',
//       `Class ID: ${selectedClassId}, Section ID: ${selectedSectionId}, Date: ${attendanceDate.toDateString()}`
//     );
//     // Proceed with attendance fetch
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Select Criteria</Text>

//       {/* Class Dropdown */}
//       <Text style={styles.label}>Class *</Text>
//       <Picker
//         selectedValue={selectedClassId}
//         onValueChange={onClassChange}
//         style={styles.picker}
//       >
//         <Picker.Item label="Select Class" value={null} />
//         {classes.map((cls) => (
//           <Picker.Item key={cls.id} label={cls.className} value={cls.id} />
//         ))}
//       </Picker>

//       {/* Section Dropdown */}
//       <Text style={styles.label}>Section *</Text>
//       <Picker
//         selectedValue={selectedSectionId}
//         onValueChange={(value) => setSelectedSectionId(value)}
//         style={styles.picker}
//         enabled={sections.length > 0}
//       >
//         <Picker.Item label="Select Section" value={null} />
//         {sections.map((sec) => (
//           <Picker.Item key={sec.id} label={sec.sectionName} value={sec.id} />
//         ))}
//       </Picker>

//       {/* Date Picker */}
//       <Text style={styles.label}>Attendance Date</Text>
//       <Button
//         title={`Select Date: ${attendanceDate.toDateString()}`}
//         onPress={() => setShowDatePicker(true)}
//       />
//       {showDatePicker && (
//         <DateTimePicker
//           value={attendanceDate}
//           mode="date"
//           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
//           onChange={handleDateChange}
//         />
//       )}

//       <View style={{ marginTop: 20 }}>
//         <Button title="Search" onPress={handleSearch} />
//       </View>
//     </View>
//   );
// };

// export default StudentAttendance;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#FAFAFA',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 16,
//     marginTop: 10,
//   },
//   picker: {
//     height: 50,
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#CCCCCC',
//     borderRadius: 5,
//     marginBottom: 10,
//   },
// });


// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Button,
//   Alert,
//   Platform,
//   ActivityIndicator
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';

// const StudentAttendance = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [attendanceDate, setAttendanceDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);

//   const CLASS_URL = 'http://10.0.2.2:3000/class/class';
//   const SECTION_URL = 'http://10.0.2.2:3000/Section/Section'; 

//   useEffect(() => {
//     loadClasses();
//   }, []);

//   const loadClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       console.log('Classes:', data);

//       const formatted = data.map(cls => ({
//         id: cls.id,
//         name: cls.Class
//       }));

//       setClasses(formatted);
//     } catch (error) {
//       console.error('Error loading classes:', error);
//       Alert.alert('Error', 'Failed to load classes');
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const getSectionsByClass = async (classId) => {
//     try {
//       setLoadingSections(true);
//       const url = `${SECTION_URL}/${classId}`;
//       console.log('Fetching sections from:', url);

//       const response = await fetch(url);
//       const data = await response.json();
//       console.log('Sections raw:', data);

//       let sectionArray = [];

//       if (Array.isArray(data)) {
//         sectionArray = data;
//       } else if (typeof data === 'object' && data !== null) {
//         console.log('Single object received, wrapping in array...');
//         sectionArray = [data];
//       } else {
//         console.error('Unexpected section response:', data);
//         Alert.alert('Error', 'Failed to load sections');
//         return;
//       }

//       const formatted = sectionArray.map(sec => ({
//         id: sec.id,
//         name: sec.Section
//       }));

//       setSections(formatted);
//       console.log('Formatted Sections:', formatted);
//     } catch (error) {
//       console.error('Error loading sections:', error);
//       Alert.alert('Error', 'Failed to load sections');
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const handleClassChange = (value) => {
//     setSelectedClassId(value);
//     setSelectedSectionId(null);
//     setSections([]);
//     getSectionsByClass(value);
//   };

//   const handleSectionChange = (value) => {
//     setSelectedSectionId(value);
//   };

//   const handleDateChange = (event, selectedDate) => {
//     setShowDatePicker(false);
//     if (selectedDate) {
//       setAttendanceDate(selectedDate);
//     }
//   };

//   const handleSearch = () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Please select both Class and Section.');
//       return;
//     }

//     Alert.alert(
//       'Search',
//       `Class ID: ${selectedClassId}, Section ID: ${selectedSectionId}, Date: ${attendanceDate.toDateString()}`
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Select Criteria</Text>

//       <Text style={styles.label}>Class *</Text>
//       {loadingClasses ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedClassId}
//           onValueChange={handleClassChange}
//           style={styles.picker}
//         >
//           <Picker.Item label="Select Class" value={null} />
//           {classes.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Section *</Text>
//       {loadingSections ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={handleSectionChange}
//           style={styles.picker}
//           enabled={sections.length > 0}
//         >
//           <Picker.Item label="Select Section" value={null} />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Attendance Date</Text>
//       <Button
//         title={`Select Date: ${attendanceDate.toDateString()}`}
//         onPress={() => setShowDatePicker(true)}
//       />
//       {showDatePicker && (
//         <DateTimePicker
//           value={attendanceDate}
//           mode="date"
//           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
//           onChange={handleDateChange}
//         />
//       )}

//       <View style={styles.buttonContainer}>
//         <Button title="Search" onPress={handleSearch} color="#1e90ff" />
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#fff'
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 5
//   },
//   picker: {
//     height: 50,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#ccc'
//   },
//   buttonContainer: {
//     marginTop: 20
//   }
// });

// export default StudentAttendance;





// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Button,
//   Alert,
//   Platform,
//   ActivityIndicator
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';

// const StudentAttendance = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [attendanceDate, setAttendanceDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);

//   const CLASS_URL = 'http://10.0.2.2:3000/class/class';  // Android Emulator localhost
//   const SECTIONS_BY_CLASS_URL = 'http://10.0.2.2:3000/classSections/SectionsByClass'; // Change accordingly

//   useEffect(() => {
//     loadClasses();
//   }, []);

//   const loadClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       console.log('Classes:', data);

//       const formatted = data.map(cls => ({
//         id: cls.id,
//         name: cls.Class
//       }));

//       setClasses(formatted);
//     } catch (error) {
//       console.error('Error loading classes:', error);
//       Alert.alert('Error', 'Failed to load classes');
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const loadSectionsByClass = async (classId) => {
//     try {
//       setLoadingSections(true);
//       const url = `${SECTIONS_BY_CLASS_URL}/${classId}`;
//       console.log('Fetching sections from:', url);

//       const response = await fetch(url);
//       const data = await response.json();
//       console.log('Sections:', data);

//       const formatted = data.map(sec => ({
//         id: sec.id,
//         name: sec.Section
//       }));

//       setSections(formatted);
//     } catch (error) {
//       console.error('Error loading sections:', error);
//       Alert.alert('Error', 'Failed to load sections');
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const handleClassChange = (value) => {
//     setSelectedClassId(value);
//     setSelectedSectionId(null);
//     setSections([]);
//     if (value) {
//       loadSectionsByClass(value);
//     }
//   };

//   const handleDateChange = (event, selectedDate) => {
//     setShowDatePicker(false);
//     if (selectedDate) {
//       setAttendanceDate(selectedDate);
//     }
//   };

//   const handleSearch = () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Please select both Class and Section.');
//       return;
//     }

//     Alert.alert(
//       'Search',
//       `Class ID: ${selectedClassId}, Section ID: ${selectedSectionId}, Date: ${attendanceDate.toDateString()}`
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Select Class, Section and Date</Text>

//       <Text style={styles.label}>Class *</Text>
//       {loadingClasses ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedClassId}
//           onValueChange={handleClassChange}
//           style={styles.picker}
//         >
//           <Picker.Item label="Select Class" value={null} />
//           {classes.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Section *</Text>
//       {loadingSections ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={setSelectedSectionId}
//           style={styles.picker}
//           enabled={sections.length > 0}
//         >
//           <Picker.Item label="Select Section" value={null} />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Attendance Date</Text>
//       <Button
//         title={`Select Date: ${attendanceDate.toDateString()}`}
//         onPress={() => setShowDatePicker(true)}
//       />
//       {showDatePicker && (
//         <DateTimePicker
//           value={attendanceDate}
//           mode="date"
//           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
//           onChange={handleDateChange}
//         />
//       )}

//       <View style={styles.buttonContainer}>
//         <Button title="Search" onPress={handleSearch} color="#1e90ff" />
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#fff'
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 5
//   },
//   picker: {
//     height: 50,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#ccc'
//   },
//   buttonContainer: {
//     marginTop: 20
//   }
// });

// export default StudentAttendance;

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Alert,
//   Platform,
//   ActivityIndicator,
//   TouchableOpacity
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';

// const StudentAttendance = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [attendanceDate, setAttendanceDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);

//   const CLASS_URL = 'http://10.0.2.2:3000/class/class';
//   const SECTIONS_BY_CLASS_URL = 'http://10.0.2.2:3000/classSections/SectionsByClass';

//   useEffect(() => {
//     loadClasses();
//   }, []);

//   const loadClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       console.log('Classes:', data);

//       const formatted = data.map(cls => ({
//         id: cls.id,
//         name: cls.Class
//       }));

//       setClasses(formatted);
//     } catch (error) {
//       console.error('Error loading classes:', error);
//       Alert.alert('Error', 'Failed to load classes');
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const loadSectionsByClass = async (classId) => {
//     try {
//       setLoadingSections(true);
//       const url = `${SECTIONS_BY_CLASS_URL}/${classId}`;
//       console.log('Fetching sections from:', url);

//       const response = await fetch(url);
//       const data = await response.json();
//       console.log('Sections:', data);

//       const formatted = data.map(sec => ({
//         id: sec.id,
//         name: sec.Section
//       }));

//       setSections(formatted);
//     } catch (error) {
//       console.error('Error loading sections:', error);
//       Alert.alert('Error', 'Failed to load sections');
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const handleClassChange = (value) => {
//     setSelectedClassId(value);
//     setSelectedSectionId(null);
//     setSections([]);
//     if (value) {
//       loadSectionsByClass(value);
//     }
//   };

//   const handleDateChange = (event, selectedDate) => {
//     setShowDatePicker(false);
//     if (selectedDate) {
//       setAttendanceDate(selectedDate);
//     }
//   };

//   const formatDate = (date) => {
//     const day = date.getDate().toString().padStart(2, '0');
//     const month = (date.getMonth() + 1).toString().padStart(2, '0');
//     const year = date.getFullYear().toString().slice(-2);
//     return `${day}-${month}-${year}`;
//   };

//   const handleSearch = () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Please select both Class and Section.');
//       return;
//     }

//     Alert.alert(
//       'Search',
//       `Class ID: ${selectedClassId}, Section ID: ${selectedSectionId}, Date: ${formatDate(attendanceDate)}`
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Select Class, Section and Date</Text>

//       <Text style={styles.label}>Class *</Text>
//       {loadingClasses ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedClassId}
//           onValueChange={handleClassChange}
//           style={styles.picker}
//         >
//           <Picker.Item label="Select Class" value={null} />
//           {classes.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Section *</Text>
//       {loadingSections ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={setSelectedSectionId}
//           style={styles.picker}
//           enabled={sections.length > 0}
//         >
//           <Picker.Item label="Select Section" value={null} />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Attendance Date</Text>
//       <TouchableOpacity onPress={() => setShowDatePicker(true)}>
//         <Text style={styles.dateText}>{formatDate(attendanceDate)}</Text>
//       </TouchableOpacity>
//       {showDatePicker && (
//         <DateTimePicker
//           value={attendanceDate}
//           mode="date"
//           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
//           onChange={handleDateChange}
//         />
//       )}

//       <View style={styles.buttonContainer}>
//         <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
//           <Text style={styles.searchButtonText}>Search</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#fff'
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 5
//   },
//   picker: {
//     height: 50,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#ccc'
//   },
//   dateText: {
//     fontSize: 16,
//     paddingVertical: 10,
//     paddingHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 5,
//     marginBottom: 20,
//     color: '#333'
//   },
//   buttonContainer: {
//     marginTop: 20
//   },
//   searchButton: {
//     backgroundColor: '#1e90ff',
//     paddingVertical: 12,
//     borderRadius: 5
//   },
//   searchButtonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontSize: 16,
//     fontWeight: 'bold'
//   }
// });

// export default StudentAttendance;  


// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Alert,
//   Platform,
//   ActivityIndicator,
//   TouchableOpacity,
//   ScrollView
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';

// const StudentAttendance = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [students, setStudents] = useState([]);

//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [attendanceDate, setAttendanceDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);

//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);
//   const [loadingStudents, setLoadingStudents] = useState(false);

//   const CLASS_URL = 'http://10.0.2.2:3000/class/class';
//   const SECTIONS_BY_CLASS_URL = 'http://10.0.2.2:3000/classSections/SectionsByClass';
//   const STUDENTS_BY_CLASS_SECTION_URL = 'http://10.0.2.2:3000/student/getAllByActiveSessionClassSection';

//   useEffect(() => {
//     loadClasses();
//   }, []);

//   const loadClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       console.log('Classes:', data);

//       const formatted = data.map(cls => ({
//         id: cls.id,
//         name: cls.Class
//       }));

//       setClasses(formatted);
//     } catch (error) {
//       console.error('Error loading classes:', error);
//       Alert.alert('Error', 'Failed to load classes');
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const loadSectionsByClass = async (classId) => {
//     try {
//       setLoadingSections(true);
//       const url = `${SECTIONS_BY_CLASS_URL}/${classId}`;
//       console.log('Fetching sections from:', url);

//       const response = await fetch(url);
//       const data = await response.json();
//       console.log('Sections:', data);

//       const formatted = data.map(sec => ({
//         id: sec.id,
//         name: sec.Section
//       }));

//       setSections(formatted);
//     } catch (error) {
//       console.error('Error loading sections:', error);
//       Alert.alert('Error', 'Failed to load sections');
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const handleClassChange = (value) => {
//     setSelectedClassId(value);
//     setSelectedSectionId(null);
//     setSections([]);
//     setStudents([]);
//     if (value) {
//       loadSectionsByClass(value);
//     }
//   };

//   const handleDateChange = (event, selectedDate) => {
//     setShowDatePicker(false);
//     if (selectedDate) {
//       setAttendanceDate(selectedDate);
//     }
//   };

//   const formatDate = (date) => {
//     const day = date.getDate().toString().padStart(2, '0');
//     const month = (date.getMonth() + 1).toString().padStart(2, '0');
//     const year = date.getFullYear().toString().slice(-2);
//     return `${day}-${month}-${year}`;
//   };

//   const fetchStudents = async () => {
//     try {
//       setLoadingStudents(true);
//       const response = await fetch(STUDENTS_BY_CLASS_SECTION_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           classId: selectedClassId,
//           sectionId: selectedSectionId,
//         }),
//       });

//       const data = await response.json();
//       console.log('Students fetched:', data);

//       if (!Array.isArray(data)) {
//         throw new Error('Invalid student data format');
//       }

//       setStudents(data);
//     } catch (error) {
//       console.error('Error fetching students:', error);
//       Alert.alert('Error', 'Failed to load students');
//     } finally {
//       setLoadingStudents(false);
//     }
//   };

//   const handleSearch = () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Please select both Class and Section.');
//       return;
//     }
//     fetchStudents();
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>Select Class, Section and Date</Text>

//       <Text style={styles.label}>Class *</Text>
//       {loadingClasses ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedClassId}
//           onValueChange={handleClassChange}
//           style={styles.picker}
//         >
//           <Picker.Item label="Select Class" value={null} />
//           {classes.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Section *</Text>
//       {loadingSections ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={setSelectedSectionId}
//           style={styles.picker}
//           enabled={sections.length > 0}
//         >
//           <Picker.Item label="Select Section" value={null} />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Attendance Date</Text>
//       <TouchableOpacity onPress={() => setShowDatePicker(true)}>
//         <Text style={styles.dateText}>{formatDate(attendanceDate)}</Text>
//       </TouchableOpacity>
//       {showDatePicker && (
//         <DateTimePicker
//           value={attendanceDate}
//           mode="date"
//           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
//           onChange={handleDateChange}
//         />
//       )}

//       <View style={styles.buttonContainer}>
//         <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
//           <Text style={styles.searchButtonText}>Search</Text>
//         </TouchableOpacity>
//       </View>

//       {loadingStudents ? (
//         <ActivityIndicator size="large" color="#1e90ff" style={{ marginTop: 20 }} />
//       ) : (
//         students.length > 0 ? (
//           <View style={{ marginTop: 20 }}>
//             <Text style={styles.label}>Students List:</Text>
//             {students.map((student, index) => (
//               <View key={index} style={styles.studentCard}>
//                 <Text style={styles.studentName}>{student.firstName} {student.lastName}</Text>
//                 <Text>Roll No: {student.rollNumber}</Text>
//                 <Text>Admission No: {student.admissionNumber}</Text>
//               </View>
//             ))}
//           </View>
//         ) : null
//       )}
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#fff'
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 5
//   },
//   picker: {
//     height: 50,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#ccc'
//   },
//   dateText: {
//     fontSize: 16,
//     paddingVertical: 10,
//     paddingHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 5,
//     marginBottom: 20,
//     color: '#333'
//   },
//   buttonContainer: {
//     marginTop: 20
//   },
//   searchButton: {
//     backgroundColor: '#1e90ff',
//     paddingVertical: 12,
//     borderRadius: 5
//   },
//   searchButtonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontSize: 16,
//     fontWeight: 'bold'
//   },
//   studentCard: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 5,
//     padding: 10,
//     marginBottom: 10,
//     backgroundColor: '#f9f9f9'
//   },
//   studentName: {
//     fontSize: 16,
//     fontWeight: 'bold'
//   }
// });

// export default StudentAttendance;




// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Alert,
//   Platform,
//   ActivityIndicator,
//   TouchableOpacity,
//   FlatList,
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';

// const StudentAttendance = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [attendanceDate, setAttendanceDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);
//   const [loadingStudents, setLoadingStudents] = useState(false);
//   const [students, setStudents] = useState([]);

//   const CLASS_URL = 'http://10.0.2.2:3000/class/class';
//   const SECTIONS_BY_CLASS_URL = 'http://10.0.2.2:3000/classSections/SectionsByClass';
//   const STUDENT_API_BASE = 'http://10.0.2.2:3000/student/getAllByActiveSessionClassSection';

//   useEffect(() => {
//     loadClasses();
//   }, []);

//   const loadClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       const formatted = data.map(cls => ({
//         id: cls.id,
//         name: cls.Class
//       }));
//       setClasses(formatted);
//     } catch (error) {
//       Alert.alert('Error', 'Failed to load classes');
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const loadSectionsByClass = async (classId) => {
//     try {
//       setLoadingSections(true);
//       const url = `${SECTIONS_BY_CLASS_URL}/${classId}`;
//       const response = await fetch(url);
//       const data = await response.json();
//       const formatted = data.map(sec => ({
//         id: sec.id,
//         name: sec.Section
//       }));
//       setSections(formatted);
//     } catch (error) {
//       Alert.alert('Error', 'Failed to load sections');
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const handleClassChange = (value) => {
//     setSelectedClassId(value);
//     setSelectedSectionId(null);
//     setSections([]);
//     setStudents([]);
//     if (value) {
//       loadSectionsByClass(value);
//     }
//   };

//   const handleDateChange = (event, selectedDate) => {
//     setShowDatePicker(false);
//     if (selectedDate) {
//       setAttendanceDate(selectedDate);
//     }
//   };

//   const formatDate = (date) => {
//     const day = date.getDate().toString().padStart(2, '0');
//     const month = (date.getMonth() + 1).toString().padStart(2, '0');
//     const year = date.getFullYear().toString().slice(-2);
//     return `${day}-${month}-${year}`;
//   };

//   const handleSearch = async () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Please select both Class and Section.');
//       return;
//     }

//     setLoadingStudents(true);
//     setStudents([]);
//     try {
//       const url = `${STUDENT_API_BASE}/${selectedClassId}/${selectedSectionId}`;
//       const response = await fetch(url);
//       const data = await response.json();
//       setStudents(data);
//     } catch (error) {
//       Alert.alert('Error', 'Failed to fetch students');
//     } finally {
//       setLoadingStudents(false);
//     }
//   };

//   const renderStudentItem = ({ item }) => (
//     <View style={styles.studentItem}>
//       <Text style={styles.studentText}>
//         {item.firstName} {item.lastName} (Roll: {item.roll_no})
//       </Text>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Select Class, Section and Date</Text>

//       <Text style={styles.label}>Class *</Text>
//       {loadingClasses ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedClassId}
//           onValueChange={handleClassChange}
//           style={styles.picker}
//         >
//           <Picker.Item label="Select Class" value={null} />
//           {classes.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Section *</Text>
//       {loadingSections ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={setSelectedSectionId}
//           style={styles.picker}
//           enabled={sections.length > 0}
//         >
//           <Picker.Item label="Select Section" value={null} />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Attendance Date</Text>
//       <TouchableOpacity onPress={() => setShowDatePicker(true)}>
//         <Text style={styles.dateText}>{formatDate(attendanceDate)}</Text>
//       </TouchableOpacity>
//       {showDatePicker && (
//         <DateTimePicker
//           value={attendanceDate}
//           mode="date"
//           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
//           onChange={handleDateChange}
//         />
//       )}

//       <View style={styles.buttonContainer}>
//         <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
//           <Text style={styles.searchButtonText}>Search Students</Text>
//         </TouchableOpacity>
//       </View>

//       {loadingStudents ? (
//         <ActivityIndicator size="large" color="#1e90ff" style={{ marginTop: 20 }} />
//       ) : (
//         <FlatList
//           data={students}
//           keyExtractor={item => item.id?.toString()}
//           renderItem={renderStudentItem}
//           ListEmptyComponent={<Text style={{ marginTop: 20 }}>No students found.</Text>}
//         />
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#fff'
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 5
//   },
//   picker: {
//     height: 50,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#ccc'
//   },
//   dateText: {
//     fontSize: 16,
//     paddingVertical: 10,
//     paddingHorizontal: 5,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 5,
//     marginBottom: 20,
//     color: '#333'
//   },
//   buttonContainer: {
//     marginTop: 10,
//     marginBottom: 20
//   },
//   searchButton: {
//     backgroundColor: '#1e90ff',
//     paddingVertical: 12,
//     borderRadius: 5
//   },
//   searchButtonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontSize: 16,
//     fontWeight: 'bold'
//   },
//   studentItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee'
//   },
//   studentText: {
//     fontSize: 15
//   }
// });

// export default StudentAttendance;






// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Alert,
//   Platform,
//   ActivityIndicator,
//   TouchableOpacity,
//   FlatList,
//   TextInput,
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import RadioForm from 'react-native-simple-radio-button';

// const StudentAttendance = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [attendanceDate, setAttendanceDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);
//   const [loadingStudents, setLoadingStudents] = useState(false);
//   const [students, setStudents] = useState([]);

//   const CLASS_URL = 'http://10.0.2.2:3000/class/class';
//   const SECTIONS_BY_CLASS_URL = 'http://10.0.2.2:3000/classSections/SectionsByClass';
//   const STUDENT_API_BASE = 'http://10.0.2.2:3000/student/getAllByActiveSessionClassSection';
//   const SAVE_ATTENDANCE_URL = 'http://10.0.2.2:3000/studentAttendance/saveAttendance';

//   const attendanceOptions = [
//     { label: 'Present', value: 'present' },
//     { label: 'Late', value: 'late' },
//     { label: 'Absent', value: 'absent' },
//     { label: 'Half Day', value: 'halfday' }
//   ];

//   useEffect(() => {
//     loadClasses();
//   }, []);

//   const loadClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       const formatted = data.map(cls => ({ id: cls.id, name: cls.Class }));
//       setClasses(formatted);
//     } catch (error) {
//       Alert.alert('Error', 'Failed to load classes');
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const loadSectionsByClass = async (classId) => {
//     try {
//       setLoadingSections(true);
//       const url = `${SECTIONS_BY_CLASS_URL}/${classId}`;
//       const response = await fetch(url);
//       const data = await response.json();
//       const formatted = data.map(sec => ({ id: sec.id, name: sec.Section }));
//       setSections(formatted);
//     } catch (error) {
//       Alert.alert('Error', 'Failed to load sections');
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const handleClassChange = (value) => {
//     setSelectedClassId(value);
//     setSelectedSectionId(null);
//     setSections([]);
//     setStudents([]);
//     if (value) {
//       loadSectionsByClass(value);
//     }
//   };

//   const handleDateChange = (event, selectedDate) => {
//     setShowDatePicker(false);
//     if (selectedDate) {
//       setAttendanceDate(selectedDate);
//     }
//   };

//   const formatDate = (date) => {
//     const day = date.getDate().toString().padStart(2, '0');
//     const month = (date.getMonth() + 1).toString().padStart(2, '0');
//     const year = date.getFullYear();
//     return `${year}-${month}-${day}`;
//   };

//   const handleSearch = async () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Please select both Class and Section.');
//       return;
//     }

//     setLoadingStudents(true);
//     setStudents([]);
//     try {
//       const url = `${STUDENT_API_BASE}/${selectedClassId}/${selectedSectionId}`;
//       const response = await fetch(url);
//       const data = await response.json();
//       const formattedStudents = data.map(student => ({
//         ...student,
//         attendance: 'present',  // default
//         note: ''
//       }));
//       setStudents(formattedStudents);
//     } catch (error) {
//       Alert.alert('Error', 'Failed to fetch students');
//     } finally {
//       setLoadingStudents(false);
//     }
//   };

//   const handleAttendanceChange = (index, value) => {
//     const updatedStudents = [...students];
//     updatedStudents[index].attendance = value;
//     setStudents(updatedStudents);
//   };

//   const handleNoteChange = (index, text) => {
//     const updatedStudents = [...students];
//     updatedStudents[index].note = text;
//     setStudents(updatedStudents);
//   };

//   const handleSaveAttendance = async () => {
//     try {
//       const attendanceData = students.map(student => ({
//         student_id: student.id,
//         attendance_type: student.attendance,
//         note: student.note,
//         date: formatDate(attendanceDate),
//         class_id: selectedClassId,
//         section_id: selectedSectionId
//       }));

//       const response = await fetch(SAVE_ATTENDANCE_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(attendanceData)
//       });

//       if (response.ok) {
//         Alert.alert('Success', 'Attendance saved successfully.');
//       } else {
//         Alert.alert('Error', 'Failed to save attendance.');
//       }
//     } catch (error) {
//       Alert.alert('Error', 'An error occurred while saving attendance.');
//     }
//   };

//   const renderStudentItem = ({ item, index }) => (
//     <View style={styles.studentItem}>
//       <Text style={styles.studentText}>
//         {item.firstName} {item.lastName} (Roll: {item.roll_no})
//       </Text>
//       <RadioForm
//         radio_props={attendanceOptions}
//         initial={attendanceOptions.findIndex(opt => opt.value === item.attendance)}
//         formHorizontal={true}
//         labelHorizontal={true}
//         buttonColor={'#1e90ff'}
//         selectedButtonColor={'#1e90ff'}
//         animation={true}
//         onPress={(value) => handleAttendanceChange(index, value)}
//         style={styles.radioGroup}
//         labelStyle={styles.radioLabel}
//       />
//       <TextInput
//         placeholder="Note"
//         value={item.note}
//         onChangeText={(text) => handleNoteChange(index, text)}
//         style={styles.noteInput}
//       />
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Select Class, Section and Date</Text>

//       <Text style={styles.label}>Class *</Text>
//       {loadingClasses ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedClassId}
//           onValueChange={handleClassChange}
//           style={styles.picker}
//         >
//           <Picker.Item label="Select Class" value={null} />
//           {classes.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Section *</Text>
//       {loadingSections ? (
//         <ActivityIndicator size="small" color="#0000ff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={setSelectedSectionId}
//           style={styles.picker}
//           enabled={sections.length > 0}
//         >
//           <Picker.Item label="Select Section" value={null} />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Attendance Date</Text>
//       <TouchableOpacity onPress={() => setShowDatePicker(true)}>
//         <Text style={styles.dateText}>{formatDate(attendanceDate)}</Text>
//       </TouchableOpacity>
//       {showDatePicker && (
//         <DateTimePicker
//           value={attendanceDate}
//           mode="date"
//           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
//           onChange={handleDateChange}
//         />
//       )}

//       <View style={styles.buttonContainer}>
//         <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
//           <Text style={styles.searchButtonText}>Search Students</Text>
//         </TouchableOpacity>
//       </View>

//       {loadingStudents ? (
//         <ActivityIndicator size="large" color="#1e90ff" style={{ marginTop: 20 }} />
//       ) : (
//         <>
//           <FlatList
//             data={students}
//             keyExtractor={item => item.id?.toString()}
//             renderItem={renderStudentItem}
//             ListEmptyComponent={<Text style={{ marginTop: 20 }}>No students found.</Text>}
//           />

//           {students.length > 0 && (
//             <TouchableOpacity onPress={handleSaveAttendance} style={styles.saveButton}>
//               <Text style={styles.searchButtonText}>Save Attendance</Text>
//             </TouchableOpacity>
//           )}
//         </>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: '#fff' },
//   title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
//   label: { fontSize: 16, marginBottom: 5 },
//   picker: { height: 50, marginBottom: 20 },
//   dateText: {
//     fontSize: 16, padding: 10, borderWidth: 1, borderColor: '#ccc',
//     borderRadius: 5, marginBottom: 20, color: '#333'
//   },
//   buttonContainer: { marginTop: 10, marginBottom: 20 },
//   searchButton: { backgroundColor: '#1e90ff', padding: 12, borderRadius: 5 },
//   searchButtonText: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
//   studentItem: {
//     padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee'
//   },
//   studentText: { fontSize: 15, marginBottom: 10 },
//   radioGroup: { marginBottom: 10 },
//   radioLabel: { fontSize: 13, marginRight: 10 },
//   noteInput: {
//     borderWidth: 1, borderColor: '#ccc', borderRadius: 5,
//     padding: 8, fontSize: 14
//   },
//   saveButton: {
//     backgroundColor: 'green', padding: 12, borderRadius: 5, marginTop: 20
//   }
// });

// export default StudentAttendance;



import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Platform,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import RadioForm from 'react-native-simple-radio-button';

const StudentAttendance = () => {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [attendanceDate, setAttendanceDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [loadingSections, setLoadingSections] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [students, setStudents] = useState([]);
  const [studentSessionId, setStudentSessionId] = useState(null);  // 🔹 store session_id

  const CLASS_URL = 'http://10.0.2.2:3000/class/class';
  const SECTIONS_BY_CLASS_URL = 'http://10.0.2.2:3000/classSections/SectionsByClass';
  const STUDENT_API_BASE = 'http://10.0.2.2:3000/student/getAllByActiveSessionClassSection';
  const SAVE_ATTENDANCE_URL = 'http://10.0.2.2:3000/studentAttendance/saveAttendance';

  const attendanceOptions = [
    { label: 'Present', value: 'present' },
    { label: 'Late', value: 'late' },
    { label: 'Absent', value: 'absent' },
    { label: 'Half Day', value: 'halfday' }
  ];

  useEffect(() => {
    loadClasses();
    loadSessionId();  // 🔹 Load session_id from AsyncStorage
  }, []);

  // 🔹 Fetch student_session_id from AsyncStorage
  const loadSessionId = async () => {
    try {
      const sessionId = await AsyncStorage.getItem('student_session_id');
      if (sessionId) {
        setStudentSessionId(sessionId);
        console.log("Loaded student_session_id:", sessionId);
      } else {
        Alert.alert("Session Error", "No student_session_id found. Please log in again.");
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load session ID');
    }
  };

  const loadClasses = async () => {
    try {
      const response = await fetch(CLASS_URL);
      const data = await response.json();
      const formatted = data.map(cls => ({ id: cls.id, name: cls.Class }));
      setClasses(formatted);
    } catch (error) {
      Alert.alert('Error', 'Failed to load classes');
    } finally {
      setLoadingClasses(false);
    }
  };

  const loadSectionsByClass = async (classId) => {
    try {
      setLoadingSections(true);
      const url = `${SECTIONS_BY_CLASS_URL}/${classId}`;
      const response = await fetch(url);
      const data = await response.json();
      const formatted = data.map(sec => ({ id: sec.id, name: sec.Section }));
      setSections(formatted);
    } catch (error) {
      Alert.alert('Error', 'Failed to load sections');
    } finally {
      setLoadingSections(false);
    }
  };

  const handleClassChange = (value) => {
    setSelectedClassId(value);
    setSelectedSectionId(null);
    setSections([]);
    setStudents([]);
    if (value) {
      loadSectionsByClass(value);
    }
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setAttendanceDate(selectedDate);
    }
  };

  const formatDate = (date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${year}-${month}-${day}`;
  };

  const handleSearch = async () => {
    if (!selectedClassId || !selectedSectionId) {
      Alert.alert('Validation', 'Please select both Class and Section.');
      return;
    }

    setLoadingStudents(true);
    setStudents([]);
    try {
      const url = `${STUDENT_API_BASE}/${selectedClassId}/${selectedSectionId}`;
      const response = await fetch(url);
      const data = await response.json();
      const formattedStudents = data.map(student => ({
        ...student,
        attendance: 'present',  // default
        note: ''
      }));
      setStudents(formattedStudents);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch students');
    } finally {
      setLoadingStudents(false);
    }
  };

  const handleAttendanceChange = (index, value) => {
    const updatedStudents = [...students];
    updatedStudents[index].attendance = value;
    setStudents(updatedStudents);
  };

  const handleNoteChange = (index, text) => {
    const updatedStudents = [...students];
    updatedStudents[index].note = text;
    setStudents(updatedStudents);
  };

  const handleSaveAttendance = async () => {
    if (!studentSessionId) {
      Alert.alert('Error', 'No session ID found.');
      return;
    }

    try {
      const attendanceData = students.map(student => ({
        student_id: student.id,
        attendance_type: student.attendance,
        note: student.note,
        date: formatDate(attendanceDate),
        class_id: selectedClassId,
        section_id: selectedSectionId,
        student_session_id: studentSessionId  // 🔹 Include session_id here
      }));

      const response = await fetch(SAVE_ATTENDANCE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attendanceData)
      });

      if (response.ok) {
        Alert.alert('Success', 'Attendance saved successfully.');
      } else {
        Alert.alert('Error', 'Failed to save attendance.');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred while saving attendance.');
    }
  };

  const renderStudentItem = ({ item, index }) => (
    <View style={styles.studentItem}>
      <Text style={styles.studentText}>
        {item.firstName} {item.lastName} (Roll: {item.roll_no})
      </Text>
      <RadioForm
        radio_props={attendanceOptions}
        initial={attendanceOptions.findIndex(opt => opt.value === item.attendance)}
        formHorizontal={true}
        labelHorizontal={true}
        buttonColor={'#1e90ff'}
        selectedButtonColor={'#1e90ff'}
        animation={true}
        onPress={(value) => handleAttendanceChange(index, value)}
        style={styles.radioGroup}
        labelStyle={styles.radioLabel}
      />
      <TextInput
        placeholder="Note"
        value={item.note}
        onChangeText={(text) => handleNoteChange(index, text)}
        style={styles.noteInput}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Class, Section and Date</Text>

      <Text style={styles.label}>Class *</Text>
      {loadingClasses ? (
        <ActivityIndicator size="small" color="#0000ff" />
      ) : (
        <Picker
          selectedValue={selectedClassId}
          onValueChange={handleClassChange}
          style={styles.picker}
        >
          <Picker.Item label="Select Class" value={null} />
          {classes.map(cls => (
            <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
          ))}
        </Picker>
      )}

      <Text style={styles.label}>Section *</Text>
      {loadingSections ? (
        <ActivityIndicator size="small" color="#0000ff" />
      ) : (
        <Picker
          selectedValue={selectedSectionId}
          onValueChange={setSelectedSectionId}
          style={styles.picker}
          enabled={sections.length > 0}
        >
          <Picker.Item label="Select Section" value={null} />
          {sections.map(sec => (
            <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
          ))}
        </Picker>
      )}

      <Text style={styles.label}>Attendance Date</Text>
      <TouchableOpacity onPress={() => setShowDatePicker(true)}>
        <Text style={styles.dateText}>{formatDate(attendanceDate)}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={attendanceDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
        />
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Search Students</Text>
        </TouchableOpacity>
      </View>

      {loadingStudents ? (
        <ActivityIndicator size="large" color="#1e90ff" style={{ marginTop: 20 }} />
      ) : (
        <>
          <FlatList
            data={students}
            renderItem={renderStudentItem}
            keyExtractor={item => item.id.toString()}
          />
          {students.length > 0 && (
            <TouchableOpacity onPress={handleSaveAttendance} style={styles.saveButton}>
              <Text style={styles.saveButtonText}>Save Attendance</Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 16, marginVertical: 8 },
  picker: { backgroundColor: '#f0f0f0', marginBottom: 10 },
  dateText: { fontSize: 16, padding: 8, backgroundColor: '#f0f0f0', marginBottom: 10 },
  buttonContainer: { marginTop: 10, alignItems: 'center' },
  searchButton: { backgroundColor: '#1e90ff', padding: 10, borderRadius: 8 },
  searchButtonText: { color: '#fff', fontSize: 16 },
  studentItem: { padding: 10, borderBottomWidth: 1, borderColor: '#ddd' },
  studentText: { fontSize: 16, marginBottom: 8 },
  radioGroup: { marginBottom: 8 },
  radioLabel: { fontSize: 14, marginRight: 10 },
  noteInput: { backgroundColor: '#f9f9f9', padding: 8, borderRadius: 5 },
  saveButton: { backgroundColor: 'green', padding: 12, marginVertical: 16, borderRadius: 8, alignItems: 'center' },
  saveButtonText: { color: '#fff', fontSize: 16 },
});

export default StudentAttendance;
