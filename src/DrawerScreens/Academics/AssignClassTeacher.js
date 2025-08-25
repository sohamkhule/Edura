// import React, { useContext, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
// } from 'react-native';
// import { RadioButton, Menu, Button, Provider } from 'react-native-paper';
// import { AuthContext } from '../../Context/authContext';

// const API_BASE_URL = 'https://edura.rademo.in/api'; // Update if needed

// const AssignClassTeacherScreen = () => {
//   const authContext = useContext(AuthContext);
//   const [state] = authContext;
//   const sessionId = state?.user?.session_id;

//   const [teacherList, setTeacherList] = useState([]);
//   const [selectedTeacher, setSelectedTeacher] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const [classList, setClassList] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [classMenuVisible, setClassMenuVisible] = useState(false);

//   const [sectionList, setSectionList] = useState([]);
//   const [selectedSection, setSelectedSection] = useState(null);
//   const [sectionMenuVisible, setSectionMenuVisible] = useState(false);

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   useEffect(() => {
//     if (selectedClass?.id) {
//       fetchSections(selectedClass.id);
//     }
//   }, [selectedClass]);

//   useEffect(() => {
//     if (sessionId) {
//       setLoading(true);
//       fetch(`${API_BASE_URL}/classTeacher/getAllClassTeacher/${sessionId}`)
//         .then(res => res.json())
//         .then(data => {
//           setTeacherList(data);
//           setLoading(false);
//         })
//         .catch(err => {
//           console.error('Error fetching teachers:', err);
//           setLoading(false);
//         });
//     }
//   }, [sessionId]);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch(`${API_BASE_URL}/class/class`);
//       const data = await res.json();
//       setClassList(data.map(cls => ({ id: cls.id, name: cls.Class })));
//     } catch (err) {
//       console.error('Error fetching classes:', err);
//     }
//   };

//   const fetchSections = async classId => {
//     try {
//       setSectionList([]);
//       setSelectedSection(null);
//       const res = await fetch(`${API_BASE_URL}/classSections/SectionsByClass/${classId}`);
//       const data = await res.json();
//       setSectionList(data.map(sec => ({ id: sec.id, name: sec.Section })));
//     } catch (err) {
//       console.error('Error fetching sections:', err);
//     }
//   };

//   const assignClassTeacher = () => {
//     if (!selectedClass || !selectedSection || !selectedTeacher) {
//       Alert.alert('Error', 'Please select class, section, and a teacher.');
//       return;
//     }

//     // Show confirmation alert with selected IDs
//     Alert.alert(
//       'Confirm Assignment',
//       `Are you sure you want to assign the following?\n\nStaff ID: ${selectedTeacher}\nClass ID: ${selectedClass?.id}\nSection ID: ${selectedSection?.id}\nSession ID: ${sessionId}`,
//       [
//         {
//           text: 'Cancel',
//           style: 'cancel',
//         },
//         {
//           text: 'Confirm',
//           onPress: async () => {
//             try {
//               setLoading(true);
//               const res = await fetch(`${API_BASE_URL}/classTeacher/assignClassTeacher`, {
//                 method: 'POST',
//                 headers: {
//                   'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                   staff_id: selectedTeacher,
//                   Class: selectedClass.id,
//                   Section: selectedSection.id,
//                   session_id: sessionId,
//                 }),
//               });

//               setLoading(false);

//               if (res.ok) {
//                 Alert.alert('Success', 'Teacher successfully assigned!');
//                 setSelectedTeacher(null);
//               } else {
//                 Alert.alert('Error', 'Assignment failed.');
//               }
//             } catch (error) {
//               setLoading(false);
//               Alert.alert('Error', 'Failed to assign teacher.');
//               console.error('Assign error:', error);
//             }
//           },
//         },
//       ]
//     );
//   };

//   const renderTeacherItem = ({ item }) => {
//     const staffId = item?.staff_id;
//     const fullName = `${item?.StaffInfo?.firstName || ''} ${item?.StaffInfo?.lastName || ''}`;
//     const isSelected = selectedTeacher === staffId;

//     return (
//       <TouchableOpacity
//         style={styles.teacherItem}
//         onPress={() => setSelectedTeacher(staffId)}
//       >
//         <RadioButton
//           value={staffId}
//           status={isSelected ? 'checked' : 'unchecked'}
//           onPress={() => setSelectedTeacher(staffId)}
//           color="#00C9A7"
//         />
//         <Text style={styles.teacherName}>{fullName}</Text>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <Provider>
//       <View style={styles.container}>
//         <Text style={styles.title}>Assign Class Teacher</Text>

//         {/* Class Dropdown */}
//         <View style={styles.dropdownWrapper}>
//           <Text style={styles.label}>Select Class:</Text>
//           <Menu
//             visible={classMenuVisible}
//             onDismiss={() => setClassMenuVisible(false)}
//             anchor={
//               <Button
//                 mode="outlined"
//                 onPress={() => setClassMenuVisible(true)}
//                 style={styles.dropdownBtn}
//               >
//                 {selectedClass ? selectedClass.name : 'Choose Class'}
//               </Button>
//             }
//           >
//             {classList.map(cls => (
//               <Menu.Item
//                 key={cls.id}
//                 onPress={() => {
//                   setSelectedClass(cls);
//                   setClassMenuVisible(false);
//                 }}
//                 title={cls.name}
//               />
//             ))}
//           </Menu>
//         </View>

//         {/* Section Dropdown */}
//         <View style={styles.dropdownWrapper}>
//           <Text style={styles.label}>Select Section:</Text>
//           <Menu
//             visible={sectionMenuVisible}
//             onDismiss={() => setSectionMenuVisible(false)}
//             anchor={
//               <Button
//                 mode="outlined"
//                 onPress={() => setSectionMenuVisible(true)}
//                 style={styles.dropdownBtn}
//               >
//                 {selectedSection ? selectedSection.name : 'Choose Section'}
//               </Button>
//             }
//           >
//             {sectionList.map(sec => (
//               <Menu.Item
//                 key={sec.id}
//                 onPress={() => {
//                   setSelectedSection(sec);
//                   setSectionMenuVisible(false);
//                 }}
//                 title={sec.name}
//               />
//             ))}
//           </Menu>
//         </View>

//         {/* Teacher List */}
//         {loading ? (
//           <ActivityIndicator size="large" color="#00C9A7" />
//         ) : teacherList.length === 0 ? (
//           <Text style={styles.emptyText}>No teachers found for this session.</Text>
//         ) : (
//           <FlatList
//             data={teacherList.filter(item =>
//               item?.staff_id && item?.StaffInfo?.firstName && item?.StaffInfo?.lastName
//             )}
//             keyExtractor={(item, index) => item?.staff_id?.toString() || index.toString()}
//             renderItem={renderTeacherItem}
//           />
//         )}

//         {/* Assign Button */}
//         <TouchableOpacity
//           style={styles.assignButton}
//           onPress={assignClassTeacher}
//         >
//           <Text style={styles.assignButtonText}>Assign Teacher</Text>
//         </TouchableOpacity>
//       </View>
//     </Provider>
//   );
// };

// export default AssignClassTeacherScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f0faff',
//     padding: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     color: '#333',
//     textAlign: 'center',
//   },
//   teacherItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     marginBottom: 8,
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     elevation: 2,
//   },
//   teacherName: {
//     marginLeft: 10,
//     fontSize: 16,
//     color: '#333',
//   },
//   assignButton: {
//     marginTop: 20,
//     backgroundColor: '#00C9A7',
//     padding: 14,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   assignButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   emptyText: {
//     textAlign: 'center',
//     color: 'red',
//     marginTop: 20,
//   },
//   dropdownWrapper: {
//     marginBottom: 16,
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 8,
//     color: '#333',
//     fontWeight: '600',
//   },
//   dropdownBtn: {
//     borderRadius: 8,
//   },
// });




// import React, { useContext, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
// } from 'react-native';
// import { RadioButton, Menu, Button, Provider } from 'react-native-paper';
// import { AuthContext } from '../../Context/authContext';

// const API_BASE_URL = 'https://edura.rademo.in/api';

// const AssignClassTeacherScreen = () => {
//   const authContext = useContext(AuthContext);
//   const [state] = authContext;
//   const sessionId = state?.user?.session_id;

//   const [teacherList, setTeacherList] = useState([]);
//   const [selectedTeacher, setSelectedTeacher] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const [classList, setClassList] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [classMenuVisible, setClassMenuVisible] = useState(false);

//   const [sectionList, setSectionList] = useState([]);
//   const [selectedSection, setSelectedSection] = useState(null);
//   const [sectionMenuVisible, setSectionMenuVisible] = useState(false);

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   useEffect(() => {
//     if (selectedClass?.id) {
//       fetchSections(selectedClass.id);
//     }
//   }, [selectedClass]);

//   useEffect(() => {
//     if (sessionId) {
//       setLoading(true);
//       fetch(`${API_BASE_URL}/classTeacher/getAllClassTeacher/${sessionId}`)
//         .then(res => res.json())
//         .then(data => {
//           setTeacherList(data);
//           setLoading(false);
//         })
//         .catch(err => {
//           console.error('Error fetching teachers:', err);
//           setLoading(false);
//         });
//     }
//   }, [sessionId]);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch(`${API_BASE_URL}/class/class`);
//       const data = await res.json();
//       setClassList(data.map(cls => ({ id: cls.id, name: cls.Class })));
//     } catch (err) {
//       console.error('Error fetching classes:', err);
//     }
//   };

//   const fetchSections = async classId => {
//     try {
//       setSectionList([]);
//       setSelectedSection(null);
//       const res = await fetch(`${API_BASE_URL}/classSections/SectionsByClass/${classId}`);
//       const data = await res.json();
//       setSectionList(data.map(sec => ({ id: sec.id, name: sec.Section })));
//     } catch (err) {
//       console.error('Error fetching sections:', err);
//     }
//   };

//   const assignClassTeacher = () => {
//     if (!selectedClass || !selectedSection || !selectedTeacher) {
//       Alert.alert('Error', 'Please select class, section, and a teacher.');
//       return;
//     }

//     Alert.alert(
//       'Confirm Assignment',
//       `Are you sure you want to assign the following?\n\nStaff ID: ${selectedTeacher}\nClass ID: ${selectedClass?.id}\nSection ID: ${selectedSection?.id}\nSession ID: ${sessionId}`,
//       [
//         {
//           text: 'Cancel',
//           style: 'cancel',
//         },
//         {
//           text: 'Confirm',
//           onPress: async () => {
//             try {
//               setLoading(true);
//               const res = await fetch(`${API_BASE_URL}/classTeacher/assignClassTeacher`, {
//                 method: 'POST',
//                 headers: {
//                   'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                   staff_id: selectedTeacher,
//                   Class: selectedClass.id,
//                   Section: selectedSection.id,
//                   session_id: sessionId,
//                 }),
//               });

//               setLoading(false);

//               if (res.ok) {
//                 Alert.alert('Success', 'Teacher successfully assigned!');
//                 setSelectedTeacher(null);
//               } else {
//                 Alert.alert('Error', 'Assignment failed.');
//               }
//             } catch (error) {
//               setLoading(false);
//               Alert.alert('Error', 'Failed to assign teacher.');
//               console.error('Assign error:', error);
//             }
//           },
//         },
//       ]
//     );
//   };

//   const renderTeacherItem = ({ item }) => {
//     const staffId = item?.staff_id;
//     const fullName = `${item?.StaffInfo?.firstName || ''} ${item?.StaffInfo?.lastName || ''}`;
//     const isSelected = selectedTeacher === staffId;

//     return (
//       <TouchableOpacity
//         style={styles.teacherItem}
//         onPress={() => setSelectedTeacher(staffId)}
//       >
//         <RadioButton
//           value={staffId}
//           status={isSelected ? 'checked' : 'unchecked'}
//           onPress={() => setSelectedTeacher(staffId)}
//           color="#00C9A7"
//         />
//         <Text style={styles.teacherName}>{fullName}</Text>
//       </TouchableOpacity>
//     );
//   };

//   // ... [keep the imports and everything else as-is]

//   return (
//     <Provider>
//       <View style={styles.container}>
//         <Text style={styles.title}>Assign Class Teacher</Text>

//         {/* Class Dropdown */}
//         <View style={styles.dropdownWrapper}>
//           <Text style={styles.label}>Select Class:</Text>
//           <Menu
//             visible={classMenuVisible}
//             onDismiss={() => setClassMenuVisible(false)}
//             anchor={
//               <Button
//                 mode="outlined"
//                 onPress={() => setClassMenuVisible(true)}
//                 style={styles.dropdownBtn}
//               >
//                 {selectedClass ? selectedClass.name : 'Choose Class'}
//               </Button>
//             }
//           >
//             <FlatList
//               data={classList}
//               keyExtractor={(item) => item.id.toString()}
//               style={{ maxHeight: 200 }}
//               renderItem={({ item }) => (
//                 <Menu.Item
//                   onPress={() => {
//                     setSelectedClass(item);
//                     setClassMenuVisible(false);
//                   }}
//                   title={item.name}
//                 />
//               )}
//             />
//           </Menu>
//         </View>

//         {/* Section Dropdown */}
//         <View style={styles.dropdownWrapper}>
//           <Text style={styles.label}>Select Section:</Text>
//           <Menu
//             visible={sectionMenuVisible}
//             onDismiss={() => setSectionMenuVisible(false)}
//             anchor={
//               <Button
//                 mode="outlined"
//                 onPress={() => setSectionMenuVisible(true)}
//                 style={styles.dropdownBtn}
//               >
//                 {selectedSection ? selectedSection.name : 'Choose Section'}
//               </Button>
//             }
//           >
//             <FlatList
//               data={sectionList}
//               keyExtractor={(item) => item.id.toString()}
//               style={{ maxHeight: 200 }}
//               renderItem={({ item }) => (
//                 <Menu.Item
//                   onPress={() => {
//                     setSelectedSection(item);
//                     setSectionMenuVisible(false);
//                   }}
//                   title={item.name}
//                 />
//               )}
//             />
//           </Menu>
//         </View>

//         {/* Teacher List */}
//         {loading ? (
//           <ActivityIndicator size="large" color="#00C9A7" />
//         ) : teacherList.length === 0 ? (
//           <Text style={styles.emptyText}>No teachers found for this session.</Text>
//         ) : (
//           <FlatList
//             data={teacherList.filter(item =>
//               item?.staff_id && item?.StaffInfo?.firstName && item?.StaffInfo?.lastName
//             )}
//             keyExtractor={(item, index) => item?.staff_id?.toString() || index.toString()}
//             renderItem={renderTeacherItem}
//           />
//         )}

//         {/* Assign Button */}
//         <TouchableOpacity
//           style={styles.assignButton}
//           onPress={assignClassTeacher}
//         >
//           <Text style={styles.assignButtonText}>Assign Teacher</Text>
//         </TouchableOpacity>

//         {/* Assigned Class-Teacher List */}
//         <Text style={styles.subHeading}>Assigned Class Teachers</Text>
//         {loading ? (
//           <ActivityIndicator size="small" color="#00C9A7" />
//         ) : (
//           <FlatList
//             data={teacherList}
//             keyExtractor={(item, index) => index.toString()}
//             contentContainerStyle={{ paddingBottom: 20 }}
//             renderItem={({ item }) => {
//               const teacherName = `${item?.StaffInfo?.firstName} ${item?.StaffInfo?.lastName}`;
//               return (
//                 <View style={styles.assignedItem}>
//                   <Text style={styles.assignedText}>👩‍🏫 {teacherName}</Text>
//                   <Text style={styles.assignedText}>🏫 Class: {item?.ClassInfo?.Class}</Text>
//                   <Text style={styles.assignedText}>📚 Section: {item?.SectionInfo?.Section}</Text>
//                 </View>
//               );
//             }}
//           />
//         )}
//       </View>
//     </Provider>
//   );
// };

// export default AssignClassTeacherScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f0faff',
//     padding: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     color: '#333',
//     textAlign: 'center',
//   },
//   teacherItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     marginBottom: 8,
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     elevation: 2,
//   },
//   teacherName: {
//     marginLeft: 10,
//     fontSize: 16,
//     color: '#333',
//   },
//   assignButton: {
//     marginTop: 20,
//     backgroundColor: '#00C9A7',
//     padding: 14,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   assignButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   emptyText: {
//     textAlign: 'center',
//     color: 'red',
//     marginTop: 20,
//   },
//   dropdownWrapper: {
//     marginBottom: 16,
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 8,
//     color: '#333',
//     fontWeight: '600',
//   },
//   dropdownBtn: {
//     borderRadius: 8,
//   },
//   subHeading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 30,
//     marginBottom: 10,
//     color: '#333',
//   },
//   assignedItem: {
//     backgroundColor: '#ffffff',
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 10,
//     elevation: 2,
//   },
//   assignedText: {
//     fontSize: 15,
//     color: '#333',
//     marginBottom: 4,
//   }
// });



import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { RadioButton, Menu, Button, Provider } from 'react-native-paper';
import { AuthContext } from '../../Context/authContext';

const API_BASE_URL = 'https://api.rademo.in/';

const AssignClassTeacherScreen = () => {
  const authContext = useContext(AuthContext);
  const [state] = authContext;
  const sessionId = state?.user?.session_id;

  const [teacherList, setTeacherList] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [loading, setLoading] = useState(false);

  const [classList, setClassList] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [classMenuVisible, setClassMenuVisible] = useState(false);

  const [sectionList, setSectionList] = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);
  const [sectionMenuVisible, setSectionMenuVisible] = useState(false);

  const [showAssignedList, setShowAssignedList] = useState(false);

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass?.id) {
      fetchSections(selectedClass.id);
    }
  }, [selectedClass]);

  useEffect(() => {
    if (sessionId) {
      fetchAllTeachers();
    }
  }, [sessionId]);

  const fetchClasses = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/class/class`);
      const data = await res.json();
      setClassList(data.map(cls => ({ id: cls.id, name: cls.Class })));
    } catch (err) {
      console.error('Error fetching classes:', err);
    }
  };

  const fetchSections = async classId => {
    try {
      setSectionList([]);
      setSelectedSection(null);
      const res = await fetch(`${API_BASE_URL}/classSections/SectionsByClass/${classId}`);
      const data = await res.json();
      setSectionList(data.map(sec => ({ id: sec.id, name: sec.Section })));
    } catch (err) {
      console.error('Error fetching sections:', err);
    }
  };

  const fetchAllTeachers = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/classTeacher/getAllClassTeacher/${sessionId}`);
      const data = await res.json();
      setTeacherList(data);
    } catch (err) {
      console.error('Error fetching teachers:', err);
    } finally {
      setLoading(false);
    }
  };

  const assignClassTeacher = () => {
    if (!selectedClass || !selectedSection || !selectedTeacher) {
      Alert.alert('Error', 'Please select class, section, and a teacher.');
      return;
    }

    Alert.alert(
      'Confirm Assignment',
      `Are you sure you want to assign the following?\n\nStaff ID: ${selectedTeacher}\nClass ID: ${selectedClass?.id}\nSection ID: ${selectedSection?.id}\nSession ID: ${sessionId}`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Confirm',
          onPress: async () => {
            try {
              setLoading(true);
              const res = await fetch(`${API_BASE_URL}/classTeacher/assignClassTeacher`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  staff_id: selectedTeacher,
                  Class: selectedClass.id,
                  Section: selectedSection.id,
                  session_id: sessionId,
                }),
              });

              setLoading(false);

              if (res.ok) {
                Alert.alert('Success', 'Teacher successfully assigned!');
                setSelectedTeacher(null);
                fetchAllTeachers(); // Refresh list after assigning
              } else {
                Alert.alert('Error', 'Assignment failed.');
              }
            } catch (error) {
              setLoading(false);
              Alert.alert('Error', 'Failed to assign teacher.');
              console.error('Assign error:', error);
            }
          },
        },
      ]
    );
  };

  const renderTeacherItem = ({ item }) => {
    const staffId = item?.staff_id;
    const fullName = `${item?.StaffInfo?.firstName || ''} ${item?.StaffInfo?.lastName || ''}`;
    const isSelected = selectedTeacher === staffId;

    return (
      <TouchableOpacity
        style={styles.teacherItem}
        onPress={() => setSelectedTeacher(staffId)}
      >
        <RadioButton
          value={staffId}
          status={isSelected ? 'checked' : 'unchecked'}
          onPress={() => setSelectedTeacher(staffId)}
          color="#00C9A7"
        />
        <Text style={styles.teacherName}>{fullName}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Provider>
      <View style={styles.container}>
        <Text style={styles.title}>Assign Class Teacher</Text>

        {/* Class Dropdown */}
        <View style={styles.dropdownWrapper}>
          <Text style={styles.label}>Select Class:</Text>
          <Menu
            visible={classMenuVisible}
            onDismiss={() => setClassMenuVisible(false)}
            anchor={
              <Button
                mode="outlined"
                onPress={() => setClassMenuVisible(true)}
                style={styles.dropdownBtn}
              >
                {selectedClass ? selectedClass.name : 'Choose Class'}
              </Button>
            }
          >
            <FlatList
              data={classList}
              keyExtractor={(item) => item.id.toString()}
              style={{ maxHeight: 200 }}
              renderItem={({ item }) => (
                <Menu.Item
                  onPress={() => {
                    setSelectedClass(item);
                    setClassMenuVisible(false);
                  }}
                  title={item.name}
                />
              )}
            />
          </Menu>
        </View>

        {/* Section Dropdown */}
        <View style={styles.dropdownWrapper}>
          <Text style={styles.label}>Select Section:</Text>
          <Menu
            visible={sectionMenuVisible}
            onDismiss={() => setSectionMenuVisible(false)}
            anchor={
              <Button
                mode="outlined"
                onPress={() => setSectionMenuVisible(true)}
                style={styles.dropdownBtn}
              >
                {selectedSection ? selectedSection.name : 'Choose Section'}
              </Button>
            }
          >
            <FlatList
              data={sectionList}
              keyExtractor={(item) => item.id.toString()}
              style={{ maxHeight: 200 }}
              renderItem={({ item }) => (
                <Menu.Item
                  onPress={() => {
                    setSelectedSection(item);
                    setSectionMenuVisible(false);
                  }}
                  title={item.name}
                />
              )}
            />
          </Menu>
        </View>

        {/* Teacher List */}
        {loading ? (
          <ActivityIndicator size="large" color="#00C9A7" />
        ) : teacherList.length === 0 ? (
          <Text style={styles.emptyText}>No teachers found for this session.</Text>
        ) : (
          <FlatList
            data={teacherList.filter(item =>
              item?.staff_id && item?.StaffInfo?.firstName && item?.StaffInfo?.lastName
            )}
            keyExtractor={(item, index) => item?.staff_id?.toString() || index.toString()}
            renderItem={renderTeacherItem}
          />
        )}

        {/* Assign Button */}
        <TouchableOpacity
          style={styles.assignButton}
          onPress={assignClassTeacher}
        >
          <Text style={styles.assignButtonText}>Assign Teacher</Text>
        </TouchableOpacity>

        {/* Toggle Button for Assigned Teachers */}
        <TouchableOpacity
          style={[styles.assignButton, { backgroundColor: '#4A90E2', marginTop: 10 }]}
          onPress={async () => {
            const toggle = !showAssignedList;
            setShowAssignedList(toggle);
            if (toggle && sessionId) {
              await fetchAllTeachers(); // Fetch fresh list when showing
            }
          }}
        >
          <Text style={styles.assignButtonText}>
            {showAssignedList ? 'Hide Assigned Teachers' : 'Show Assigned Teachers'}
          </Text>
        </TouchableOpacity>

        {/* Assigned Class-Teacher List */}
        {showAssignedList && (
          <>
            <Text style={styles.subHeading}>Assigned Class Teachers</Text>
            {loading ? (
              <ActivityIndicator size="small" color="#00C9A7" />
            ) : (
              <FlatList
                data={teacherList}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={{ paddingBottom: 20 }}
                renderItem={({ item }) => {
                  const teacherName = `${item?.StaffInfo?.firstName} ${item?.StaffInfo?.lastName}`;
                  return (
                    <View style={styles.assignedItem}>
                      <Text style={styles.assignedText}>👩‍🏫 {teacherName}</Text>
                      <Text style={styles.assignedText}>🏫 Class:  {item.teacherClassInfo?.Class || 'N/A'}</Text>
                      <Text style={styles.assignedText}>📚 Section:{item.teacherSectionInfo?.Section || 'N/A'}</Text>
                    </View>
                  );
                }}
              />
            )}
          </>
        )}
      </View>
    </Provider>
  );
};

export default AssignClassTeacherScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0faff',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  teacherItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2,
  },
  teacherName: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  assignButton: {
    marginTop: 20,
    backgroundColor: '#00C9A7',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  assignButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: 'red',
    marginTop: 20,
  },
  dropdownWrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
    fontWeight: '600',
  },
  dropdownBtn: {
    borderRadius: 8,
  },
  subHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 10,
    color: '#333',
  },
  assignedItem: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
  },
  assignedText: {
    fontSize: 15,
    color: '#333',
    marginBottom: 4,
  }
});
