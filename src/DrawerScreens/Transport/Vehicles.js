


// import React, { useState, useEffect } from 'react';
// import { View, FlatList, StyleSheet, Alert } from 'react-native';
// import { TextInput, Button, Card, Title, DataTable, IconButton } from 'react-native-paper';

// const API_URL = 'https://api.rademo.in//Vehicle/vehicle'; // Replace with your live API URL

// const VehicleManagementScreen = () => {
//   const [vehicleForm, setVehicleForm] = useState({
//     vehicle_no: '',
//     vehicle_model: '',
//     manufacture_year: '',
//     driver_name: '',
//     driver_licence: '',
//     driver_contact: '',
//     note: '',
//   });

//   const [vehicles, setVehicles] = useState([]);
//   const [showForm, setShowForm] = useState(false); // New state to toggle form

//   useEffect(() => {
//     fetchVehicles();
//   }, []);

//   const fetchVehicles = async () => {
//     try {
//       const response = await fetch(API_URL);
//       const data = await response.json();
//       setVehicles(data);
//     } catch (error) {
//       console.error('Error fetching vehicles:', error);
//       Alert.alert('Error', 'Failed to fetch vehicles');
//     }
//   };

//   const handleInputChange = (key, value) => {
//     setVehicleForm({ ...vehicleForm, [key]: value });
//   };

//   const handleSave = async () => {
//     if (!vehicleForm.vehicle_no) {
//       Alert.alert('Validation', 'Vehicle Number is required');
//       return;
//     }

//     try {
//       const response = await fetch(API_URL, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(vehicleForm),
//       });

//       if (response.ok) {
//         Alert.alert('Success', 'Vehicle added successfully');
//         setVehicleForm({
//           vehicle_no: '',
//           vehicle_model: '',
//           manufacture_year: '',
//           driver_name: '',
//           driver_licence: '',
//           driver_contact: '',
//           note: '',
//         });
//         setShowForm(false); // Hide form after save
//         fetchVehicles(); // Refresh list
//       } else {
//         Alert.alert('Error', 'Failed to add vehicle');
//       }
//     } catch (error) {
//       console.error('Save error:', error);
//       Alert.alert('Error', 'Something went wrong');
//     }
//   };

//   const renderRow = ({ item }) => (
//     <DataTable.Row>
//       <DataTable.Cell>{item.vehicle_no}</DataTable.Cell>
//       <DataTable.Cell>{item.vehicle_model}</DataTable.Cell>
//       <DataTable.Cell>{item.manufacture_year}</DataTable.Cell>
//       <DataTable.Cell>{item.driver_name}</DataTable.Cell>
//       <DataTable.Cell>{item.driver_licence}</DataTable.Cell>
//       <DataTable.Cell>{item.driver_contact}</DataTable.Cell>
//       <DataTable.Cell>
//         <IconButton icon="delete" onPress={() => Alert.alert('Not implemented yet')} />
//       </DataTable.Cell>
//     </DataTable.Row>
//   );

//   return (
//     <View style={styles.container}>
//       <Button
//         icon={showForm ? 'close' : 'plus'}
//         mode="contained"
//         onPress={() => setShowForm(!showForm)}
//         style={styles.toggleButton}
//       >
//         {showForm ? 'Cancel' : 'Add Vehicle'}
//       </Button>

//       {showForm && (
//         <Card style={styles.card}>
//           <Card.Content>
//             <Title>Add Vehicle</Title>
//             <TextInput
//               label="Vehicle Number *"
//               value={vehicleForm.vehicle_no}
//               onChangeText={(text) => handleInputChange('vehicle_no', text)}
//               style={styles.input}
//             />
//             <TextInput
//               label="Vehicle Model"
//               value={vehicleForm.vehicle_model}
//               onChangeText={(text) => handleInputChange('vehicle_model', text)}
//               style={styles.input}
//             />
//             <TextInput
//               label="Year Made"
//               value={vehicleForm.manufacture_year}
//               onChangeText={(text) => handleInputChange('manufacture_year', text)}
//               style={styles.input}
//               keyboardType="numeric"
//             />
//             <TextInput
//               label="Driver Name"
//               value={vehicleForm.driver_name}
//               onChangeText={(text) => handleInputChange('driver_name', text)}
//               style={styles.input}
//             />
//             <TextInput
//               label="Driver License"
//               value={vehicleForm.driver_licence}
//               onChangeText={(text) => handleInputChange('driver_licence', text)}
//               style={styles.input}
//             />
//             <TextInput
//               label="Driver Contact"
//               value={vehicleForm.driver_contact}
//               onChangeText={(text) => handleInputChange('driver_contact', text)}
//               style={styles.input}
//               keyboardType="phone-pad"
//             />
//             <TextInput
//               label="Note"
//               value={vehicleForm.note}
//               onChangeText={(text) => handleInputChange('note', text)}
//               style={styles.input}
//               multiline
//             />
//             <Button mode="contained" onPress={handleSave}>Save</Button>
//           </Card.Content>
//         </Card>
//       )}

//       <Card style={styles.card}>
//         <Card.Content>
//           <Title>Vehicle List</Title>
//           <DataTable>
//             <DataTable.Header>
//               <DataTable.Title>Number</DataTable.Title>
//               <DataTable.Title>Model</DataTable.Title>
//               <DataTable.Title>Year</DataTable.Title>
//               <DataTable.Title>Driver</DataTable.Title>
//               <DataTable.Title>License</DataTable.Title>
//               <DataTable.Title>Contact</DataTable.Title>
//               <DataTable.Title>Action</DataTable.Title>
//             </DataTable.Header>
//             <FlatList
//               data={vehicles}
//               renderItem={renderRow}
//               keyExtractor={(item) => item.id.toString()}
//             />
//           </DataTable>
//         </Card.Content>
//       </Card>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 10,
//     backgroundColor: '#f2f2f2',
//     flex: 1,
//   },
//   card: {
//     marginBottom: 15,
//   },
//   input: {
//     marginBottom: 10,
//   },
//   toggleButton: {
//     marginBottom: 10,
//   },
// });

