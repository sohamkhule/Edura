// import React, { useEffect, useState } from 'react';
// import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';

// const ClassSectionSelector = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch('http://10.0.2.2:3000/class/class');
//       const data = await res.json();
//       setClasses(data);
//     } catch (error) {
//       console.error('Error fetching classes:', error);
//       Alert.alert('Error', 'Failed to fetch classes');
//     }
//   };

//   const fetchSectionsForClass = async (classId) => {
//     setSelectedClassId(classId);
//     try {
//       const res = await fetch(`http://10.0.2.2:3000/class/${classId}/sections`);
//       const data = await res.json();
//       setSections(data);
//     } catch (error) {
//       console.error('Error fetching sections:', error);
//       Alert.alert('Error', 'Failed to fetch sections for this class');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.header}>Select a Class</Text>
//       <FlatList
//         data={classes}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <TouchableOpacity style={styles.item} onPress={() => fetchSectionsForClass(item.id)}>
//             <Text style={styles.text}>Class: {item.class_name}</Text>
//           </TouchableOpacity>
//         )}
//       />

//       {selectedClassId && (
//         <>
//           <Text style={styles.header}>Sections for Selected Class</Text>
//           <FlatList
//             data={sections}
//             keyExtractor={(item) => item.id.toString()}
//             renderItem={({ item }) => (
//               <View style={styles.item}>
//                 <Text style={styles.text}>Section: {item.section_name}</Text>
//               </View>
//             )}
//           />
//         </>
//       )}
//     </View>
//   );
// };

// export default ClassSectionSelector;

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: '#f0f0f0' },
//   header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
//   item: { padding: 12, backgroundColor: '#fff', marginVertical: 6, borderRadius: 8 },
//   text: { fontSize: 16 }
// });
