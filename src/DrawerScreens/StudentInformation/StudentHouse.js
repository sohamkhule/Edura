// import React, { useState, useEffect } from 'react';
// import { View, Text, FlatList, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
// import axios from 'axios';
// import API_ENDPOINTS from '../../Api/ApiConfig';

// const StudentHouseList = () => {
//   const [houses, setHouses] = useState([]);
//   const [filteredHouses, setFilteredHouses] = useState([]);
//   const [searchText, setSearchText] = useState('');
//   const [house_name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [editingId, setEditingId] = useState(null);  // For tracking edit mode

//    // Adjusted for emulator

//   // Fetch all houses
//   const fetchHouses = async () => {
//     try {
//       const response = await axios.get(API_ENDPOINTS.API_URL);
//       setHouses(response.data);
//       setFilteredHouses(response.data);
//     } catch (error) {
//       console.error('Error fetching houses:', error);
//     }
//   };

//   useEffect(() => {
//     fetchHouses();
//   }, []);

//   // Search by name
//   const handleSearch = (text) => {
//     setSearchText(text);
//     const filtered = houses.filter(item =>
//       item.house_name?.toLowerCase().includes(text.toLowerCase())
//     );
//     setFilteredHouses(filtered);
//   };

//   // Add new house (POST)
//   const addHouse = async () => {
//     if (house_name.trim() === '') {
//       Alert.alert('Validation', 'Please enter the name');
//       return;
//     }

//     try {
//       const newHouse = { house_name, description };
//       const response = await axios.post(API_ENDPOINTS.API_URL, newHouse);
//       console.log('House added:', response.data);
//       setName('');
//       setDescription('');
//       fetchHouses();
//     } catch (error) {
//       console.error('Error adding house:', error);
//       Alert.alert('Error', 'Failed to add student house');
//     }
//   };

//   // Save edited house (PUT)
//   const saveEdit = async () => {
//     if (!editingId) return;

//     if (house_name.trim() === '') {
//       Alert.alert('Validation', 'Please enter the name');
//       return;
//     }

//     try {
//       const updatedHouse = { house_name, description };
//       await axios.put(`${API_ENDPOINTS.API_URL}/${editingId}`, updatedHouse);
//       Alert.alert('Success', 'Student house updated');
//       setEditingId(null);
//       setName('');
//       setDescription('');
//       fetchHouses();
//     } catch (error) {
//       console.error('Error updating house:', error);
//       Alert.alert('Error', 'Failed to update student house');
//     }
//   };

//   // Delete house (DELETE)
//   const deleteHouse = async (id) => {
//     Alert.alert(
//       'Confirm Delete',
//       'Are you sure you want to delete this house?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete', style: 'destructive', onPress: async () => {
//             try {
//               await axios.delete(`${API_ENDPOINTS.API_URL}/${id}`);
//               Alert.alert('Deleted', 'Student house deleted');
//               fetchHouses();
//             } catch (error) {
//               console.error('Error deleting house:', error);
//               Alert.alert('Error', 'Failed to delete student house');
//             }
//           }
//         }
//       ]
//     );
//   };

//   // Start editing - populate inputs
//   const startEdit = (item) => {
//     setEditingId(item.id);
//     setName(item.house_name);
//     setDescription(item.description || '');
//   };

//   // Render house item with delete & edit options
//   const renderItem = ({ item }) => (
//     <View style={styles.item}>
//       <Text style={styles.title}>Name: {item.house_name}</Text>
//       <Text>Description: {item.description || 'N/A'}</Text>

//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={styles.editButton} onPress={() => startEdit(item)}>
//           <Text style={styles.buttonTextSmall}>Edit</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.deleteButton} onPress={() => deleteHouse(item.id)}>
//           <Text style={styles.buttonTextSmall}>Delete</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Add/Edit Inputs */}
//       <TextInput
//         style={styles.input}
//         placeholder="Enter house name"
//         value={house_name}
//         onChangeText={setName}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Enter description"
//         value={description}
//         onChangeText={setDescription}
//       />
//       {editingId ? (
//         <View style={styles.editActions}>
//           <TouchableOpacity style={styles.button} onPress={saveEdit}>
//             <Text style={styles.buttonText}>Save Edit</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.cancelButton} onPress={() => {
//             setEditingId(null);
//             setName('');
//             setDescription('');
//           }}>
//             <Text style={styles.buttonText}>Cancel</Text>
//           </TouchableOpacity>
//         </View>
//       ) : (
//         <TouchableOpacity style={styles.button} onPress={addHouse}>
//           <Text style={styles.buttonText}>Add Student House</Text>
//         </TouchableOpacity>
//       )}

