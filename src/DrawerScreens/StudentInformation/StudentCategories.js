import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import axios from 'axios';
import RNFS from 'react-native-fs';
import XLSX from 'xlsx';
import Share from 'react-native-share';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNPrint from 'react-native-print';
import API_ENDPOINTS from '../../Api/ApiConfig';

const StudentCategories = () => {
  const [categories, setCategories] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [editingId, setEditingId] = useState(null);

  //const STUDENT_CATEGORIES = 'https://api.rademo.in//category'; // Change to your backend URL

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get(API_ENDPOINTS.STUDENT_CATEGORIES);
      setCategories(res.data);
    } catch (err) {
      console.error('Error fetching categories:', err);
      Alert.alert('Error', 'Failed to load categories');
    }
  };

  const handleSave = async () => {
    if (categoryName.trim() === '') {
      Alert.alert('Validation', 'Please enter category name');
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API_ENDPOINTS.STUDENT_CATEGORIES}/${editingId}`, { category: categoryName });
        Alert.alert('Success', 'Category updated successfully');
      } else {
        await axios.post(API_ENDPOINTS.STUDENT_CATEGORIES, { category: categoryName });
        Alert.alert('Success', 'Category added successfully');
      }
      setCategoryName('');
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      console.error('Error saving category:', err);
      Alert.alert('Error', 'Failed to save category');
    }
  };

  const handleDelete = async (id) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this category?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          try {
            await axios.delete(`${API_ENDPOINTS.STUDENT_CATEGORIES}/${id}`);
            Alert.alert('Deleted', 'Category deleted successfully');
            fetchCategories();
          } catch (err) {
            console.error('Error deleting category:', err);
            Alert.alert('Error', 'Failed to delete category');
          }
        }
      }
    ]);
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setCategoryName(item.category);
  };

  const filteredCategories = categories.filter(item =>
    (item.category || '').toLowerCase().includes(searchText.toLowerCase())
  );

  // CSV Export
  const exportCSV = async () => {
    const csvContent = 'Category\n' + categories.map(c => `"${c.category}"`).join('\n');
    const path = `${RNFS.DownloadDirectoryPath}/student_categories.csv`;

    try {
      await RNFS.writeFile(path, csvContent, 'utf8');
      Share.open({ url: 'file://' + path });
    } catch (err) {
      console.error('CSV Export Error:', err);
      Alert.alert('Error', 'Failed to export CSV');
    }
  };

  // Excel Export
  const exportExcel = async () => {
    const ws = XLSX.utils.json_to_sheet(categories);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Categories');
    const wbout = XLSX.write(wb, { type: 'binary', bookType: 'xlsx' });

    const path = `${RNFS.DownloadDirectoryPath}/student_categories.xlsx`;

    try {
      await RNFS.writeFile(path, wbout, 'ascii');
      Share.open({ url: 'file://' + path });
    } catch (err) {
      console.error('Excel Export Error:', err);
      Alert.alert('Error', 'Failed to export Excel');
    }
  };

  // PDF Export
  const exportPDF = async () => {
    const htmlContent = `
      <h1>Student Categories</h1>
      <ul>
        ${categories.map(c => `<li>${c.category}</li>`).join('')}
      </ul>
    `;

    try {
      const options = {
        html: htmlContent,
        fileName: 'student_categories',
        directory: 'Documents',
      };

      const file = await RNHTMLtoPDF.convert(options);
      Share.open({ url: 'file://' + file.filePath });
    } catch (err) {
      console.error('PDF Export Error:', err);
      Alert.alert('Error', 'Failed to export PDF');
    }
  };

  // Print
  const handlePrint = async () => {
    const htmlContent = `
      <h1>Student Categories</h1>
      <ul>
        ${categories.map(c => `<li>${c.category}</li>`).join('')}
      </ul>
    `;

    try {
      await RNPrint.print({ html: htmlContent });
    } catch (err) {
      console.error('Print Error:', err);
      Alert.alert('Error', 'Failed to print');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add Student Category</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter category name"
        value={categoryName}
        onChangeText={setCategoryName}
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.buttonText}>{editingId ? 'Update' : 'Save'}</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Search..."
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Export Buttons */}
      <View style={styles.exportContainer}>
        <TouchableOpacity style={styles.exportBtn} onPress={exportCSV}>
          <Text style={styles.exportText}>CSV</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.exportBtn} onPress={exportExcel}>
          <Text style={styles.exportText}>Excel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.exportBtn} onPress={exportPDF}>
          <Text style={styles.exportText}>PDF</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.exportBtn} onPress={handlePrint}>
          <Text style={styles.exportText}>Print</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredCategories}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.reasonText}>{item.category}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => startEdit(item)} style={styles.editBtn}>
                <Text style={styles.btnText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteBtn}>
                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No categories found</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9f9f9' },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, textAlign: 'center', color: '#333' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 12, backgroundColor: '#fff' },
  saveButton: { backgroundColor: '#4CAF50', padding: 12, borderRadius: 8, marginBottom: 20 },
  buttonText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  exportContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  exportBtn: { backgroundColor: '#007bff', padding: 10, borderRadius: 6 },
  exportText: { color: '#fff', fontWeight: 'bold' },
  listItem: {
    padding: 12, backgroundColor: '#fff', borderRadius: 8, marginBottom: 10,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2
  },
  reasonText: { fontSize: 16, color: '#333', flex: 1 },
  actions: { flexDirection: 'row' },
  editBtn: { backgroundColor: '#FFA500', padding: 8, borderRadius: 6, marginRight: 8 },
  deleteBtn: { backgroundColor: '#FF3B30', padding: 8, borderRadius: 6 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  emptyText: { textAlign: 'center', marginTop: 20, color: '#999' }
});

export default StudentCategories;