// export default VehicleManagementScreen;


import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, Alert, ScrollView } from 'react-native';
import { TextInput, Button, Card, Title } from 'react-native-paper';

const API_URL = 'https://api.rademo.in//Vehicle/vehicle'; // Replace with your live API URL

const VehicleManagementScreen = () => {
  const [vehicleForm, setVehicleForm] = useState({
    vehicle_no: '',
    vehicle_model: '',
    manufacture_year: '',
    driver_name: '',
    driver_licence: '',
    driver_contact: '',
    note: '',
  });

  const [vehicles, setVehicles] = useState([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setVehicles(data);
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      Alert.alert('Error', 'Failed to fetch vehicles');
    }
  };

  const handleInputChange = (key, value) => {
    setVehicleForm({ ...vehicleForm, [key]: value });
  };

  const handleSave = async () => {
    if (!vehicleForm.vehicle_no) {
      Alert.alert('Validation', 'Vehicle Number is required');
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(vehicleForm),
      });

      if (response.ok) {
        Alert.alert('Success', 'Vehicle added successfully');
        setVehicleForm({
          vehicle_no: '',
          vehicle_model: '',
          manufacture_year: '',
          driver_name: '',
          driver_licence: '',
          driver_contact: '',
          note: '',
        });
        setShowForm(false);
        fetchVehicles();
      } else {
        Alert.alert('Error', 'Failed to add vehicle');
      }
    } catch (error) {
      console.error('Save error:', error);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  const renderVehicleCard = ({ item }) => (
    <Card style={styles.vehicleCard}>
      <Card.Content>
        <Title style={{ color: '#003366' }}>{item.vehicle_no}</Title>
        <View style={styles.cardRow}>
          <TextInput
            label="Model"
            value={item.vehicle_model}
            style={styles.cardInput}
            disabled
            theme={{ colors: { text: '#003366' } }}
          />
          <TextInput
            label="Year"
            value={item.manufacture_year}
            style={styles.cardInput}
            disabled
            theme={{ colors: { text: '#003366' } }}
          />
        </View>
        <View style={styles.cardRow}>
          <TextInput
            label="Driver"
            value={item.driver_name}
            style={styles.cardInput}
            disabled
            theme={{ colors: { text: '#003366' } }}
          />
          <TextInput
            label="License"
            value={item.driver_licence}
            style={styles.cardInput}
            disabled
            theme={{ colors: { text: '#003366' } }}
          />
        </View>
        <View style={styles.cardRow}>
          <TextInput
            label="Contact"
            value={item.driver_contact}
            style={styles.cardInput}
            disabled
            theme={{ colors: { text: '#003366' } }}
          />
          <TextInput
            label="Note"
            value={item.note}
            style={styles.cardInput}
            disabled
            theme={{ colors: { text: '#003366' } }}
          />
        </View>
        <Button icon="delete" mode="outlined" onPress={() => Alert.alert('Delete not implemented yet')}>
          Delete
        </Button>
      </Card.Content>
    </Card>
  );
  

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContainer}>
      <Button
        icon={showForm ? 'close' : 'plus'}
        mode="contained"
        onPress={() => setShowForm(!showForm)}
        style={styles.toggleButton}
      >
        {showForm ? 'Cancel' : 'Add Vehicle'}
      </Button>

      {showForm && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Add Vehicle</Title>
            <TextInput label="Vehicle Number *" value={vehicleForm.vehicle_no} onChangeText={(text) => handleInputChange('vehicle_no', text)} style={styles.input} />
            <TextInput label="Vehicle Model" value={vehicleForm.vehicle_model} onChangeText={(text) => handleInputChange('vehicle_model', text)} style={styles.input} />
            <TextInput label="Year Made" value={vehicleForm.manufacture_year} onChangeText={(text) => handleInputChange('manufacture_year', text)} style={styles.input} keyboardType="numeric" />
            <TextInput label="Driver Name" value={vehicleForm.driver_name} onChangeText={(text) => handleInputChange('driver_name', text)} style={styles.input} />
            <TextInput label="Driver License" value={vehicleForm.driver_licence} onChangeText={(text) => handleInputChange('driver_licence', text)} style={styles.input} />
            <TextInput label="Driver Contact" value={vehicleForm.driver_contact} onChangeText={(text) => handleInputChange('driver_contact', text)} style={styles.input} keyboardType="phone-pad" />
            <TextInput label="Note" value={vehicleForm.note} onChangeText={(text) => handleInputChange('note', text)} style={styles.input} multiline />
            <Button mode="contained" onPress={handleSave}>Save</Button>
          </Card.Content>
        </Card>
      )}

      <Card style={styles.card}>
        <Card.Content>
          <Title>Vehicle List</Title>
          <FlatList
            data={vehicles}
            renderItem={renderVehicleCard}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f2f2',
  },
  scrollContainer: {
    padding: 10,
    paddingBottom: 30,
  },
  card: {
    marginBottom: 15,
  },
  input: {
    marginBottom: 10,
  },
  toggleButton: {
    marginBottom: 10,
  },
  vehicleCard: {
    marginBottom: 10,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    elevation: 3,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardInput: {
    flex: 1,
    marginRight: 5,
  },
});

export default VehicleManagementScreen; 