//       {/* Search */}
//       <TextInput
//         style={styles.input}
//         placeholder="Search by name"
//         value={searchText}
//         onChangeText={handleSearch}
//       />

//       {/* House List */}
//       <FlatList
//         data={filteredHouses}
//         keyExtractor={(item, index) => item.id?.toString() || index.toString()}
//         renderItem={renderItem}
//         ListEmptyComponent={<Text>No matching results</Text>}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: '#fff' },
//   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8, marginBottom: 12 },
//   item: { padding: 10, borderBottomWidth: 1, borderColor: '#eee' },
//   title: { fontWeight: 'bold' },
//   button: { backgroundColor: '#4CAF50', padding: 10, borderRadius: 8, marginBottom: 12 },
//   cancelButton: { backgroundColor: '#999', padding: 10, borderRadius: 8, marginBottom: 12, marginLeft: 10 },
//   buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
//   deleteButton: { backgroundColor: '#FF3B30', padding: 6, borderRadius: 6, marginTop: 6 },
//   editButton: { backgroundColor: '#FFA500', padding: 6, borderRadius: 6, marginTop: 6, marginRight: 10 },
//   buttonTextSmall: { color: '#fff', fontWeight: 'bold' },
//   buttonRow: { flexDirection: 'row', marginTop: 6 },
//   editActions: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }
// });

// export default StudentHouseList;


// import React, { useState, useEffect } from "react";
// import { View, Text, TouchableOpacity, FlatList, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import { MaterialIcons } from "@expo/vector-icons";
// import * as Print from "expo-print";
// import * as FileSystem from "expo-file-system";
// import * as Sharing from "expo-sharing";
// import * as DocumentPicker from "expo-document-picker";
// import * as CSV from "csv-string";
// import XLSX from "xlsx";

// const StudentHouseList = () => {
//   const navigation = useNavigation();
//   const [houses, setHouses] = useState([]);

//   useEffect(() => {
//     fetchHouses();
//   }, []);

//   const fetchHouses = async () => {
//     // Fetch data from API
//     const data = [
//       { id: 1, name: "Red House", students: 50 },
//       { id: 2, name: "Blue House", students: 40 },
//       { id: 3, name: "Green House", students: 45 },
//     ];
//     setHouses(data);
//   };

//   const exportCSV = () => {
//     const csvData = CSV.stringify([
//       ["ID", "Name", "Students"],
//       ...houses.map(({ id, name, students }) => [id, name, students]),
//     ]);
//     const fileUri = FileSystem.documentDirectory + "StudentHouseList.csv";
//     FileSystem.writeAsStringAsync(fileUri, csvData, { encoding: FileSystem.EncodingType.UTF8 }).then(() => {
//       Sharing.shareAsync(fileUri);
//     });
//   };

//   const exportExcel = () => {
//     const ws = XLSX.utils.json_to_sheet(houses);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Houses");
//     const excelData = XLSX.write(wb, { type: "base64", bookType: "xlsx" });
//     const fileUri = FileSystem.documentDirectory + "StudentHouseList.xlsx";
//     FileSystem.writeAsStringAsync(fileUri, excelData, { encoding: FileSystem.EncodingType.Base64 }).then(() => {
//       Sharing.shareAsync(fileUri);
//     });
//   };

//   const exportPDF = async () => {
//     const htmlContent = `
//       <html>
//         <body>
//           <h1>Student House List</h1>
//           <table border="1" width="100%">
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Students</th>
//             </tr>
//             ${houses.map(h => `<tr><td>${h.id}</td><td>${h.name}</td><td>${h.students}</td></tr>`).join("")}
//           </table>
//         </body>
//       </html>`;
    
