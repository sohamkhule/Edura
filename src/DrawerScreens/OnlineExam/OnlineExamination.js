// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   Switch,
//   StyleSheet,
//   ScrollView,
//   Platform,
//   FlatList,
// } from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { useNavigation } from '@react-navigation/native';

// export default function ExamFormScreen() {
//   const navigation = useNavigation();

//   const [showForm, setShowForm] = useState(false);
//   const [exams, setExams] = useState([]);
//   const [editId, setEditId] = useState(null);

//   const [examData, setExamData] = useState({
//     exam: '',
//     exam_from: new Date(),
//     exam_to: new Date(),
//     duration: '',
//     attempt: '1',
//     passing_percentage: '',
//     publish: false,
//     publish_result: false,
//     description: '',
//   });

//   const [showFromPicker, setShowFromPicker] = useState(false);
//   const [showToPicker, setShowToPicker] = useState(false);
//   const [showTimePicker, setShowTimePicker] = useState(false);
//   const [durationTime, setDurationTime] = useState(new Date(0));

//   useEffect(() => {
//     fetchExams();
//   }, []);

//   const fetchExams = async () => {
//     try {
//       const res = await fetch('https://api.rademo.in//onlineExam');
//       const data = await res.json();
//       setExams(data);
//     } catch (error) {
//       console.error('Failed to fetch exams:', error);
//     }
//   };

//   const handleChange = (key, value) => {
//     setExamData({ ...examData, [key]: value });
//   };

//   const formatDate = (date) => date.toLocaleDateString();
//   const formatTime = (date) => date.toTimeString().split(' ')[0];

//   const handleSave = async () => {
//     const payload = {
//       exam: examData.exam,
//       attempt: parseInt(examData.attempt),
//       exam_from: examData.exam_from.toISOString(),
//       exam_to: examData.exam_to.toISOString(),
//       time_from: '00:00:00',
//       time_to: '00:00:00',
//       duration: examData.duration,
//       passing_percentage: parseInt(examData.passing_percentage),
//       publish_result: examData.publish_result ? 1 : 0,
//       is_active: examData.publish ? '1' : '0',
//       session_id: null,
//       org_id: null,
//       description: examData.description,
//     };

//     try {
//       const url = editId
//         ? `https://api.rademo.in//onlineExam/${editId}`
//         : 'https://api.rademo.in//onlineExam';

//       const method = editId ? 'PUT' : 'POST';

//       const res = await fetch(url, {
//         method,
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       });

//       const result = await res.json();
//       console.log('Exam saved:', result);

//       fetchExams();
//       setShowForm(false);
//       setEditId(null);
//       resetForm();
//     } catch (error) {
//       console.error('Failed to save exam:', error);
//     }
//   };

//   const handleEdit = (item) => {
//     setEditId(item.id);
//     setExamData({
//       exam: item.exam,
//       exam_from: new Date(item.exam_from),
//       exam_to: new Date(item.exam_to),
//       duration: item.duration,
//       attempt: item.attempt.toString(),
//       passing_percentage: item.passing_percentage.toString(),
//       publish: item.is_active === '1',
//       publish_result: item.publish_result === 1,
//       description: item.description,
//     });
//     setDurationTime(new Date(`1970-01-01T${item.duration || '00:00:00'}`));
//     setShowForm(true);
//   };

//   const handleDelete = async (id) => {
//     try {
//       await fetch(`https://api.rademo.in//onlineExam/${id}`, {
//         method: 'DELETE',
//       });
//       fetchExams();
//     } catch (error) {
//       console.error('Failed to delete exam:', error);
//     }
//   };

//   // New function for handling assignment
//   const handleAssign = (item) => {
//     navigation.navigate("AssignExamScreen", { exam: item });
//   };

//   const resetForm = () => {
//     setExamData({
//       exam: '',
//       exam_from: new Date(),
//       exam_to: new Date(),
//       duration: '',
//       attempt: '1',
//       passing_percentage: '',
//       publish: false,
//       publish_result: false,
//       description: '',
//     });
//     setDurationTime(new Date(0));
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>Online Exams</Text>
//       <FlatList
//         data={exams}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.examCard}>
//             <Text style={styles.examTitle}>{item.exam}</Text>
//             <Text>From: {new Date(item.exam_from).toLocaleDateString()}</Text>
//             <Text>To: {new Date(item.exam_to).toLocaleDateString()}</Text>
//             <Text>Duration: {item.duration}</Text>
//             <Text>Passing %: {item.passing_percentage}</Text>
//             <Text>Attempts: {item.attempt}</Text>
//             <Text>Description: {item.description}</Text>
//             <Text>Publish Result: {item.publish_result ? 'Yes' : 'No'}</Text>
//             <Text>Status: {item.is_active === '1' ? 'Active' : 'Inactive'}</Text>

