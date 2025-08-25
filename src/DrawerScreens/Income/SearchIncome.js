import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Card } from "react-native-paper";

const SearchIncomeScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [incomeHead, setIncomeHead] = useState("");
  const [amount, setAmount] = useState("");
  const [incomeList, setIncomeList] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  // Function to Add Income to the List
  const addIncome = () => {
    if (incomeHead === "" || amount === "") {
      Alert.alert("Error", "Please enter Income Head and Amount");
      return;
    }

    const newIncome = {
      id: Math.random().toString(), // Unique ID
      incomeHead: incomeHead,
      amount: amount,
      date: new Date().toISOString().split("T")[0], // Today's date
    };

    setIncomeList([...incomeList, newIncome]);
    setIncomeHead(""); // Reset input
    setAmount("");
  };

  // Function to Search Incomes by Income Head
  const handleSearch = () => {
    if (searchQuery === "") {
      Alert.alert("Error", "Please enter an Income Head to search");
      return;
    }

    const filtered = incomeList.filter((item) =>
      item.incomeHead.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setFilteredData(filtered);
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#F5F5F5" }}>
      <Card style={{ padding: 20, borderRadius: 10 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>Add Income</Text>

        {/* Income Head Input */}
        <Text>Income Head</Text>
        <TextInput
          style={{ backgroundColor: "#FFF", padding: 10, marginBottom: 10 }}
          placeholder="Enter Income Head (e.g. Fees, Admission)"
          value={incomeHead}
          onChangeText={setIncomeHead}
        />

        {/* Amount Input */}
        <Text>Amount</Text>
        <TextInput
          style={{ backgroundColor: "#FFF", padding: 10, marginBottom: 15 }}
          placeholder="Enter Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        {/* Add Income Button */}
        <Button title="Add Income" onPress={addIncome} color="#6200EE" />

        <Text style={{ fontSize: 20, fontWeight: "bold", marginVertical: 15 }}>Search Income</Text>

        {/* Search Input */}
        <Text>Search by Income Head</Text>
        <TextInput
          style={{ backgroundColor: "#FFF", padding: 10, marginBottom: 15 }}
          placeholder="Enter Income Head Name"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        {/* Search Button */}
        <Button title="Search" onPress={handleSearch} color="#6200EE" />

        {/* Display Search Results */}
        {filteredData.length === 0 ? (
          <Text style={{ textAlign: "center", color: "gray", marginTop: 20 }}>No records found</Text>
        ) : (
          <FlatList
            data={filteredData}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card style={{ padding: 10, marginVertical: 5, borderRadius: 10 }}>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.incomeHead}</Text>
                <Text>Amount: ₹{item.amount}</Text>
                <Text>Date: {item.date}</Text>
              </Card>
            )}
          />
        )}
      </Card>
    </View>
  );
};

export default SearchIncomeScreen;