//     const { uri } = await Print.printToFileAsync({ html: htmlContent });
//     Sharing.shareAsync(uri);
//   };

//   return (
//     <View style={{ flex: 1, padding: 20, backgroundColor: "#fff" }}>
//       <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 20 }}>Student House List</Text>
//       <FlatList
//         data={houses}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: "#ddd" }}>
//             <Text style={{ fontSize: 16 }}>{item.name} - {item.students} Students</Text>
//           </View>
//         )}
//       />
//       <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20 }}>
//         <TouchableOpacity style={{ backgroundColor: "#007bff", padding: 10, borderRadius: 5 }} onPress={exportCSV}>
//           <Text style={{ color: "#fff" }}>Export CSV</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={{ backgroundColor: "#28a745", padding: 10, borderRadius: 5 }} onPress={exportExcel}>
//           <Text style={{ color: "#fff" }}>Export Excel</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={{ backgroundColor: "#dc3545", padding: 10, borderRadius: 5 }} onPress={exportPDF}>
//           <Text style={{ color: "#fff" }}>Export PDF</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default StudentHouseList;


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { DataTable } from "@/components/ui/data-table";
// import { Input } from "@/components/ui/input";
// import { ExportToCsv } from "export-to-csv";
// import * as XLSX from "xlsx";
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// const StudentHouse = () => {
//   const [data, setData] = useState([]);
//   const [houseName, setHouseName] = useState("");
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get("/api/student-house");
//       setData(response.data);
//     } catch (error) {
//       console.error("Error fetching data", error);
//     }
//     setLoading(false);
//   };

//   const handleAddHouse = async () => {
//     if (!houseName) return;
//     setLoading(true);
//     try {
//       await axios.post("/api/student-house", { name: houseName });
//       setHouseName("");
//       fetchData();
//     } catch (error) {
//       console.error("Error adding house", error);
//     }
//     setLoading(false);
//   };

//   const handleDeleteHouse = async (id) => {
//     setLoading(true);
//     try {
//       await axios.delete(`/api/student-house/${id}`);
//       fetchData();
//     } catch (error) {
//       console.error("Error deleting house", error);
//     }
//     setLoading(false);
//   };

//   const exportToCSV = () => {
//     const csvExporter = new ExportToCsv({ filename: "student_houses" });
//     csvExporter.generateCsv(data);
//   };

//   const exportToExcel = () => {
//     const worksheet = XLSX.utils.json_to_sheet(data);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Houses");
//     XLSX.writeFile(workbook, "student_houses.xlsx");
//   };

//   const exportToPDF = () => {
//     const doc = new jsPDF();
//     doc.autoTable({ html: "#studentHouseTable" });
//     doc.save("student_houses.pdf");
//   };

//   return (
//     <Card>
//       <CardContent>
//         <h2 className="text-xl font-bold">Student House Management</h2>
//         <div className="flex gap-2 mt-4">
//           <Input
//             value={houseName}
//             onChange={(e) => setHouseName(e.target.value)}
//             placeholder="Enter house name"
//           />
//           <Button onClick={handleAddHouse} disabled={loading}>
//             Add House
//           </Button>
//         </div>
//         <div className="flex gap-2 mt-4">
//           <Button onClick={exportToCSV}>Export CSV</Button>
//           <Button onClick={exportToExcel}>Export Excel</Button>
//           <Button onClick={exportToPDF}>Export PDF</Button>
//         </div>
//         <DataTable
//           id="studentHouseTable"
//           columns={[
//             { Header: "ID", accessor: "id" },
//             { Header: "Name", accessor: "name" },
//             {
//               Header: "Actions",
//               accessor: "actions",
//               Cell: ({ row }) => (
//                 <Button onClick={() => handleDeleteHouse(row.original.id)}>
//                   Delete
//                 </Button>
//               ),
//             },
//           ]}
//           data={data}
//           loading={loading}
//         />
//       </CardContent>
//     </Card>
//   );
// };

// export default StudentHouse;


