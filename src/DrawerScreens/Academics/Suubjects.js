import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { RadioButton, IconButton } from "react-native-paper";

const BASE_URL = "https://api.rademo.in//subjects";

const Subjects = () => {
  const [subjectName, setSubjectName] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [subjectType, setSubjectType] = useState("Theory");
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}/subject`);

      const formattedSubjects = response.data.map((item) => ({
        id: item.id,
        name: item.SubjectName,
        code: item.SubjectCode,
        type: item.SubjectType,
      }));
      setSubjects(formattedSubjects);
    } catch (error) {
      Alert.alert("Error", "Failed to fetch subjects.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!subjectName || !subjectCode) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }
    setLoading(true);
    try {
      if (editMode) {
        await axios.put(`${BASE_URL}/subject/${editId}`, {
          SubjectName: subjectName,
          SubjectCode: subjectCode,
          SubjectType: subjectType,
        });
        Alert.alert("Success", "Subject updated successfully!");
      } else {
        await axios.post(`${BASE_URL}/addSubject`, {
          SubjectName: subjectName,
          SubjectCode: subjectCode,
          SubjectType: subjectType,
        });
        Alert.alert("Success", "Subject added successfully!");
      }
      fetchSubjects();
      resetForm();
    } catch (error) {
      Alert.alert("Error", "Operation failed.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteSubject = async (id) => {
    setLoading(true);
    try {
      await axios.delete(`${BASE_URL}/subject/${id}`);

      Alert.alert("Deleted", "Subject removed successfully!");
      fetchSubjects();
    } catch (error) {
      Alert.alert("Error", "Failed to delete subject.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const editSubject = (subject) => {
    setSubjectName(subject.name);
    setSubjectCode(subject.code);
    setSubjectType(subject.type);
    setEditMode(true);
    setEditId(subject.id);
  };

  const resetForm = () => {
    setSubjectName("");
    setSubjectCode("");
    setSubjectType("Theory");
    setEditMode(false);
    setEditId(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.label}>Subject Name *</Text>
        <TextInput
          style={styles.input}
          value={subjectName}
          onChangeText={setSubjectName}
          placeholder="Enter subject name"
        />

        <Text style={styles.label}>Subject Type</Text>
        <View style={styles.radioContainer}>
          <RadioButton.Group onValueChange={setSubjectType} value={subjectType}>
            <View style={styles.radioOption}>
              <RadioButton value="Theory" />
              <Text>Theory</Text>
            </View>
            <View style={styles.radioOption}>
              <RadioButton value="Practical" />
              <Text>Practical</Text>
            </View>
          </RadioButton.Group>
        </View>

        <Text style={styles.label}>Subject Code</Text>
        <TextInput
          style={styles.input}
          value={subjectCode}
          onChangeText={setSubjectCode}
          placeholder="Enter subject code"
        />

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>{editMode ? "Update" : "Save"}</Text>
        </TouchableOpacity>

        {editMode && (
          <TouchableOpacity style={styles.cancelButton} onPress={resetForm}>
            <Text style={styles.cancelButtonText}>Cancel Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading && <ActivityIndicator size="large" color="#4CAF50" />}

      <View style={styles.tableHeader}>
        <Text style={[styles.tableHeaderText, styles.flex1]}>Subject</Text>
        <Text style={[styles.tableHeaderText, styles.flex1]}>Code</Text>
        <Text style={[styles.tableHeaderText, styles.flex1]}>Type</Text>
        <Text style={[styles.tableHeaderText, styles.flex1]}>Actions</Text>
      </View>

      <FlatList
        data={subjects}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.flex1]}>{item.name}</Text>
            <Text style={[styles.tableCell, styles.flex1]}>{item.code}</Text>
            <Text style={[styles.tableCell, styles.flex1]}>{item.type}</Text>
            <View style={[styles.actionButtons, styles.flex1]}>
              <IconButton icon="pencil" color="blue" size={20} onPress={() => editSubject(item)} />
              <IconButton icon="delete" color="red" size={20} onPress={() => deleteSubject(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  formContainer: { marginBottom: 20 },
  label: { fontSize: 16, fontWeight: "bold" },
  input: { borderWidth: 1, padding: 8, marginBottom: 10, borderRadius: 5 },
  button: { backgroundColor: "blue", padding: 10, borderRadius: 5, alignItems: "center" },
  buttonText: { color: "white", fontWeight: "bold" },
  cancelButton: { marginTop: 10, padding: 10, alignItems: "center" },
  cancelButtonText: { color: "red" },
  tableHeader: { flexDirection: "row", backgroundColor: "#ddd", padding: 10 },
  tableHeaderText: { fontWeight: "bold", textAlign: "center" },
  tableRow: { flexDirection: "row", padding: 10, borderBottomWidth: 1 },
  tableCell: { textAlign: "center" },
  actionButtons: { flexDirection: "row", justifyContent: "center" },
  flex1: { flex: 1 },
});

export default Subjects;

// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   Alert,
//   StyleSheet,
//   ActivityIndicator,
// } from "react-native";
// import axios from "axios";
// import { RadioButton, IconButton } from "react-native-paper";
// import * as FileSystem from 'expo-file-system';
// import * as Sharing from 'expo-sharing';
// import * as Print from 'expo-print';
// import { shareAsync } from 'expo-sharing';
// import * as XLSX from 'xlsx';

// const BASE_URL = "https://api.rademo.in//subjects";

// const Subjects = () => {
//   const [subjectName, setSubjectName] = useState("");
//   const [subjectCode, setSubjectCode] = useState("");
//   const [subjectType, setSubjectType] = useState("Theory");
//   const [subjects, setSubjects] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     fetchSubjects();
//   }, []);

//   const fetchSubjects = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(`${BASE_URL}/subject`);
//       const formattedSubjects = response.data.map((item) => ({
//         id: item.id,
//         name: item.SubjectName,
//         code: item.SubjectCode,
//         type: item.SubjectType,
//       }));
//       setSubjects(formattedSubjects);
//     } catch (error) {
//       Alert.alert("Error", "Failed to fetch subjects.");
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const exportCSV = async () => {
//     const csvData = subjects.map(sub => `${sub.name},${sub.code},${sub.type}`).join("\n");
//     const fileUri = FileSystem.documentDirectory + 'subjects.csv';
//     await FileSystem.writeAsStringAsync(fileUri, csvData);
//     await Sharing.shareAsync(fileUri);
//   };

//   const exportExcel = async () => {
//     const worksheet = XLSX.utils.json_to_sheet(subjects);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Subjects");
//     const excelData = XLSX.write(workbook, { type: "base64", bookType: "xlsx" });
//     const fileUri = FileSystem.documentDirectory + "subjects.xlsx";
//     await FileSystem.writeAsStringAsync(fileUri, excelData, { encoding: FileSystem.EncodingType.Base64 });
//     await Sharing.shareAsync(fileUri);
//   };

//   const exportPDF = async () => {
//     const html = `<html><body><h2>Subjects List</h2><table border='1'><tr><th>Name</th><th>Code</th><th>Type</th></tr>${subjects.map(sub => `<tr><td>${sub.name}</td><td>${sub.code}</td><td>${sub.type}</td></tr>`).join('')}</table></body></html>`;
//     const { uri } = await Print.printToFileAsync({ html });
//     await shareAsync(uri);
//   };

//   const printData = async () => {
//     const html = `<html><body><h2>Subjects List</h2><table border='1'><tr><th>Name</th><th>Code</th><th>Type</th></tr>${subjects.map(sub => `<tr><td>${sub.name}</td><td>${sub.code}</td><td>${sub.type}</td></tr>`).join('')}</table></body></html>`;
//     await Print.printAsync({ html });
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={subjects}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.tableRow}>
//             <Text style={[styles.tableCell, styles.flex1]}>{item.name}</Text>
//             <Text style={[styles.tableCell, styles.flex1]}>{item.code}</Text>
//             <Text style={[styles.tableCell, styles.flex1]}>{item.type}</Text>
//           </View>
//         )}
//       />

//       <View style={styles.exportContainer}>
//         <TouchableOpacity style={[styles.exportBtn, styles.csvBtn]} onPress={exportCSV}><Text style={styles.exportText}>CSV</Text></TouchableOpacity>
//         <TouchableOpacity style={[styles.exportBtn, styles.excelBtn]} onPress={exportExcel}><Text style={styles.exportText}>Excel</Text></TouchableOpacity>
//         <TouchableOpacity style={[styles.exportBtn, styles.pdfBtn]} onPress={exportPDF}><Text style={styles.exportText}>PDF</Text></TouchableOpacity>
//         <TouchableOpacity style={[styles.exportBtn, styles.printBtn]} onPress={printData}><Text style={styles.exportText}>Print</Text></TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20 },
//   exportContainer: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20 },
//   exportBtn: { padding: 12, borderRadius: 6, width: '22%', alignItems: 'center' },
//   csvBtn: { backgroundColor: '#007bff' },
//   excelBtn: { backgroundColor: '#28a745' },
//   pdfBtn: { backgroundColor: '#dc3545' },
//   printBtn: { backgroundColor: '#ffc107' },
//   exportText: { color: '#fff', fontWeight: 'bold'},
// });

// export default Subjects;
