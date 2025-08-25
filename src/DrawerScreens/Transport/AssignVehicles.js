// import React, { useState } from 'react'; 
// import { View, StyleSheet, FlatList, Alert, ScrollView } from 'react-native'; 
// import { Text, Button, Checkbox, TextInput, Card, Divider, IconButton } from 'react-native-paper'; 
// import RNPickerSelect from 'react-native-picker-select';

// const AssignVehicleRouteScreen = () => { 
//   const [selectedRoute, setSelectedRoute] = useState(''); 
//   const [selectedVehicles, setSelectedVehicles] = useState([]); 
//   const [routeList, setRouteList] = useState([ 
//     { label: 'Karve Nagar', value: 'Karve Nagar' }, 
//     { label: 'Anadwadi', value: 'Anadwadi' }, 
//     { label: 'Umbervihire', value: 'Umbervihire' }, 
//     { label: 'Chandanapuri', value: 'Chandanapuri' }, 
//     { label: 'Katraj', value: 'Katraj' }, 
//     { label: 'Hiwargaon Phata', value: 'Hiwargaon Phata' }, 
//   ]); 

//   const vehicleOptions = [ 
//     'MH15 3456', 
//     'MH15 1999', 
//     'MH15 1999', 
//     'MH 41 4373', 
//   ]; 

//   const [vehicleRouteMap, setVehicleRouteMap] = useState([ 
//     { route: 'Karve Nagar', vehicles: ['MH 41 4373'] }, 
//     { route: 'Anadwadi', vehicles: ['MH15 1999'] }, 
//     { route: 'Umbervihire', vehicles: ['MH15 1999', 'MH15 3456'] }, 
//     { route: 'Chandanapuri', vehicles: ['MH15 1999'] }, 
//     { route: 'Katraj', vehicles: ['MH15 1999'] }, 
//     { route: 'Hiwargaon Phata', vehicles: ['MH15 3456'] }, 
//   ]); 

//   const handleToggleVehicle = (vehicle) => { 
//     setSelectedVehicles((prev) => 
//       prev.includes(vehicle) 
//         ? prev.filter((v) => v !== vehicle) 
//         : [...prev, vehicle] 
//     ); 
//   };

//   const handleSave = () => { 
//     if (!selectedRoute || selectedVehicles.length === 0) { 
//       Alert.alert('Please select a route and at least one vehicle'); 
//       return; 
//     } 
//     const newEntry = { route: selectedRoute, vehicles: selectedVehicles }; 
//     setVehicleRouteMap([...vehicleRouteMap, newEntry]); 
//     setSelectedRoute(''); 
//     setSelectedVehicles([]); 
//   };

//   const handleDelete = (index) => { 
//     const newList = [...vehicleRouteMap]; 
//     newList.splice(index, 1); 
//     setVehicleRouteMap(newList); 
//   };

//   const renderVehicleRouteItem = ({ item, index }) => (
//     <View style={styles.tableRow}>
//       <Text style={styles.tableCell}>{item.route}</Text>
//       <Text style={styles.tableCell}>{item.vehicles.join(', ')}</Text>
//       <View style={styles.iconCell}>
//         <IconButton icon="pencil" size={20} onPress={() => Alert.alert('Edit pressed')} />
//         <IconButton icon="delete" size={20} onPress={() => handleDelete(index)} />
//       </View>
//     </View>
//   );
  

//   return ( 
//     <ScrollView style={styles.container}> 
//       <View style={styles.formContainer}> 
//         <Card style={styles.card}> 
//           <Card.Title title="Assign Vehicle On Route" /> 
//           <Card.Content> 
//             <Text style={styles.label}>Route *</Text>
//             <View style={styles.pickerContainer}>
//               <RNPickerSelect 
//                 onValueChange={(value) => setSelectedRoute(value)} 
//                 items={routeList} 
//                 value={selectedRoute} 
//                 placeholder={{ label: 'Select Route', value: null }} 
//                 style={{
//                   inputIOS: styles.picker,
//                   inputAndroid: styles.picker
//                 }}
//               />
//             </View>
//             <Text style={styles.label}>Vehicle *</Text> 
//             {vehicleOptions.map((vehicle, idx) => ( 
//               <View key={idx} style={styles.checkboxContainer}> 
//                 <Checkbox 
//                   status={selectedVehicles.includes(vehicle) ? 'checked' : 'unchecked'} 
//                   onPress={() => handleToggleVehicle(vehicle)} 
//                 /> 
//                 <Text>{vehicle}</Text> 
//               </View> 
//             ))} 
//             <Button mode="contained" onPress={handleSave} style={styles.searchBtn}> 
//               Save 
//             </Button> 
//           </Card.Content> 
//         </Card> 
//       </View> 