//             <View style={styles.buttonRow}>
//               <Button title="Edit" onPress={() => handleEdit(item)} />
//               <Button title="Assign" onPress={() => handleAssign(item)} />
//               <Button title="Delete" color="red" onPress={() => handleDelete(item.id)} />
//             </View>
//           </View>
//         )}
//       />

//       <Button title="Add Exam" onPress={() => { resetForm(); setShowForm(true); }} />

//       {showForm && (
//         <View style={styles.form}>
//           <Text style={styles.label}>Exam Title *</Text>
//           <TextInput
//             style={styles.input}
//             onChangeText={(val) => handleChange('exam', val)}
//             value={examData.exam}
//           />

//           <Text style={styles.label}>Exam From *</Text>
//           <Text style={styles.dateField} onPress={() => setShowFromPicker(true)}>
//             {formatDate(examData.exam_from)}
//           </Text>
//           {showFromPicker && (
//             <DateTimePicker
//               value={examData.exam_from}
//               mode="date"
//               display="default"
//               onChange={(event, selectedDate) => {
//                 setShowFromPicker(Platform.OS === 'ios');
//                 if (selectedDate) handleChange('exam_from', selectedDate);
//               }}
//             />
//           )}

//           <Text style={styles.label}>Exam To *</Text>
//           <Text style={styles.dateField} onPress={() => setShowToPicker(true)}>
//             {formatDate(examData.exam_to)}
//           </Text>
//           {showToPicker && (
//             <DateTimePicker
//               value={examData.exam_to}
//               mode="date"
//               display="default"
//               onChange={(event, selectedDate) => {
//                 setShowToPicker(Platform.OS === 'ios');
//                 if (selectedDate) handleChange('exam_to', selectedDate);
//               }}
//             />
//           )}

//           <Text style={styles.label}>Time Duration</Text>
//           <Text style={styles.dateField} onPress={() => setShowTimePicker(true)}>
//             {formatTime(durationTime)}
//           </Text>
//           {showTimePicker && (
//             <DateTimePicker
//               value={durationTime}
//               mode="time"
//               is24Hour={true}
//               display="default"
//               onChange={(event, selectedTime) => {
//                 setShowTimePicker(Platform.OS === 'ios');
//                 if (selectedTime) {
//                   setDurationTime(selectedTime);
//                   handleChange('duration', formatTime(selectedTime));
//                 }
//               }}
//             />
//           )}

//           <Text style={styles.label}>Attempt</Text>
//           <TextInput
//             style={styles.input}
//             keyboardType="numeric"
//             onChangeText={(val) => handleChange('attempt', val)}
//             value={examData.attempt}
//           />

//           <Text style={styles.label}>Passing Percentage *</Text>
//           <TextInput
//             style={styles.input}
//             keyboardType="numeric"
//             onChangeText={(val) => handleChange('passing_percentage', val)}
//             value={examData.passing_percentage}
//           />

//           <View style={styles.switchContainer}>
//             <Text>Publish</Text>
//             <Switch
//               value={examData.publish}
//               onValueChange={(val) => handleChange('publish', val)}
//             />
//           </View>

//           <View style={styles.switchContainer}>
//             <Text>Publish Result</Text>
//             <Switch
//               value={examData.publish_result}
//               onValueChange={(val) => handleChange('publish_result', val)}
//             />
//           </View>

//           <Text style={styles.label}>Description *</Text>
//           <TextInput
//             style={[styles.input, { height: 80 }]}
//             multiline
//             numberOfLines={4}
//             onChangeText={(val) => handleChange('description', val)}
//             value={examData.description}
//           />

//           <Button title={editId ? "Update Exam" : "Save"} onPress={handleSave} />
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     paddingBottom: 100,
//   },
//   header: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
//   examCard: {
//     padding: 12,
//     marginBottom: 10,
//     borderRadius: 8,
//     backgroundColor: '#f0f0f0',
//   },
//   examTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 10,
//   },
//   form: {
//     marginTop: 20,
//     paddingBottom: 30,
//   },
//   label: {
//     fontWeight: 'bold',
//     marginTop: 10,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#aaa',
//     borderRadius: 6,
//     padding: 10,
//     marginTop: 4,
//   },
//   dateField: {
//     borderWidth: 1,
//     borderColor: '#aaa',
//     borderRadius: 6,
//     padding: 10,
//     marginTop: 4,
//     backgroundColor: '#f9f9f9',
//   },
//   switchContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: 10,
//   },
// });



// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   Switch,
//   StyleSheet,
//   ScrollView,
//   Platform,
//   FlatList,
// } from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { useNavigation } from '@react-navigation/native';

// export default function ExamFormScreen() {
//   const navigation = useNavigation();

//   const [showForm, setShowForm] = useState(false);
//   const [exams, setExams] = useState([]);
//   const [editId, setEditId] = useState(null);

//   const [examData, setExamData] = useState({
//     exam: '',
//     exam_from: new Date(),
//     exam_to: new Date(),
//     duration: '',
//     attempt: '1',
//     passing_percentage: '',
//     publish: false,
//     publish_result: false,
//     description: '',
//   });

//   const [showFromPicker, setShowFromPicker] = useState(false);
//   const [showToPicker, setShowToPicker] = useState(false);
//   const [showTimePicker, setShowTimePicker] = useState(false);
//   const [durationTime, setDurationTime] = useState(new Date(0));

//   useEffect(() => {
//     fetchExams();
//   }, []);

//   const fetchExams = async () => {
//     try {
//       const res = await fetch('https://api.rademo.in//onlineExam');
//       const data = await res.json();
//       setExams(data);
//     } catch (error) {
//       console.error('Failed to fetch exams:', error);
//     }
//   };

//   const handleChange = (key, value) => {
//     setExamData({ ...examData, [key]: value });
//   };

//   const formatDate = (date) => date.toLocaleDateString();
//   const formatTime = (date) => date.toTimeString().split(' ')[0];

//   const handleSave = async () => {
//     const payload = {
//       exam: examData.exam,
//       attempt: parseInt(examData.attempt),
//       exam_from: examData.exam_from.toISOString(),
//       exam_to: examData.exam_to.toISOString(),
//       time_from: '00:00:00',
//       time_to: '00:00:00',
//       duration: examData.duration,
//       passing_percentage: parseInt(examData.passing_percentage),
//       publish_result: examData.publish_result ? 1 : 0,
//       is_active: examData.publish ? '1' : '0',
//       session_id: null,
//       org_id: null,
//       description: examData.description,
//     };

//     try {
//       const url = editId
//         ? `https://api.rademo.in//onlineExam/${editId}`
//         : 'https://api.rademo.in//onlineExam';

//       const method = editId ? 'PUT' : 'POST';

//       const res = await fetch(url, {
//         method,
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       });

//       const result = await res.json();
//       console.log('Exam saved:', result);

//       fetchExams();
//       setShowForm(false);
//       setEditId(null);
//       resetForm();
//     } catch (error) {
//       console.error('Failed to save exam:', error);
//     }
//   };

//   const handleEdit = (item) => {
//     setEditId(item.id);
//     setExamData({
//       exam: item.exam,
//       exam_from: new Date(item.exam_from),
//       exam_to: new Date(item.exam_to),
//       duration: item.duration,
//       attempt: item.attempt.toString(),
//       passing_percentage: item.passing_percentage.toString(),
//       publish: item.is_active === '1',
//       publish_result: item.publish_result === 1,
//       description: item.description,
//     });
//     setDurationTime(new Date(`1970-01-01T${item.duration || '00:00:00'}`));
//     setShowForm(true);
//   };

//   const handleDelete = async (id) => {
//     try {
//       await fetch(`https://api.rademo.in//onlineExam/${id}`, {
//         method: 'DELETE',
//       });
//       fetchExams();
//     } catch (error) {
//       console.error('Failed to delete exam:', error);
//     }
//   };

//   // ✅ Updated: Pass exam ID and exam name to AssignExamScreen
//   const handleAssign = (item) => {
//     navigation.navigate("AssignExamScreen", {
//       exam_id: item.id,
//       exam_name: item.exam,
//     });
//   };

