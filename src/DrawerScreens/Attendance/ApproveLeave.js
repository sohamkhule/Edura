// import React, { useState, useEffect } from 'react';
// import {
//   View, Text, StyleSheet,  TouchableOpacity,
//   FlatList, ActivityIndicator, Alert
  
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';

// const ApproveLeave = () => {
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState(null);
//   const [selectedSectionId, setSelectedSectionId] = useState(null);
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const CLASS_API = 'http://10.0.2.2:3000/class/class';
//   const SECTIONS_API = 'http://10.0.2.2:3000/classSections/SectionsByClass';
//   const LEAVE_API_BASE = 'http://10.0.2.2:3000/leave/getByClassSection';

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch(CLASS_API);
//       const data = await res.json();
//       const formatted = data.map(cls => ({ id: cls.id, name: cls.Class }));
//       setClasses(formatted);
//     } catch (err) {
//       Alert.alert('Error', 'Failed to load classes');
//     }
//   };

//   const fetchSections = async (classId) => {
//     try {
//       const res = await fetch(`${SECTIONS_API}/${classId}`);
//       const data = await res.json();
//       const formatted = data.map(sec => ({ id: sec.id, name: sec.Section }));
//       setSections(formatted);
//     } catch (err) {
//       Alert.alert('Error', 'Failed to load sections');
//     }
//   };

//   const onSearch = async () => {
//     if (!selectedClassId || !selectedSectionId) {
//       Alert.alert('Validation', 'Select Class and Section first');
//       return;
//     }
//     setLoading(true);
//     try {
//       const res = await fetch(`${LEAVE_API_BASE}/${selectedClassId}/${selectedSectionId}`);
//       const data = await res.json();
//       setLeaves(data);
//     } catch (err) {
//       Alert.alert('Error', 'Failed to fetch leave records');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAction = async (leaveId, actionType) => {
//     const url =
//       actionType === 'Delete'
//         ? `http://10.0.2.2:3000/leave/delete/${leaveId}`
//         : `http://10.0.2.2:3000/leave/approve/${leaveId}`;

//     const method = actionType === 'Delete' ? 'DELETE' : 'POST';

//     try {
//       const res = await fetch(url, {
//         method,
//         headers: { 'Content-Type': 'application/json' },
//         body: method === 'POST' ? JSON.stringify({ status: actionType }) : null,
//       });

//       const result = await res.json();
//       if (result.success) {
//         Alert.alert('Success', `${actionType}d successfully`);
//         onSearch(); // Refresh list
//       } else {
//         Alert.alert('Error', 'Action failed');
//       }
//     } catch (err) {
//       Alert.alert('Error', 'Network Error');
//     }
//   };

//   const renderLeaveItem = ({ item }) => (
//     <View style={styles.leaveItem}>
//       <Text style={styles.leaveText}>
//         {item.studentName} | {item.applyDate} → {item.fromDate} to {item.toDate}
//       </Text>
//       <View style={styles.actions}>
//         <TouchableOpacity
//           style={[styles.btn, { backgroundColor: 'green' }]}
//           onPress={() => handleAction(item.id, 'Approved')}>
//           <Text style={styles.btnText}>Approve</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[styles.btn, { backgroundColor: 'red' }]}
//           onPress={() => handleAction(item.id, 'Rejected')}>
//           <Text style={styles.btnText}>Reject</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[styles.btn, { backgroundColor: 'gray' }]}
//           onPress={() => handleAction(item.id, 'Delete')}>
//           <Text style={styles.btnText}>Delete</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Approve Leave</Text>

//       <Text style={styles.label}>Class *</Text>
//       <Picker
//         selectedValue={selectedClassId}
//         onValueChange={val => {
//           setSelectedClassId(val);
//           fetchSections(val);
//         }}
//         style={styles.picker}>
//         <Picker.Item label="Select Class" value={null} />
//         {classes.map(cls => (
//           <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
//         ))}
//       </Picker>

//       <Text style={styles.label}>Section *</Text>
//       <Picker
//         selectedValue={selectedSectionId}
//         onValueChange={setSelectedSectionId}
//         enabled={sections.length > 0}
//         style={styles.picker}>
//         <Picker.Item label="Select Section" value={null} />
//         {sections.map(sec => (
//           <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
//         ))}
//       </Picker>

//       <TouchableOpacity style={styles.searchBtn} onPress={onSearch}>
//         <Text style={styles.searchText}>Search</Text>
//       </TouchableOpacity>

