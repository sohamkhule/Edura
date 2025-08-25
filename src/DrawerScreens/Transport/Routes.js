


import React, { useState, useEffect } from 'react';
import { View, FlatList, TextInput, StyleSheet, Text, Alert } from 'react-native';
import { Button, Card, IconButton, Title, Divider } from 'react-native-paper';
import axios from 'axios';

const API_URL = "https://edura.rademo.in/api/transportRoute/transportroute"; // Android Emulator

const RouteManager = () => {
  const [routeTitle, setRouteTitle] = useState('');
  const [fare, setFare] = useState('');
  const [routes, setRoutes] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editingRouteId, setEditingRouteId] = useState(null);

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const response = await axios.get(API_URL);
      setRoutes(response.data);
    } catch (error) {
      Alert.alert("Error", "Failed to load routes");
    }
  };

  const handleSaveOrUpdate = async () => {
    if (!routeTitle || !fare) {
      Alert.alert("Validation", "Please enter both Route Title and Fare.");
      return;
    }

    const routeData = {
      route_title: routeTitle,
      fare: parseFloat(fare),
    };

    try {
      if (editMode) {
        // UPDATE route
        await axios.put(`${API_URL}/${editingRouteId}`, routeData);
        Alert.alert("Success", "Route updated");
      } else {
        // CREATE route
        await axios.post(API_URL, routeData);
        Alert.alert("Success", "Route created");
      }

      // Reset form and reload list
      setRouteTitle('');
      setFare('');
      setEditMode(false);
      setEditingRouteId(null);
      fetchRoutes();
    } catch (error) {
      Alert.alert("Error", "Failed to save or update route");
    }
  };

  const handleEdit = (route) => {
    setRouteTitle(route.route_title);
    setFare(route.fare?.toString() ?? '');
    setEditingRouteId(route.id);
    setEditMode(true);
  };

  const handleDelete = (routeId) => {
    Alert.alert(
      "Delete Route",
      "Are you sure you want to delete this route?",
      [
        { text: "Cancel" },
        { 
          text: "Delete", 
          onPress: async () => {
            try {
              await axios.delete(`${API_URL}/${routeId}`);
              Alert.alert("Success", "Route deleted");
              // Remove the deleted route from the list
              setRoutes((prevRoutes) => prevRoutes.filter(route => route.id !== routeId));
            } catch (error) {
              Alert.alert("Error", "Failed to delete route");
            }
          }
        }
      ]
    );
  };

  const renderRoute = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.textContainer}>
          <Text style={styles.routeText}>{item.route_title}</Text>
          <Text style={styles.fareText}>
            ₹{item.fare != null ? parseFloat(item.fare).toFixed(2) : '0.00'}
          </Text>
        </View>
        <View style={styles.actionButtons}>
          <IconButton icon="pencil" onPress={() => handleEdit(item)} />
          <IconButton icon="delete" onPress={() => handleDelete(item.id)} />
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Card style={styles.formCard}>
        <Card.Title title={editMode ? "Edit Route" : "Create Route"} />
        <Card.Content>
          <TextInput
            placeholder="Route Title"
            value={routeTitle}
            onChangeText={setRouteTitle}
            style={styles.input}
          />
          <TextInput
            placeholder="Fare"
            keyboardType="numeric"
            value={fare}
            onChangeText={setFare}
            style={styles.input}
          />
          <Button mode="contained" onPress={handleSaveOrUpdate} style={styles.saveButton}>
            {editMode ? "Update" : "Save"}
          </Button>
        </Card.Content>
      </Card>

      <Divider style={{ marginVertical: 10 }} />
      <Title style={styles.listTitle}>Route List</Title>
      <FlatList
        data={routes}
        renderItem={renderRoute}
        keyExtractor={item => item.id?.toString() ?? Math.random().toString()}
        style={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  formCard: {
    marginBottom: 16,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginBottom: 12,
    padding: 8,
  },
  saveButton: {
    marginTop: 10,
  },
  list: {
    flexGrow: 1,
  },
  listTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
  },
  card: {
    marginBottom: 8,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  routeText: {
    fontSize: 16,
    fontWeight: '600',
  },
  fareText: {
    color: '#555',
  },
  actionButtons: {
    flexDirection: 'row',
  },
});

export default RouteManager;


