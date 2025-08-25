import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import DatePicker from "react-native-date-picker";
import { Card } from "react-native-paper";

const AddIncomeScreen = ({ navigation }) => {
  const [incomeHead, setIncomeHead] = useState("Due");
  const [name, setName] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [incomes, setIncomes] = useState([]);

  const handleSave = () => {
    if (!incomeHead || !name || !invoiceNumber || !date || !amount) {
      Alert.alert("Error", "All fields marked * are required!");
      return;
    }

    const formattedDate = date.toISOString().split("T")[0];
    const newIncome = { incomeHead, name, invoiceNumber, date: formattedDate, amount, description };

    setIncomes((prevIncomes) => [...prevIncomes, newIncome]);

    setIncomeHead("Due");
    setName("");
    setInvoiceNumber("");
    setDate(new Date());
    setAmount("");
    setDescription("");

    // Navigate to Income List Screen with data
    navigation.navigate("IncomeList", { incomes: [...incomes, newIncome] });
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#F5F5F5" }}>
      <Card style={{ padding: 20, borderRadius: 10 }}>
        <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 15 }}>Add Income</Text>

        <Text>Income Head *</Text>
        <Picker selectedValue={incomeHead} onValueChange={setIncomeHead} style={{ backgroundColor: "#FFF", marginBottom: 15 }}>
          <Picker.Item label="Admission" value="Admission" />
          <Picker.Item label="Due" value="Due" />
          <Picker.Item label="Fees" value="Fees" />
          <Picker.Item label="Sports Fund" value="Sports Fund" />
        </Picker>

        <Text>Name *</Text>
        <TextInput style={{ backgroundColor: "#FFF", padding: 10, marginBottom: 15 }} placeholder="Enter Name" value={name} onChangeText={setName} />

        <Text>Invoice Number *</Text>
        <TextInput style={{ backgroundColor: "#FFF", padding: 10, marginBottom: 15 }} placeholder="Enter Invoice Number" keyboardType="numeric" value={invoiceNumber} onChangeText={setInvoiceNumber} />

        <Text>Date *</Text>
        <Button title={date.toDateString()} onPress={() => setOpen(true)} color="#6200EE" />
        <DatePicker modal open={open} date={date} mode="date" onConfirm={(selectedDate) => { setOpen(false); setDate(selectedDate); }} onCancel={() => setOpen(false)} />

        <Text>Amount *</Text>
        <TextInput style={{ backgroundColor: "#FFF", padding: 10, marginBottom: 15 }} placeholder="Enter Amount" keyboardType="numeric" value={amount} onChangeText={setAmount} />

        <Text>Description</Text>
        <TextInput style={{ backgroundColor: "#FFF", padding: 10, marginBottom: 15 }} placeholder="Enter Description" value={description} onChangeText={setDescription} multiline />

        <Button title="Save Income" onPress={handleSave} color="#4CAF50" />
        <Button title="View Income List" onPress={() => navigation.navigate("IncomeList", { incomes })} color="#6200EE" />
      </Card>
    </View>
  );
};

export default AddIncomeScreen;
