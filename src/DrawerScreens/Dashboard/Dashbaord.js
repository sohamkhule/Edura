import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet, Dimensions } from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import { LineChart, ProgressChart } from 'react-native-chart-kit';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/MaterialIcons';

const screenWidth = Dimensions.get('window').width;

const Dashboard = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      
      {/* Top Bar with Search and Menu */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Icon name="menu" size={30} color="#fff" />
        </TouchableOpacity>
        <TextInput style={styles.searchBar} placeholder="Search by Student Name" placeholderTextColor="#ccc" />
        <Icon name="notifications" size={30} color="#fff" />
      </View>

      {/* Stats Cards */}
      <View style={styles.cardsContainer}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Fees Awaiting Payment</Text>
          <Text style={styles.cardValue}>0/0</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Converted Leads</Text>
          <Text style={styles.cardValue}>0/0</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Staff Present Today</Text>
          <Text style={styles.cardValue}>0/32</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Students Present</Text>
          <Text style={styles.cardValue}>0/5</Text>
        </View>
      </View>

      {/* Line Chart - Fees Collection */}
      <Text style={styles.chartTitle}>Fees Collection & Expenses For 2024-25</Text>
      <LineChart
        data={{
          labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
          datasets: [
            {
              data: [5000, 10000, 15000, 45000, 20000, 15000, 10000, 8000, 7000, 5000, 2000, 1000],
              strokeWidth: 2,
            },
          ],
        }}
        width={screenWidth - 20}
        height={220}
        chartConfig={{
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 128, 0, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        bezier
        style={styles.chart}
      />

      {/* Progress Chart - Income & Expense */}
      <Text style={styles.chartTitle}>Income & Expense - March 2025</Text>
      <ProgressChart
        data={{
          labels: ['Income', 'Expense'],
          data: [0.8, 0.4],
        }}
        width={screenWidth - 20}
        height={220}
        strokeWidth={16}
        radius={32}
        chartConfig={{
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          color: (opacity = 1) => `rgba(34, 139, 34, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        style={styles.chart}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 10,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 8,
  },
  searchBar: {
    flex: 1,
    backgroundColor: '#fff',
    marginHorizontal: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
    height: 40,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    color: '#666',
    fontWeight: 'bold',
  },
  cardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 5,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 20,
    marginBottom: 10,
  },
  chart: {
    borderRadius: 8,
    marginBottom: 20,
  },
});

export default Dashboard;