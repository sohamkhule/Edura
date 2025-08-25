import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StudentInformation() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Information</Text>
      <Text style={styles.subtitle}>Manage student records here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginTop: 10,
  },
});
///////////////................../////////////////////////////////////////////////////////////////////////.............................////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import StudentDetails from './StudentDetails';
// import StudentAdmission from './StudentAdmission';
// import DisabledStudents from './DisabledStudent';
// import MulticlassStudent from './MultiClassStudent';
// import BulkDelete from './Bulkdelete';
// import StudentCategories from './StudentCategories';
// import StudentHouse from './StudentHoise';
// import DisableReason from './DisableReason';

// const Stack = createNativeStackNavigator();

// const StudentInformation = () => {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: true }}>
//       <Stack.Screen name="StudentDetails" component={StudentDetails} options={{ title: 'Student Details' }} />
//       <Stack.Screen name="StudentAdmission"component={StudentAdmission} options={{ title: 'Student Admission' }} />
//       <Stack.Screen name="DisabledStudents" component={DisabledStudents} options={{ title: 'Disabled Students' }} />
//       <Stack.Screen name="MulticlassStudent" component={MulticlassStudent} options={{ title: 'Multiclass Student' }} />
//       <Stack.Screen name="BulkDelete" component={BulkDelete} options={{ title: 'Bulk Delete' }} />
//       <Stack.Screen name="StudentCategories" component={StudentCategories} options={{ title: 'Student Categories' }} />
//       <Stack.Screen name="StudentHouse" component={StudentHouse} options={{ title: 'Student House' }} />
//       <Stack.Screen name="DisableReason" component={DisableReason} options={{ title: 'Disable Reason' }} />
//     </Stack.Navigator>
//   );
// };
// export default StudentInformation;   
// //////...............//////////////////////////////////////////////////////////////////////////............//////////////////////////////////////////////