import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import axios from 'axios';
import API_ENDPOINTS from '../../Api/ApiConfig';

const StudentHouseList = () => {
  const [houses, setHouses] = useState([]);
  const [filteredHouses, setFilteredHouses] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [house_name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchHouses = async () => {
    try {
      const response = await axios.get(API_ENDPOINTS.API_URL);
      setHouses(response.data);
      setFilteredHouses(response.data);
    } catch (error) {
      console.error('Error fetching houses:', error);
    }
  };

  useEffect(() => {
    fetchHouses();
  }, []);

  const handleSearch = (text) => {
    setSearchText(text);
    const filtered = houses.filter(item =>
      item.house_name?.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredHouses(filtered);
  };

  const addHouse = async () => {
    if (house_name.trim() === '') {
      Alert.alert('Validation', 'Please enter the name');
      return;
    }

    try {
      const newHouse = { house_name, description };
      await axios.post(API_ENDPOINTS.API_URL, newHouse);
      setName('');
      setDescription('');
      fetchHouses();
    } catch (error) {
      console.error('Error adding house:', error);
      Alert.alert('Error', 'Failed to add student house');
    }
  };

  const saveEdit = async () => {
    if (!editingId) return;

    if (house_name.trim() === '') {
      Alert.alert('Validation', 'Please enter the name');
      return;
    }

    try {
      const updatedHouse = { house_name, description };
      await axios.put(`${API_ENDPOINTS.API_URL}/${editingId}`, updatedHouse);
      Alert.alert('Success', 'Student house updated');
      setEditingId(null);
      setName('');
      setDescription('');
      fetchHouses();
    } catch (error) {
      console.error('Error updating house:', error);
      Alert.alert('Error', 'Failed to update student house');
    }
  };

  const deleteHouse = async (id) => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this house?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete', style: 'destructive', onPress: async () => {
            try {
              await axios.delete(`${API_ENDPOINTS.API_URL}/${id}`);
              Alert.alert('Deleted', 'Student house deleted');
              fetchHouses();
            } catch (error) {
              console.error('Error deleting house:', error);
              Alert.alert('Error', 'Failed to delete student house');
            }
          }
        }
      ]
    );
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setName(item.house_name);
    setDescription(item.description || '');
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={styles.itemRow}>
        <View style={styles.itemText}>
          <Text style={styles.title}>Name: {item.house_name}</Text>
          <Text>Description: {item.description || 'N/A'}</Text>
        </View>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.editButton} onPress={() => startEdit(item)}>
            <Text style={styles.buttonTextSmall}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={() => deleteHouse(item.id)}>
            <Text style={styles.buttonTextSmall}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter house name"
        value={house_name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
      />
      {editingId ? (
        <View style={styles.editActions}>
          <TouchableOpacity style={styles.button} onPress={saveEdit}>
            <Text style={styles.buttonText}>Save Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={() => {
            setEditingId(null);
            setName('');
            setDescription('');
          }}>
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.button} onPress={addHouse}>
          <Text style={styles.buttonText}>Add Student House</Text>
        </TouchableOpacity>
      )}

      <TextInput
        style={styles.input}
        placeholder="Search by name"
        value={searchText}
        onChangeText={handleSearch}
      />

      <FlatList
        data={filteredHouses}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No matching results</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8, marginBottom: 12 },
  item: { padding: 10, borderBottomWidth: 1, borderColor: '#eee' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemText: { flex: 1 },
  title: { fontWeight: 'bold' },
  buttonRow: { flexDirection: 'row' },
  button: { backgroundColor: '#4CAF50', padding: 10, borderRadius: 8, marginBottom: 12 },
  cancelButton: { backgroundColor: '#999', padding: 10, borderRadius: 8, marginBottom: 12, marginLeft: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  deleteButton: { backgroundColor: '#FF3B30', padding: 6, borderRadius: 6, marginLeft: 10 },
  editButton: { backgroundColor: '#FFA500', padding: 6, borderRadius: 6 },
  buttonTextSmall: { color: '#fff', fontWeight: 'bold' },
  editActions: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }
});

export default StudentHouseList;