//   const resetForm = () => {
//     setExamData({
//       exam: '',
//       exam_from: new Date(),
//       exam_to: new Date(),
//       duration: '',
//       attempt: '1',
//       passing_percentage: '',
//       publish: false,
//       publish_result: false,
//       description: '',
//     });
//     setDurationTime(new Date(0));
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>Online Exams</Text>
//       <FlatList
//         data={exams}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.examCard}>
//             <Text style={styles.examTitle}>{item.exam}</Text>
//             <Text>From: {new Date(item.exam_from).toLocaleDateString()}</Text>
//             <Text>To: {new Date(item.exam_to).toLocaleDateString()}</Text>
//             <Text>Duration: {item.duration}</Text>
//             <Text>Passing %: {item.passing_percentage}</Text>
//             <Text>Attempts: {item.attempt}</Text>
//             <Text>Description: {item.description}</Text>
//             <Text>Publish Result: {item.publish_result ? 'Yes' : 'No'}</Text>
//             <Text>Status: {item.is_active === '1' ? 'Active' : 'Inactive'}</Text>

//             <View style={styles.buttonRow}>
//               <Button title="Edit" onPress={() => handleEdit(item)} />
//               <Button title="Assign" onPress={() => handleAssign(item)} />
//               <Button title="Delete" color="red" onPress={() => handleDelete(item.id)} />
//             </View>
//           </View>
//         )}
//       />

//       <Button title="Add Exam" onPress={() => { resetForm(); setShowForm(true); }} />

//       {showForm && (
//         <View style={styles.form}>
//           {/* ... form UI remains unchanged ... */}
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// // 🧾 styles remain unchanged
// const styles = StyleSheet.create({
//   container: { padding: 16, paddingBottom: 100 },
//   header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
//   examCard: { padding: 12, marginBottom: 10, borderRadius: 8, backgroundColor: '#f0f0f0' },
//   examTitle: { fontSize: 16, fontWeight: 'bold' },
//   buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
//   form: { marginTop: 20, paddingBottom: 30 },
//   label: { fontWeight: 'bold', marginTop: 10 },
//   input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 6, padding: 10, marginTop: 4 },
//   dateField: {
//     borderWidth: 1,
//     borderColor: '#aaa',
//     borderRadius: 6,
//     padding: 10,
//     marginTop: 4,
//     backgroundColor: '#f9f9f9',
//   },
//   switchContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: 10,
//   },
// });


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Switch,
  StyleSheet,
  ScrollView,
  Platform,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';