//       <View style={styles.listContainer}> 
//         <Card> 
//           <Card.Title title="Vehicle Route List" /> 
//           <Card.Content> 
//             <TextInput label="Search..." mode="outlined" /> 
//             <Divider style={{ marginVertical: 10 }} /> 
//             <View style={styles.tableHeader}> 
//               <Text style={styles.tableHeaderCell}>Route</Text> 
//               <Text style={styles.tableHeaderCell}>Vehicle</Text> 
//               <Text style={styles.tableHeaderCell}>Action</Text> 
//             </View> 
//             <FlatList 
//               data={vehicleRouteMap} 
//               keyExtractor={(_, index) => index.toString()} 
//               renderItem={renderVehicleRouteItem} 
//             /> 
//             <Text style={{ marginTop: 10 }}> 
//               Records: 1 to {vehicleRouteMap.length} of {vehicleRouteMap.length} 
//             </Text> 
//           </Card.Content> 
//         </Card> 
//       </View> 
//     </ScrollView> 
//   ); 
// };

// const styles = StyleSheet.create({
//     container: { padding: 16, backgroundColor: '#fff', flex: 1 },
//     header: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#333' },
//     label: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
//     pickerContainer: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginVertical: 8 },
//     picker: { height: 50, width: '100%' },
//     searchBtn: { backgroundColor: '#2196F3', padding: 12, borderRadius: 8, marginTop: 20, alignItems: 'center', marginBottom: 20 },
//     exportContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16, marginTop: 10 },
//     exportBtn: { backgroundColor: '#007bff', padding: 10, borderRadius: 6 },
//     exportText: { color: '#fff', fontWeight: 'bold' },
//     studentItem: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
//     studentText: { fontSize: 15 },
//     checkboxContainer: { flexDirection: 'row', alignItems: 'center' },
//     listContainer: { flex: 1, marginTop: 20 },
//     tableHeader: { flexDirection: 'row', backgroundColor: '#f1f1f1', padding: 10 },
//     tableHeaderCell: { flex: 1, fontWeight: 'bold', color: '#333' },
//     tableRow: { flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 5, borderBottomWidth: 1, borderBottomColor: '#ccc', alignItems: 'center' },
//     tableCell: { flex: 1, color: '#555' },
//     iconCell: { flex: 0.6, flexDirection: 'row', justifyContent: 'flex-start' },
//   });
  

// export default AssignVehicleRouteScreen;



import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Alert, ScrollView } from 'react-native';
import { Text, Button, Checkbox, TextInput, Card, Divider, IconButton } from 'react-native-paper';
import RNPickerSelect from 'react-native-picker-select';

