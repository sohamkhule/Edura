import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { Card } from "react-native-paper";

const IncomeListScreen = ({ route, navigation }) => {
  const incomes = route.params?.incomes || [];

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#F5F5F5" }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>Income List</Text>

      {incomes.length === 0 ? <Text style={{ textAlign: "center", color: "gray" }}>No income added yet</Text> : null}

      <FlatList
        data={incomes}
        keyExtractor={(item, index) => index.toString()}
        extraData={incomes}
        renderItem={({ item }) => (
          <Card style={{ padding: 15, marginVertical: 5, borderRadius: 10 }}>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.incomeHead}</Text>
            <Text>Name: {item.name}</Text>
            <Text>Invoice: {item.invoiceNumber}</Text>
            <Text>Date: {item.date}</Text>
            <Text>Amount: ₹{item.amount}</Text>
            <Text>Description: {item.description || "N/A"}</Text>
          </Card>
        )}
      />

      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20, backgroundColor: "#6200EE", padding: 10, borderRadius: 5 }}>
        <Text style={{ textAlign: "center", color: "#FFF" }}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default IncomeListScreen;
