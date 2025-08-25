import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert, PermissionsAndroid, Platform } from 'react-native';
import axios from 'axios';
import RNFS from 'react-native-fs';
import XLSX from 'xlsx';
import Share from 'react-native-share';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNPrint from 'react-native-print';
import API_ENDPOINTS from '../../Api/ApiConfig'; 

const DisableReason = () => {
  const [reasons, setReasons] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [reasonName, setReasonName] = useState('');
  const [editingId, setEditingId] = useState(null);



  useEffect(() => {
    fetchReasons();
  }, []);

  const fetchReasons = async () => {
    try {
      const res = await axios.get(API_ENDPOINTS.DISABLE_REASON);
      setReasons(res.data);
    } catch (err) {
      console.error('Error fetching reasons:', err);
      Alert.alert('Error', 'Failed to load disable reasons');
    }
  };

  const handleSave = async () => {
    if (reasonName.trim() === '') {
      Alert.alert('Validation', 'Please enter a reason name');
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API_ENDPOINTS.DISABLE_REASON}/${editingId}`, { reason: reasonName });
        Alert.alert('Success', 'Reason updated successfully');
      } else {
        await axios.post(API_ENDPOINTS.DISABLE_REASON, { reason: reasonName });
        Alert.alert('Success', 'Reason added successfully');
      }
      setReasonName('');
      setEditingId(null);
      fetchReasons();
    } catch (err) {
      console.error('Error saving reason:', err);
      Alert.alert('Error', 'Failed to save reason');
    }
  };

  const handleDelete = async (id) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this reason?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          try {
            await axios.delete(`${API_ENDPOINTS.DISABLE_REASON}/${id}`);
            Alert.alert('Deleted', 'Reason deleted successfully');
            fetchReasons();
          } catch (err) {
            console.error('Error deleting reason:', err);
            Alert.alert('Error', 'Failed to delete reason');
          }
        }
      }
    ]);
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setReasonName(item.reason);
  };

  const filteredReasons = reasons.filter(reasonItem =>
    (reasonItem.reason || '').toLowerCase().includes(searchText.toLowerCase())
  );

  // CSV Export
  const exportCSV = async () => {
    const csvContent = 'Reason\n' + reasons.map(r => `"${r.reason}"`).join('\n');
    const path = `${RNFS.DownloadDirectoryPath}/disable_reasons.csv`;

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
    const ws = XLSX.utils.json_to_sheet(reasons);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Reasons');
    const wbout = XLSX.write(wb, { type: 'binary', bookType: 'xlsx' });

    const path = `${RNFS.DownloadDirectoryPath}/disable_reasons.xlsx`;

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
      <h1>Disable Reasons</h1>
      <ul>
        ${reasons.map(r => `<li>${r.reason}</li>`).join('')}
      </ul>
    `;

    try {
      const options = {
        html: htmlContent,
        fileName: 'disable_reasons',
        directory: 'Documents',
      };

      const file = await RNHTMLtoPDF.convert(options);
      Share.open({ url: 'file://' + file.filePath });
    } catch (err) {
      console.error('PDF Export Error:', err);
      Alert.alert('Error', 'Failed to export PDF');
    }
  };

  // Print Functionality
  const handlePrint = async () => {
    const htmlContent = `
      <h1>Disable Reasons</h1>
      <ul>
        ${reasons.map(r => `<li>${r.reason}</li>`).join('')}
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
      <Text style={styles.header}>Add Disable Reason</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter reason name"
        value={reasonName}
        onChangeText={setReasonName}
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
        data={filteredReasons}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.reasonText}>{item.reason}</Text>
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
        ListEmptyComponent={<Text style={styles.emptyText}>No reasons found</Text>}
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

export default DisableReason;
