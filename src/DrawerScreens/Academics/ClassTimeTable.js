// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   Alert,
//   StyleSheet,
//   ScrollView,
// } from "react-native";
// import { Picker } from "@react-native-picker/picker";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import { IconButton } from "react-native-paper";

// const ClassTimetable = () => {
//   const [selectedClass, setSelectedClass] = useState("1");
//   const [selectedSection, setSelectedSection] = useState("Emerald");
//   const [selectedGroup, setSelectedGroup] = useState("abc");
//   const [selectedDay, setSelectedDay] = useState("Monday");
//   const [timetable, setTimetable] = useState([]);
//   const [timePickerVisible, setTimePickerVisible] = useState(null);

//   const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

//   const addNewRow = () => {
//     setTimetable([
//       ...timetable,
//       { id: Date.now(), subject: "Marathi", teacher: "Atish Channavar", timeFrom: "1:30 PM", timeTo: "2:30 PM", roomNo: "" },
//     ]);
//   };

//   const deleteRow = (id) => {
//     setTimetable(timetable.filter((item) => item.id !== id));
//   };

//   const showTimePicker = (id, field) => {
//     setTimePickerVisible({ id, field });
//   };

//   const handleTimeChange = (event, selectedTime) => {
//     if (selectedTime) {
//       const newTimetable = timetable.map((item) =>
//         item.id === timePickerVisible.id
//           ? { ...item, [timePickerVisible.field]: selectedTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
//           : item
//       );
//       setTimetable(newTimetable);
//     }
//     setTimePickerVisible(null);
//   };

//   const saveTimetable = () => {
//     Alert.alert("Success", "Timetable saved successfully!");
//   };

//   return (
//     <ScrollView style={styles.container}>
//       {/* Class, Section, Subject Group Dropdowns */}
//       <Text style={styles.label}>Class</Text>
//       <Picker selectedValue={selectedClass} onValueChange={(itemValue) => setSelectedClass(itemValue)} style={styles.picker}>
//         <Picker.Item label="Class 1" value="1" />
//         <Picker.Item label="Class 2" value="2" />
//       </Picker>

//       <Text style={styles.label}>Section</Text>
//       <Picker selectedValue={selectedSection} onValueChange={(itemValue) => setSelectedSection(itemValue)} style={styles.picker}>
//         <Picker.Item label="Emerald" value="Emerald" />
//         <Picker.Item label="Ruby" value="Ruby" />
//       </Picker>

//       <Text style={styles.label}>Subject Group</Text>
//       <Picker selectedValue={selectedGroup} onValueChange={(itemValue) => setSelectedGroup(itemValue)} style={styles.picker}>
//         <Picker.Item label="ABC" value="abc" />
//         <Picker.Item label="XYZ" value="xyz" />
//       </Picker>

//       {/* Day Tabs */}
//       <View style={styles.tabContainer}>
//   <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//     {days.map((day) => (
//       <TouchableOpacity
//         key={day}
//         style={[styles.tab, selectedDay === day && styles.activeTab]}
//         onPress={() => setSelectedDay(day)}
//       >
//         <Text style={[styles.tabText, selectedDay === day && styles.activeTabText]}>
//           {day}
//         </Text>
//       </TouchableOpacity>
//     ))}
//   </ScrollView>
// </View>


//       {/* Timetable List */}
//       <FlatList
//         data={timetable}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.row}>
//             <TextInput style={styles.input} value={item.subject} editable={false} />
//             <TextInput style={styles.input} value={item.teacher} editable={false} />
//             <TouchableOpacity style={styles.timeButton} onPress={() => showTimePicker(item.id, "timeFrom")}>
//               <Text>{item.timeFrom}</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.timeButton} onPress={() => showTimePicker(item.id, "timeTo")}>
//               <Text>{item.timeTo}</Text>
//             </TouchableOpacity>
//             <TextInput style={styles.roomInput} placeholder="Room No" value={item.roomNo} onChangeText={(text) => {
//               const newTimetable = timetable.map((t) => (t.id === item.id ? { ...t, roomNo: text } : t));
//               setTimetable(newTimetable);
//             }} />
//             <IconButton icon="delete" color="red" size={20} onPress={() => deleteRow(item.id)} />
//           </View>
//         )}
//       />