//       {loading ? (
//         <ActivityIndicator size="large" color="#2196F3" />
//       ) : (
//         <FlatList
//           data={leaves}
//           keyExtractor={item => item.id.toString()}
//           renderItem={renderLeaveItem}
//           ListEmptyComponent={<Text>No leave records found.</Text>}
//         />
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: '#fff' },
//   title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
//   label: { marginTop: 10, fontSize: 16 },
//   picker: { borderWidth: 1, borderColor: '#ccc', marginTop: 5 },
//   searchBtn: {
//     backgroundColor: '#2196F3',
//     padding: 12,
//     borderRadius: 8,
//     marginTop: 20,
//     alignItems: 'center',
//   },
//   searchText: { color: '#fff', fontSize: 16 },
//   leaveItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   leaveText: { fontSize: 15 },
//   actions: { flexDirection: 'row', marginTop: 5, justifyContent: 'space-between' },
//   btn: {
//     padding: 8,
//     borderRadius: 5,
//     marginRight: 5,
//   },
//   btnText: { color: '#fff' },
// });

// export default ApproveLeave;


import React, { useState, useEffect } from 'react';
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

const ApproveLeave = () => {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [leaveList, setLeaveList] = useState([]);
  const [loading, setLoading] = useState(false);

  const CLASS_API = 'http://10.0.2.2:3000/class/class';
  const SECTIONS_API = 'http://10.0.2.2:3000/classSections/SectionsByClass';
  const LEAVE_API_BASE = 'http://10.0.2.2:3000/addleave/approveStudentLeavByClassSectionId';

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await fetch(CLASS_API);
      const data = await res.json();
      const formatted = data.map(cls => ({ id: cls.id, name: cls.Class }));
      setClasses(formatted);
    } catch (error) {
      Alert.alert('Error', 'Failed to load classes');
    }
  };

  const fetchSections = async (classId) => {
    try {
      const res = await fetch(`${SECTIONS_API}/${classId}`);
      const data = await res.json();
      const formatted = data.map(sec => ({ id: sec.id, name: sec.Section }));
      setSections(formatted);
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

  const fetchLeaveData = async () => {
    if (!selectedClassId || !selectedSectionId) {
      Alert.alert('Validation', 'Select Class and Section first');
      return;
    }

    setLoading(true);
    try {
      const url = `${LEAVE_API_BASE}/${selectedClassId}/${selectedSectionId}`;
      const res = await fetch(url);
      const data = await res.json();
      setLeaveList(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch leave data');
    } finally {
      setLoading(false);
    }
  };

  const renderLeaveItem = ({ item }) => (
    <View style={styles.leaveItem}>
      <Text style={styles.leaveText}>Name: {item.firstName}</Text>

      <Text style={styles.leaveText}>Apply Date: {item.applyDate}</Text>
      <Text style={styles.leaveText}>From: {item.fromDate} To: {item.toDate}</Text>
      <Text style={styles.leaveText}>Status: {item.status}</Text>
      <Text style={styles.leaveText}>Leave Reason:{item.leaveReason}</Text>
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.approveBtn}>
          <Text style={styles.actionText}>Approve</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.rejectBtn}>
          <Text style={styles.actionText}>Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Approve Leave</Text>

      <Text style={styles.label}>Class *</Text>
      <Picker
        selectedValue={selectedClassId}
        onValueChange={onClassChange}
        style={styles.picker}
      >
        <Picker.Item label="Select Class" value={null} />
        {classes.map(cls => (
          <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
        ))}
      </Picker>

      <Text style={styles.label}>Section *</Text>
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

      <TouchableOpacity onPress={fetchLeaveData} style={styles.searchBtn}>
        <Text style={styles.searchBtnText}>Search</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" />
      ) : (
        <FlatList
          data={leaveList}
          keyExtractor={item => item.id?.toString()}
          renderItem={renderLeaveItem}
          ListEmptyComponent={<Text>No leave records found.</Text>}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff', flex: 1 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  label: { fontSize: 16, marginTop: 10 },
  picker: { borderWidth: 1, borderColor: '#ccc', marginTop: 5 },
  searchBtn: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  searchBtnText: { color: '#fff', fontSize: 16 },
  leaveItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
    marginTop: 10,
    borderRadius: 8,
  },
  leaveText: { fontSize: 15 },
  actionButtons: { flexDirection: 'row', marginTop: 10, justifyContent: 'space-between' },
  approveBtn: { backgroundColor: 'green', padding: 8, borderRadius: 6 },
  rejectBtn: { backgroundColor: 'red', padding: 8, borderRadius: 6 },
  actionText: { color: '#fff' },
});

export default ApproveLeave;
