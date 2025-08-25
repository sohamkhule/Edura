


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Button,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function AssignExamScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { exam_id, exam_name } = route.params || {}; // exam details are passed from ExamFormScreen

  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await fetch('https://api.rademo.in//class/class');
      const data = await res.json();
      setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
    } catch (error) {
      Alert.alert('Error', 'Failed to load classes');
    }
  };

  const fetchSections = async (classId) => {
    try {
      setSections([]);
      setSelectedSectionId(null);
      const res = await fetch(`https://api.rademo.in//classSections/SectionsByClass/${classId}`);
      const data = await res.json();
      setSections(data.map(sec => ({ id: sec.id, name: sec.Section })));
    } catch (error) {
      Alert.alert('Error', 'Failed to load sections');
    }
  };

  const fetchStudents = async () => {
    if (!selectedClassId || !selectedSectionId) {
      Alert.alert('Validation', 'Please select Class and Section first');
      return;
    }
    setLoading(true);
    try {
      const url = `https://api.rademo.in//student/getAllByActiveSessionClassSection/${selectedClassId}/${selectedSectionId}`;
      const res = await fetch(url);
      const data = await res.json();
  
      // Extract and map only required info including student_session_id
      const formatted = data.map(student => ({
        id: student.id,
        firstName: student.firstName,
        lastName: student.lastName,
        studentSessionId: student.studentSession?.[0]?.id || null,
      }));
  
      setStudents(formatted);
      setSelectedStudents([]); // reset selection
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };
  

  const toggleStudent = (sessionId) => {
    if (!sessionId) return; // prevent undefined values
    if (selectedStudents.includes(sessionId)) {
      setSelectedStudents(selectedStudents.filter((sid) => sid !== sessionId));
    } else {
      setSelectedStudents([...selectedStudents, sessionId]);
    }
  };
  

  const handleAssignExam = async () => {
    if (selectedStudents.length === 0) {
      Alert.alert('No Students Selected', 'Please select at least one student.');
      return;
    }
  
    try {
      const bodyToSend = selectedStudents.map(sessionId => ({
        online_exam_id: exam_id,
        student_session_id: sessionId,
      }));
      const response = await fetch(`https://api.rademo.in//onlineExamStudent/sync/${exam_id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bodyToSend),
      });
  
      const result = await response.json();
      if (response.ok) {
        Alert.alert('Exam Assigned', `Assigned to students: ${selectedStudents.join(', ')}`);
        navigation.goBack();
      } else {
        throw new Error(result.message || 'Failed to assign exam');
      }
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to assign exam');
    }
  };
  
  

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Exam Name: {exam_name}</Text>

      {/* Class Picker */}
      <Text style={styles.label}>Select Class:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedClassId}
          onValueChange={(itemValue) => {
            setSelectedClassId(itemValue);
            fetchSections(itemValue);
          }}
        >
          <Picker.Item label="Select Class" value={null} />
          {classes.map(cls => (
            <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
          ))}
        </Picker>
      </View>

      {/* Section Picker */}
      <Text style={styles.label}>Select Section:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedSectionId}
          onValueChange={(itemValue) => setSelectedSectionId(itemValue)}
          enabled={sections.length > 0}
        >
          <Picker.Item label="Select Section" value={null} />
          {sections.map(sec => (
            <Picker.Item key={sec.id} label={sec.name} value={sec.id} />
          ))}
        </Picker>
      </View>

      {/* Search Students Button */}
      <TouchableOpacity style={styles.searchBtn} onPress={fetchStudents}>
        <Text style={styles.searchBtnText}>Search Students</Text>
      </TouchableOpacity>

      {/* Students List */}
      <Text style={styles.subHeader}>Select Students:</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 20 }} />
      ) : (
      
        <>
          <FlatList
            data={students}
            keyExtractor={(item) => item.id?.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.studentRow}
                onPress={() => toggleStudent(item.studentSessionId)}
              >
                <Text style={styles.studentName}>
                  {item.firstName} {item.lastName}
                </Text>
                <Text style={styles.checkbox}>
                  {selectedStudents.includes(item.studentSessionId) ? '✓' : ''}
                </Text>
              </TouchableOpacity>
            )}
            ListEmptyComponent={<Text style={{ marginTop: 20 }}>No students found.</Text>}
          />

          {/* Assign Exam Button */}
          <TouchableOpacity style={styles.searchBtn} onPress={handleAssignExam}>
            <Text style={styles.searchBtnText}>Assign Exam</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
  pickerContainer: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginVertical: 8 },
  subHeader: { fontSize: 16, marginTop: 20, marginBottom: 10 },
  studentRow: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#eee',
    borderRadius: 6,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  studentName: { fontSize: 16 },
  checkbox: { fontSize: 20, fontWeight: 'bold' },
  searchBtn: { backgroundColor: '#2196F3', padding: 12, borderRadius: 8, marginTop: 10, alignItems: 'center' },
  searchBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});