//       {/* Time Picker */}
//       {timePickerVisible && (
//         <DateTimePicker value={new Date()} mode="time" display="default" onChange={handleTimeChange} />
//       )}

//       {/* Add & Save Buttons */}
//       <TouchableOpacity style={styles.addButton} onPress={addNewRow}>
//         <Text style={styles.buttonText}>+ Add New</Text>
//       </TouchableOpacity>
//       <TouchableOpacity style={styles.saveButton} onPress={saveTimetable}>
//         <Text style={styles.buttonText}>Save</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// // Styles
// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   label: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
//   picker: { height: 50, borderWidth: 1, borderColor: "#ccc", marginBottom: 10 },
//   tabContainer: { 
//     flexDirection: "row", 
//     marginBottom: 10, 
//     backgroundColor: "#f8f9fa", 
//     paddingVertical: 10 
//   },
//   tab: { 
//     paddingVertical: 10, 
//     paddingHorizontal: 15, 
//     borderRadius: 5, 
//     marginHorizontal: 5, 
//     backgroundColor: "#e0e0e0" 
//   },
//   activeTab: { 
//     backgroundColor: "#007bff" 
//   },
//   activeTabText: { 
//     color: "#fff", 
//     fontWeight: "bold" 
//   },
//   tabText: { 
//     fontSize: 14 
//   },
  
//   row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
//   input: { flex: 2, borderWidth: 1, borderColor: "#ccc", padding: 8, marginRight: 5 },
//   timeButton: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8, alignItems: "center" },
//   roomInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8 },
//   addButton: { backgroundColor: "#28a745", padding: 15, alignItems: "center", borderRadius: 5, marginTop: 10 },
//   saveButton: { backgroundColor: "#007bff", padding: 15, alignItems: "center", borderRadius: 5, marginTop: 10 },
//   buttonText: { color: "#fff", fontWeight: "bold" },
// });

// export default ClassTimetable;




// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   Alert,
//   StyleSheet,
//   ScrollView,
//   ActivityIndicator,
// } from "react-native";
// import { Picker } from "@react-native-picker/picker";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import { IconButton } from "react-native-paper";
// import API_ENDPOINTS from "../../Api/ApiConfig";