const AssignVehicleRouteScreen = () => {
  const [selectedRoute, setSelectedRoute] = useState('');
  const [selectedVehicles, setSelectedVehicles] = useState([]);
  const [routeList, setRouteList] = useState([]);
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [vehicleRouteMap, setVehicleRouteMap] = useState([
    { route: 'Karve Nagar', vehicles: ['MH 41 4373'] },
    { route: 'Anadwadi', vehicles: ['MH15 1999'] },
    { route: 'Umbervihire', vehicles: ['MH15 1999', 'MH15 3456'] },
    { route: 'Chandanapuri', vehicles: ['MH15 1999'] },
    { route: 'Katraj', vehicles: ['MH15 1999'] },
    { route: 'Hiwargaon Phata', vehicles: ['MH15 3456'] },
  ]);

  // Fetch routes and vehicles
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch routes
        const routeResponse = await fetch('https://api.rademo.in//transportRoute/transportroute');
        const routeData = await routeResponse.json();
        const formattedRoutes = routeData.map(route => ({
          label: route.route_title || route.name,
          value: route.route_title || route.name,
        }));
        setRouteList(formattedRoutes);

        // Fetch vehicles
        const vehicleResponse = await fetch('https://api.rademo.in//Vehicle/vehicle');
        const vehicleData = await vehicleResponse.json();
        const vehicleNumbers = vehicleData.map(vehicle => vehicle.vehicle_no); // Adjust based on API response
        setVehicleOptions(vehicleNumbers);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const handleToggleVehicle = (vehicle) => {
    setSelectedVehicles((prev) =>
      prev.includes(vehicle) ? prev.filter((v) => v !== vehicle) : [...prev, vehicle]
    );
  };

  const handleSave = () => {
    if (!selectedRoute || selectedVehicles.length === 0) {
      Alert.alert('Please select a route and at least one vehicle');
      return;
    }
    const newEntry = { route: selectedRoute, vehicles: selectedVehicles };
    setVehicleRouteMap([...vehicleRouteMap, newEntry]);
    setSelectedRoute('');
    setSelectedVehicles([]);
  };

  const handleDelete = (index) => {
    const newList = [...vehicleRouteMap];
    newList.splice(index, 1);
    setVehicleRouteMap(newList);
  };

  const renderVehicleRouteItem = ({ item, index }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.route}</Text>
      <Text style={styles.tableCell}>{item.vehicles.join(', ')}</Text>
      <View style={styles.iconCell}>
        <IconButton icon="pencil" size={20} onPress={() => Alert.alert('Edit pressed')} />
        <IconButton icon="delete" size={20} onPress={() => handleDelete(index)} />
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Card style={styles.card}>
          <Card.Title title="Assign Vehicle On Route" />
          <Card.Content>
            <Text style={styles.label}>Route*</Text>
            <View style={styles.pickerContainer}>
              <RNPickerSelect
                onValueChange={(value) => setSelectedRoute(value)}
                items={routeList}
                value={selectedRoute}
                placeholder={{ label: 'Select Route', value: null }}
                style={{
                  inputIOS: styles.picker,
                  inputAndroid: styles.picker,
                }}
              />
            </View>
            <Text style={styles.label}>Vehicle *</Text>
            {vehicleOptions.map((vehicle, idx) => (
              <View key={idx} style={styles.checkboxContainer}>
                <Checkbox
                  status={selectedVehicles.includes(vehicle) ? 'checked' : 'unchecked'}
                  onPress={() => handleToggleVehicle(vehicle)}
                />
                <Text>{vehicle}</Text>
              </View>
            ))}
            <Button mode="contained" onPress={handleSave} style={styles.searchBtn}>
              Save
            </Button>
          </Card.Content>
        </Card>
      </View>

      <View style={styles.listContainer}>
        <Card>
          <Card.Title title="Vehicle Route List" />
          <Card.Content>
            <TextInput label="Search..." mode="outlined" />
            <Divider style={{ marginVertical: 10 }} />
            <View style={styles.tableHeader}>
              <Text style={styles.tableHeaderCell}>Route</Text>
              <Text style={styles.tableHeaderCell}>Vehicle</Text>
              <Text style={styles.tableHeaderCell}>Action</Text>
            </View>
            <FlatList
              data={vehicleRouteMap}
              keyExtractor={(_, index) => index.toString()}
              renderItem={renderVehicleRouteItem}
            />
            <Text style={{ marginTop: 10 }}>
              Records: 1 to {vehicleRouteMap.length} of {vehicleRouteMap.length}
            </Text>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff', flex: 1 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginVertical: 8,
  },
  picker: { height: 50, width: '100%', paddingHorizontal: 10 },
  searchBtn: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  listContainer: { flex: 1, marginTop: 20 },
  tableHeader: { flexDirection: 'row', backgroundColor: '#f1f1f1', padding: 10 },
  tableHeaderCell: { flex: 1, fontWeight: 'bold', color: '#333' },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    alignItems: 'center',
  },
  tableCell: { flex: 1, color: '#555' },
  iconCell: { flex: 0.6, flexDirection: 'row', justifyContent: 'flex-start' },
});

export default AssignVehicleRouteScreen;

