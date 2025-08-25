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
import RNFS from 'react-native-fs';
import XLSX from 'xlsx';
import Share from 'react-native-share';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNPrint from 'react-native-print';
import API_ENDPOINTS from '../../Api/ApiConfig';

const MultiClassStudent = () => {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [students, setStudents] = useState([]);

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
      setSections([]); // Reset sections when class changes
      setSelectedSectionId(null); // Reset selected section
      const res = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
      const data = await res.json();
      setSections(data.map(sec => ({ id: sec.id, name: sec.Section })));
    } catch (error) {
      Alert.alert('Error', 'Failed to load sections');
    }
  };

  const onSearch = async () => {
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

  // CSV Export
  const exportCSV = async () => {
    const csvContent = 'Student Name, Roll No\n' + students.map(s => `"${s.firstName} ${s.lastName}", "${s.roll_no}"`).join('\n');
    const path = `${RNFS.DownloadDirectoryPath}/students.csv`;
    await RNFS.writeFile(path, csvContent, 'utf8');
    Share.open({ url: 'file://' + path });
  };

  // Excel Export
  const exportExcel = async () => {
    const ws = XLSX.utils.json_to_sheet(students);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Students');
    const wbout = XLSX.write(wb, { type: 'binary', bookType: 'xlsx' });
    const path = `${RNFS.DownloadDirectoryPath}/students.xlsx`;
    await RNFS.writeFile(path, wbout, 'ascii');
    Share.open({ url: 'file://' + path });
  };

  // PDF Export
  const exportPDF = async () => {
    const htmlContent = `<h1>Student List</h1><ul>${students.map(s => `<li>${s.firstName} ${s.lastName} (Roll: ${s.roll_no})</li>`).join('')}</ul>`;
    const options = { html: htmlContent, fileName: 'students', directory: 'Documents' };
    const file = await RNHTMLtoPDF.convert(options);
    Share.open({ url: 'file://' + file.filePath });
  };

  // Print Functionality
  const handlePrint = async () => {
    const htmlContent = `<h1>Student List</h1><ul>${students.map(s => `<li>${s.firstName} ${s.lastName} (Roll: ${s.roll_no})</li>`).join('')}</ul>`;
    await RNPrint.print({ html: htmlContent });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Multi Class Student</Text>

      {/* Class Selection */}
      <Text style={styles.label}>Select Class:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedClassId}
          onValueChange={(itemValue) => {
            setSelectedClassId(itemValue);
            fetchSections(itemValue);
          }}
          style={styles.picker}
        >
          <Picker.Item label="Select Class" value={null} />
          {classes.map(cls => (
            <Picker.Item key={cls.id} label={cls.name} value={cls.id} />
          ))}
        </Picker>
      </View>

      {/* Section Selection */}
      <Text style={styles.label}>Select Section:</Text>
      <View style={styles.pickerContainer}>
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
      </View>

      <TouchableOpacity onPress={onSearch} style={styles.searchBtn}>
        <Text style={styles.searchBtnText}>Search</Text>
      </TouchableOpacity>

      <View style={styles.exportContainer}>
        <TouchableOpacity style={styles.exportBtn} onPress={exportCSV}><Text style={styles.exportText}>CSV</Text></TouchableOpacity>
        <TouchableOpacity style={styles.exportBtn} onPress={exportExcel}><Text style={styles.exportText}>Excel</Text></TouchableOpacity>
        <TouchableOpacity style={styles.exportBtn} onPress={exportPDF}><Text style={styles.exportText}>PDF</Text></TouchableOpacity>
        <TouchableOpacity style={styles.exportBtn} onPress={handlePrint}><Text style={styles.exportText}>Print</Text></TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={students}
          keyExtractor={item => item.id?.toString()}
          renderItem={({ item }) => (
            <View style={styles.studentItem}>
              <Text style={styles.studentText}>{item.firstName} {item.lastName} (Roll: {item.roll_no})</Text>
            </View>
          )}
          ListEmptyComponent={<Text style={{ marginTop: 20 }}>No students found.</Text>}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff', flex: 1 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
  pickerContainer: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginVertical: 8 },
  picker: { height: 50, width: '100%' },
  searchBtn: { backgroundColor: '#2196F3', padding: 12, borderRadius: 8, marginTop: 20, alignItems: 'center', marginBottom: 20 },
  exportContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16, marginTop: 10 },
  exportBtn: { backgroundColor: '#007bff', padding: 10, borderRadius: 6 },
  exportText: { color: '#fff', fontWeight: 'bold' },
  studentItem: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  studentText: { fontSize: 15 },
});

export default MultiClassStudent;