// const ClassTimetable = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);
//   const [timetable, setTimetable] = useState([]);
//   const [timePickerVisible, setTimePickerVisible] = useState(null);

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch(API_ENDPOINTS.CLASS_URL);
//       const data = await res.json();
//       setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load classes");
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const fetchSections = async (classId) => {
//     try {
//       setLoadingSections(true);
//       setSections([]);
//       setSelectedSectionId(null);
//       const res = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
//       const data = await res.json();
//       setSections(data.map(sec => ({ id: sec.id, name: sec.Section })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load sections");
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const addNewRow = () => {
//     setTimetable([...timetable, { id: Date.now(), subject: "Marathi", teacher: "Atish Channavar", timeFrom: "1:30 PM", timeTo: "2:30 PM", roomNo: "" }]);
//   };

//   const deleteRow = (id) => {
//     setTimetable(timetable.filter(item => item.id !== id));
//   };

//   const showTimePicker = (id, field) => {
//     setTimePickerVisible({ id, field });
//   };

//   const handleTimeChange = (event, selectedTime) => {
//     if (selectedTime) {
//       const newTimetable = timetable.map(item =>
//         item.id === timePickerVisible.id
//           ? { ...item, [timePickerVisible.field]: selectedTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
//           : item
//       );
//       setTimetable(newTimetable);
//     }
//     setTimePickerVisible(null);
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.label}>Class</Text>
//       {loadingClasses ? (
//         <ActivityIndicator size="large" color="#007bff" />
//       ) : (
//         <Picker
//           selectedValue={selectedClassId}
//           onValueChange={(itemValue) => {
//             setSelectedClassId(itemValue);
//             fetchSections(itemValue);
//           }}
//           style={styles.picker}
//         >
//           <Picker.Item label="Select a class" value={null} />
//           {classes.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//           ))}
//         </Picker>
//       )}

//       <Text style={styles.label}>Section</Text>
//       {loadingSections ? (
//         <ActivityIndicator size="large" color="#007bff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={setSelectedSectionId}
//           style={styles.picker}
//           enabled={sections.length > 0}
//         >
//           <Picker.Item label="Select a section" value={null} />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//           ))}
//         </Picker>
//       )}

//       <FlatList
//         data={timetable}
//         keyExtractor={item => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.row}>
//             <TextInput style={styles.input} value={item.subject} editable={false} />
//             <TextInput style={styles.input} value={item.teacher} editable={false} />
//             <TouchableOpacity style={styles.timeButton} onPress={() => showTimePicker(item.id, "timeFrom")}>
//               <Text>{item.timeFrom}</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.timeButton} onPress={() => showTimePicker(item.id, "timeTo")}>
//               <Text>{item.timeTo}</Text>
//             </TouchableOpacity>
//             <TextInput
//               style={styles.roomInput}
//               placeholder="Room No"
//               value={item.roomNo}
//               onChangeText={(text) => {
//                 const newTimetable = timetable.map(t => t.id === item.id ? { ...t, roomNo: text } : t);
//                 setTimetable(newTimetable);
//               }}
//             />
//             <IconButton icon="delete" color="red" size={20} onPress={() => deleteRow(item.id)} />
//           </View>
//         )}
//       />

//       {timePickerVisible && (
//         <DateTimePicker value={new Date()} mode="time" display="default" onChange={handleTimeChange} />
//       )}

//       <TouchableOpacity style={styles.addButton} onPress={addNewRow}>
//         <Text style={styles.buttonText}>+ Add New</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   label: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
//   picker: { height: 50, borderWidth: 1, borderColor: "#ccc", marginBottom: 10 },
//   row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
//   input: { flex: 2, borderWidth: 1, borderColor: "#ccc", padding: 8, marginRight: 5 },
//   timeButton: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8, alignItems: "center" },
//   roomInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8 },
//   addButton: { backgroundColor: "#28a745", padding: 15, alignItems: "center", borderRadius: 5, marginTop: 10 },
//   buttonText: { color: "#fff", fontWeight: "bold" },
// });

// export default ClassTimetable;  


 

// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   Alert,
//   StyleSheet,
//   ScrollView,
//   ActivityIndicator,
// } from "react-native";
// import { Picker } from "@react-native-picker/picker";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import { IconButton } from "react-native-paper";
// import API_ENDPOINTS from "../../Api/ApiConfig";

// const ClassTimetable = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [subjectGroups, setSubjectGroups] = useState([]);

//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [selectedSubjectGroupId, setSelectedSubjectGroupId] = useState(null);

//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);
//   const [loadingSubjectGroups, setLoadingSubjectGroups] = useState(false);

//   const [timetable, setTimetable] = useState([]);
//   const [timePickerVisible, setTimePickerVisible] = useState(null);

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch(API_ENDPOINTS.CLASS_URL);
//       const data = await res.json();
//       setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load classes");
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const fetchSections = async (classId) => {
//     try {
//       setLoadingSections(true);
//       setSections([]);
//       setSelectedSectionId(null);
//       setSelectedSubjectGroupId(null);
//       const res = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
//       const data = await res.json();
//       setSections(data.map(sec => ({ id: sec.id, name: sec.Section })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load sections");
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const fetchSubjectGroups = async (classId, sectionId) => {
//     try {
//       setLoadingSubjectGroups(true);
//       setSubjectGroups([]);
//       setSelectedSubjectGroupId(null);
//       const res = await fetch(`${API_ENDPOINTS.SUBJECT_GROUP_URL}?classId=${classId}&sectionId=${sectionId}`);
//       const data = await res.json();
//       setSubjectGroups(data.map(group => ({ id: group.id, name: group.SubjectGroup })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load subject groups");
//     } finally {
//       setLoadingSubjectGroups(false);
//     }
//   };

//   const addNewRow = () => {
//     setTimetable([
//       ...timetable,
//       {
//         id: Date.now(),
//         subject: "",
//         teacher: "",
//         timeFrom: "00:00 AM",
//         timeTo: "00:00 AM",
//         roomNo: "",
//       },
//     ]);
//   };

//   return (
//     <ScrollView style={styles.container}>
//       {/* Class Picker */}
//       <Text style={styles.label}>Class</Text>
//       {loadingClasses ? (
//         <ActivityIndicator size="large" color="#007bff" />
//       ) : (
//         <Picker
//           selectedValue={selectedClassId}
//           onValueChange={(itemValue) => {
//             setSelectedClassId(itemValue);
//             fetchSections(itemValue);
//           }}
//           style={styles.picker}
//         >
//           <Picker.Item label="Select a class" value={null} />
//           {classes.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//           ))}
//         </Picker>
//       )}

//       {/* Section Picker */}
//       <Text style={styles.label}>Section</Text>
//       {loadingSections ? (
//         <ActivityIndicator size="large" color="#007bff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={(itemValue) => {
//             setSelectedSectionId(itemValue);
//             fetchSubjectGroups(selectedClassId, itemValue);
//           }}
//           style={styles.picker}
//           enabled={sections.length > 0}
//         >
//           <Picker.Item label="Select a section" value={null} />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//           ))}
//         </Picker>
//       )}

//       {/* Subject Group Picker */}
//       <Text style={styles.label}>Subject Group</Text>
//       {loadingSubjectGroups ? (
//         <ActivityIndicator size="large" color="#007bff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSubjectGroupId}
//           onValueChange={setSelectedSubjectGroupId}
//           style={styles.picker}
//           enabled={subjectGroups.length > 0}
//         >
//           <Picker.Item label="Select a subject group" value={null} />
//           {subjectGroups.map(group => (
//             <Picker.Item key={group.id} label={group.name} value={group.id} />
//           ))}
//         </Picker>
//       )}

//       {/* Timetable List */}
//       <FlatList
//         data={timetable}
//         keyExtractor={item => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.row}>
//             <TextInput style={styles.input} value={item.subject} placeholder="Subject" />
//             <TextInput style={styles.input} value={item.teacher} placeholder="Teacher" />
//             <TextInput style={styles.timeInput} value={item.timeFrom} placeholder="From" />
//             <TextInput style={styles.timeInput} value={item.timeTo} placeholder="To" />
//             <TextInput
//               style={styles.roomInput}
//               placeholder="Room No"
//               value={item.roomNo}
//               onChangeText={(text) => {
//                 const newTimetable = timetable.map(t => t.id === item.id ? { ...t, roomNo: text } : t);
//                 setTimetable(newTimetable);
//               }}
//             />
//             <IconButton icon="delete" color="red" size={20} onPress={() => setTimetable(timetable.filter(t => t.id !== item.id))} />
//           </View>
//         )}
//       />

//       <TouchableOpacity style={styles.addButton} onPress={addNewRow}>
//         <Text style={styles.buttonText}>+ Add New</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   label: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
//   picker: { height: 50, borderWidth: 1, borderColor: "#ccc", marginBottom: 10 },
//   row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
//   input: { flex: 2, borderWidth: 1, borderColor: "#ccc", padding: 8, marginRight: 5 },
//   timeInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8, textAlign: "center" },
//   roomInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8 },
//   addButton: { backgroundColor: "#28a745", padding: 15, alignItems: "center", borderRadius: 5, marginTop: 10 },
//   buttonText: { color: "#fff", fontWeight: "bold" },
// });

// export default ClassTimetable;



// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,  
//   TouchableOpacity,
//   FlatList,
//   Alert,
//   StyleSheet,
//   ScrollView,
//   ActivityIndicator,
//   TextInput,
// } from "react-native";
// import { IconButton } from "react-native-paper";
// import { Picker } from "@react-native-picker/picker"
// import API_ENDPOINTS from "../../Api/ApiConfig";

// const ClassTimetable = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [subjectGroups, setSubjectGroups] = useState([]);

//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [selectedClassSectionId, setSelectedClassSectionId] = useState(null);
//   const [selectedSubjectGroupId, setSelectedSubjectGroupId] = useState(null);

//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);
//   const [loadingSubjectGroups, setLoadingSubjectGroups] = useState(false);

//   const [timetable, setTimetable] = useState([]);

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch(API_ENDPOINTS.CLASS_URL);
//       const data = await res.json();
//       setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load classes");
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const fetchSections = async (classId) => {
//     try {
//       setLoadingSections(true);
//       setSections([]);
//       setSelectedSectionId(null);
//       setSelectedSubjectGroupId(null);
//       const res = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
//       const data = await res.json();
//       setSections(data.map(sec => ({ id: sec.id, name: sec.Section, classSectionId: sec.classSection_id })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load sections");
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const fetchSubjectGroups = async (classSectionId) => {
//     try {
//       setLoadingSubjectGroups(true);
//       setSubjectGroups([]);
//       setSelectedSubjectGroupId(null);
//       const res = await fetch(`${API_ENDPOINTS.SUBJECT_GROUP_URL}?classSectionId=${classSectionId}`);
//       const data = await res.json();
//       setSubjectGroups(data.map(group => ({ id: group.id, name: group.subjectGroup_id })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load subject groups");
//     } finally {
//       setLoadingSubjectGroups(false);
//     }
//   };

//   const addNewRow = () => {
//     setTimetable([
//       ...timetable,
//       {
//         id: Date.now(),
//         subject: "",
//         teacher: "",
//         timeFrom: "00:00 AM",
//         timeTo: "00:00 AM",
//         roomNo: "",
//       },
//     ]);
//   };

//   return (
//     <ScrollView style={styles.container}>
//       {/* Class Picker */}
//       <Text style={styles.label}>Class</Text>
//       {loadingClasses ? (
//         <ActivityIndicator size="large" color="#007bff" />
//       ) : (
//         <Picker
//           selectedValue={selectedClassId}
//           onValueChange={(itemValue) => {
//             setSelectedClassId(itemValue);
//             fetchSections(itemValue);
//           }}
//           style={styles.picker}
//         >
//           <Picker.Item label="Select a class" value={null} />
//           {classes.map(cls => (
//             <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//           ))}
//         </Picker>
//       )}

//       {/* Section Picker */}
//       <Text style={styles.label}>Section</Text>
//       {loadingSections ? (
//         <ActivityIndicator size="large" color="#007bff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSectionId}
//           onValueChange={(itemValue, itemIndex) => {
//             setSelectedSectionId(itemValue);
//             setSelectedClassSectionId(sections[itemIndex - 1]?.classSectionId);
//             fetchSubjectGroups(sections[itemIndex - 1]?.classSectionId);
//           }}
//           style={styles.picker}
//           enabled={sections.length > 0}
//         >
//           <Picker.Item label="Select a section" value={null} />
//           {sections.map(sec => (
//             <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//           ))}
//         </Picker>
//       )}

//       {/* Subject Group Picker */}
//       <Text style={styles.label}>Subject Group</Text>
//       {loadingSubjectGroups ? (
//         <ActivityIndicator size="large" color="#007bff" />
//       ) : (
//         <Picker
//           selectedValue={selectedSubjectGroupId}
//           onValueChange={setSelectedSubjectGroupId}
//           style={styles.picker}
//           enabled={subjectGroups.length > 0}
//         >
//           <Picker.Item label="Select a subject group" value={null} />
//           {subjectGroups.map(group => (
//             <Picker.Item key={group.id} label={`Group ${group.name}`} value={group.id} />
//           ))}
//         </Picker>
//       )}

//       {/* Timetable List */}
//       <FlatList
//         data={timetable}
//         keyExtractor={item => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.row}>
//             <TextInput style={styles.input} value={item.subject} placeholder="Subject" />
//             <TextInput style={styles.input} value={item.teacher} placeholder="Teacher" />
//             <TextInput style={styles.timeInput} value={item.timeFrom} placeholder="From" />
//             <TextInput style={styles.timeInput} value={item.timeTo} placeholder="To" />
//             <TextInput
//               style={styles.roomInput}
//               placeholder="Room No"
//               value={item.roomNo}
//               onChangeText={(text) => {
//                 const newTimetable = timetable.map(t => t.id === item.id ? { ...t, roomNo: text } : t);
//                 setTimetable(newTimetable);
//               }}
//             />
//             <IconButton icon="delete" color="red" size={20} onPress={() => setTimetable(timetable.filter(t => t.id !== item.id))} />
//           </View>
//         )}
//       />

//       <TouchableOpacity style={styles.addButton} onPress={addNewRow}>
//         <Text style={styles.buttonText}>+ Add New</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   label: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
//   picker: { height: 50, borderWidth: 1, borderColor: "#ccc", marginBottom: 10 },
//   row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
//   input: { flex: 2, borderWidth: 1, borderColor: "#ccc", padding: 8, marginRight: 5 },
//   timeInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8, textAlign: "center" },
//   roomInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8 },
//   addButton: { backgroundColor: "#28a745", padding: 15, alignItems: "center", borderRadius: 5, marginTop: 10 },
//   buttonText: { color: "#fff", fontWeight: "bold" },
// });

// export default ClassTimetable;



import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { IconButton } from "react-native-paper";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API_ENDPOINTS from "../../Api/ApiConfig";

const ClassTimetable = () => {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [subjectGroups, setSubjectGroups] = useState([]);

  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [selectedClassSectionId, setSelectedClassSectionId] = useState(null);
  const [selectedSubjectGroupId, setSelectedSubjectGroupId] = useState(null);

  const [loadingClasses, setLoadingClasses] = useState(true);
  const [loadingSections, setLoadingSections] = useState(false);
  const [loadingSubjectGroups, setLoadingSubjectGroups] = useState(false);
  const [sessionId, setSessionId] = useState(null);

  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    fetchClasses();
    loadSessionId();
  }, []);

  const loadSessionId = async () => {
    try {
      const authData = await AsyncStorage.getItem("@auth");
      if (authData) {
        const parsed = JSON.parse(authData);
        setSessionId(parsed.user.session_id);
        console.log("✅ Session ID loaded:", parsed.user.session_id);
      } else {
        Alert.alert("Error", "No user data found in storage.");
      }
    } catch (err) {
      console.error("❌ Failed to load session_id", err);
      Alert.alert("Error", "Failed to load session information.");
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await fetch(API_ENDPOINTS.CLASS_URL);
      const data = await res.json();
      setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
    } catch (error) {
      Alert.alert("Error", "Failed to load classes");
    } finally {
      setLoadingClasses(false);
    }
  };

  const fetchSections = async (classId) => {
    try {
      setLoadingSections(true);
      setSections([]);
      setSelectedSectionId(null);
      setSelectedSubjectGroupId(null);
      const res = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
      const data = await res.json();
      setSections(data.map(sec => ({
        id: sec.id,
        name: sec.Section,
        classSectionId: sec.classSection_id
      })));
    } catch (error) {
      Alert.alert("Error", "Failed to load sections");
    } finally {
      setLoadingSections(false);
    }
  };

  const fetchSubjectGroups = async (classSectionId) => {
    if (!sessionId) {
      Alert.alert("Error", "Session ID not loaded.");
      return;
    }

    try {
      setLoadingSubjectGroups(true);
      setSubjectGroups([]);
      setSelectedSubjectGroupId(null);

      const url = `${API_ENDPOINTS.SUBJECT_GROUP_URL}/${sessionId}`;
      console.log("📡 Fetching subject groups from URL:", url);

      const res = await fetch(url);
      const result = await res.json();

      console.log("📥 Subject Group API response:", result);

      if (!result.success || !Array.isArray(result.data)) {
        throw new Error("Invalid API response");
      }

      const groups = result.data.map((item) => ({
        id: item.subjectGroup?.id ?? 0,
        name: item.subjectGroup?.SubjectGroupName ?? `Group ${item.subjectGroup?.id ?? "?"}`,
      }));

      setSubjectGroups(groups);
    } catch (error) {
      console.error("🔥 Error fetching subject groups:", error);
      Alert.alert("Error", "Failed to load subject groups");
    } finally {
      setLoadingSubjectGroups(false);
    }
  };

  const addNewRow = () => {
    setTimetable([
      ...timetable,
      {
        id: Date.now(),
        subject: "",
        teacher: "",
        timeFrom: "00:00 AM",
        timeTo: "00:00 AM",
        roomNo: "",
      },
    ]);
  };

  if (!sessionId) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Loading session info...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Class</Text>
      {loadingClasses ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <Picker
          selectedValue={selectedClassId}
          onValueChange={(itemValue) => {
            setSelectedClassId(itemValue);
            fetchSections(itemValue);
          }}
          style={styles.picker}
        >
          <Picker.Item label="Select a class" value={null} />
          {classes.map(cls => (
            <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
          ))}
        </Picker>
      )}

      <Text style={styles.label}>Section</Text>
      {loadingSections ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <Picker
          selectedValue={selectedSectionId}
          onValueChange={(itemValue) => {
            setSelectedSectionId(itemValue);
            const selectedSection = sections.find(sec => sec.id === itemValue);
            if (selectedSection) {
              console.log("✅Selected Section ID:", selectedSection.id);
              console.log("📌 Class Section ID:", selectedSection.classSectionId);
              setSelectedClassSectionId(selectedSection.classSectionId);
              fetchSubjectGroups(selectedSection.classSectionId);
            }
          }}
          style={styles.picker}
          enabled={sections.length > 0}
        >
          <Picker.Item label="Select a section" value={null} />
          {sections.map(sec => (
            <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
          ))}
        </Picker>
      )}

      <Text style={styles.label}>Subject Group</Text>
      {loadingSubjectGroups ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <Picker
          selectedValue={selectedSubjectGroupId}
          onValueChange={setSelectedSubjectGroupId}
          style={styles.picker}
          enabled={subjectGroups.length > 0}
        >
          <Picker.Item label="Select a subject group" value={null} />
          {subjectGroups.map(group => (
            <Picker.Item key={group.id} label={group.name} value={group.id} />
          ))}
        </Picker>
      )}

      <FlatList
        data={timetable}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <TextInput style={styles.input} value={item.subject} placeholder="Subject" />
            <TextInput style={styles.input} value={item.teacher} placeholder="Teacher" />
            <TextInput style={styles.timeInput} value={item.timeFrom} placeholder="From" />
            <TextInput style={styles.timeInput} value={item.timeTo} placeholder="To" />
            <TextInput
              style={styles.roomInput}
              placeholder="Room No"
              value={item.roomNo}
              onChangeText={(text) => {
                const newTimetable = timetable.map(t => t.id === item.id ? { ...t, roomNo: text } : t);
                setTimetable(newTimetable);
              }}
            />
            <IconButton icon="delete" color="red" size={20} onPress={() => setTimetable(timetable.filter(t => t.id !== item.id))} />
          </View>
        )}
      />

      <TouchableOpacity style={styles.addButton} onPress={addNewRow}>
        <Text style={styles.buttonText}>+ Add New</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
  picker: { height: 50, borderWidth: 1, borderColor: "#ccc", marginBottom: 10 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  input: { flex: 2, borderWidth: 1, borderColor: "#ccc", padding: 8, marginRight: 5 },
  timeInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8, textAlign: "center" },
  roomInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8 },
  addButton: { backgroundColor: "#28a745", padding: 15, alignItems: "center", borderRadius: 5, marginTop: 10 },
  buttonText: { color: "#fff", fontWeight: "bold" },
});

export default ClassTimetable;                                                                         
 