export default function ExamFormScreen() {
  const navigation = useNavigation();

  const [showForm, setShowForm] = useState(false);
  const [exams, setExams] = useState([]);
  const [editId, setEditId] = useState(null);

  const [examData, setExamData] = useState({
    exam: '',
    exam_from: new Date(),
    exam_to: new Date(),
    duration: '',
    attempt: '1',
    passing_percentage: '',
    publish: false,
    publish_result: false,
    description: '',
  });

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const res = await fetch('https://api.rademo.in//onlineExam');
      const data = await res.json();
      setExams(data);
    } catch (error) {
      console.error('Failed to fetch exams:', error);
    }
  };

  const handleChange = (key, value) => {
    setExamData({ ...examData, [key]: value });
  };

  const handleSave = async () => {
    const payload = {
      exam: examData.exam,
      attempt: parseInt(examData.attempt),
      exam_from: examData.exam_from.toISOString(),
      exam_to: examData.exam_to.toISOString(),
      time_from: '00:00:00',
      time_to: '00:00:00',
      duration: examData.duration,
      passing_percentage: parseInt(examData.passing_percentage),
      publish_result: examData.publish_result ? 1 : 0,
      is_active: examData.publish ? '1' : '0',
      session_id: null,
      org_id: null,
      description: examData.description,
    };

    try {
      const url = editId
        ? `https://api.rademo.in//onlineExam/${editId}`
        : 'https://api.rademo.in//onlineExam';

      const method = editId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      console.log('Exam saved:', result);

      fetchExams();
      setShowForm(false);
      setEditId(null);
      resetForm();
    } catch (error) {
      console.error('Failed to save exam:', error);
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setExamData({
      exam: item.exam,
      exam_from: new Date(item.exam_from),
      exam_to: new Date(item.exam_to),
      duration: item.duration,
      attempt: item.attempt.toString(),
      passing_percentage: item.passing_percentage.toString(),
      publish: item.is_active === '1',
      publish_result: item.publish_result === 1,
      description: item.description,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`https://api.rademo.in//onlineExam/${id}`, {
        method: 'DELETE',
      });
      fetchExams();
    } catch (error) {
      console.error('Failed to delete exam:', error);
    }
  };

  const handleAssign = (item) => {
    navigation.navigate("AssignExamScreen", {
      exam_id: item.id,
      exam_name: item.exam,
    });
  };

  const resetForm = () => {
    setExamData({
      exam: '',
      exam_from: new Date(),
      exam_to: new Date(),
      duration: '',
      attempt: '1',
      passing_percentage: '',
      publish: false,
      publish_result: false,
      description: '',
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Online Exams</Text>
      <FlatList
        data={exams}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.examCard}>
            <Text style={styles.examTitle}>{item.exam}</Text>
            <Text>From: {new Date(item.exam_from).toLocaleDateString()}</Text>
            <Text>To: {new Date(item.exam_to).toLocaleDateString()}</Text>
            <Text>Duration: {item.duration}</Text>
            <Text>Passing %: {item.passing_percentage}</Text>
            <Text>Attempts: {item.attempt}</Text>
            <Text>Description: {item.description}</Text>
            <Text>Publish Result: {item.publish_result ? 'Yes' : 'No'}</Text>
            <Text>Status: {item.is_active === '1' ? 'Active' : 'Inactive'}</Text>

            <View style={styles.buttonRow}>
              <Button title="Edit" onPress={() => handleEdit(item)} />
              <Button title="Assign" onPress={() => handleAssign(item)} />
              <Button title="Delete" color="red" onPress={() => handleDelete(item.id)} />
            </View>
          </View>
        )}
      />

      <Button title="Add Exam" onPress={() => { resetForm(); setShowForm(true); }} />

      {showForm && (
        <View style={styles.form}>
          <Text style={styles.label}>Exam Name</Text>
          <TextInput
            style={styles.input}
            value={examData.exam}
            onChangeText={(text) => handleChange('exam', text)}
          />

          <Text style={styles.label}>Exam From</Text>
          <TouchableOpacity
            onPress={() => setShowFromPicker(true)}
            style={styles.dateField}
          >
            <Text>{examData.exam_from.toLocaleDateString()}</Text>
          </TouchableOpacity>
          {showFromPicker && (
            <DateTimePicker
              value={examData.exam_from}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(event, selectedDate) => {
                setShowFromPicker(false);
                if (selectedDate) {
                  handleChange('exam_from', selectedDate);
                }
              }}
            />
          )}

          <Text style={styles.label}>Exam To</Text>
          <TouchableOpacity
            onPress={() => setShowToPicker(true)}
            style={styles.dateField}
          >
            <Text>{examData.exam_to.toLocaleDateString()}</Text>
          </TouchableOpacity>
          {showToPicker && (
            <DateTimePicker
              value={examData.exam_to}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(event, selectedDate) => {
                setShowToPicker(false);
                if (selectedDate) {
                  handleChange('exam_to', selectedDate);
                }
              }}
            />
          )}

          <Text style={styles.label}>Duration (hh:mm:ss)</Text>
          <TextInput
            style={styles.input}
            value={examData.duration}
            onChangeText={(text) => handleChange('duration', text)}
            placeholder="01:30:00"
          />

          <Text style={styles.label}>Attempts</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={examData.attempt}
            onChangeText={(text) => handleChange('attempt', text)}
          />

          <Text style={styles.label}>Passing Percentage</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={examData.passing_percentage}
            onChangeText={(text) => handleChange('passing_percentage', text)}
          />

          <View style={styles.switchContainer}>
            <Text>Publish</Text>
            <Switch
              value={examData.publish}
              onValueChange={(val) => handleChange('publish', val)}
            />
          </View>

          <View style={styles.switchContainer}>
            <Text>Publish Result</Text>
            <Switch
              value={examData.publish_result}
              onValueChange={(val) => handleChange('publish_result', val)}
            />
          </View>

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.input}
            value={examData.description}
            onChangeText={(text) => handleChange('description', text)}
            multiline
          />

          <Button title={editId ? 'Update Exam' : 'Save Exam'} onPress={handleSave} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 100 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  examCard: { padding: 12, marginBottom: 10, borderRadius: 8, backgroundColor: '#f0f0f0' },
  examTitle: { fontSize: 16, fontWeight: 'bold' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  form: { marginTop: 20, paddingBottom: 30 },
  label: { fontWeight: 'bold', marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 6, padding: 10, marginTop: 4 },
  dateField: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    padding: 10,
    marginTop: 4,
    backgroundColor: '#f9f9f9',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
});
