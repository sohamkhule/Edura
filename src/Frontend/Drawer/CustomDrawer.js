// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
// import Icon from 'react-native-vector-icons/FontAwesome';

// const CustomDrawer = (props) => {
//   return (
//     <DrawerContentScrollView {...props}>
//       <View style={styles.headerContainer}>
//         <Text style={styles.userName}>Welcome, User!</Text>
//         <TouchableOpacity style={styles.logoutButton}>
//           <Icon name="sign-out" size={20} color="white" />
//           <Text style={styles.logoutText}>Logout</Text>
//         </TouchableOpacity>
//       </View>
//       <DrawerItemList {...props} />
//     </DrawerContentScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   headerContainer: {
//     alignItems: 'center',
//     paddingVertical: 20,
//     backgroundColor: '#2E8B57', // Customize based on your app theme
//   },
//   userName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   logoutButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 10,
//     backgroundColor: '#D9534F', // Red logout button
//     padding: 10,
//     borderRadius: 5,
//   },
//   logoutText: {
//     color: 'white',
//     marginLeft: 5,
//     fontSize: 16,
//   },
// });

// export default CustomDrawer;
///////////////////////////////////////////////////////.............................................
// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
// import Icon from 'react-native-vector-icons/FontAwesome';
// import { useNavigation } from '@react-navigation/native';

// const CustomDrawer = (props) => {
//   const navigation = useNavigation();

//   const handleLogout = () => {
//     // Perform any logout-related actions here, like clearing async storage
//     navigation.replace('LoginScreen'); // Navigate to LoginScreen after logout
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
//         <View style={styles.headerContainer}>
//           <Text style={styles.userName}>Welcome, User!</Text>
//         </View>
//         <DrawerItemList {...props} />
//       </DrawerContentScrollView>
      
//       {/* Logout button at the bottom */}
//       <View style={styles.logoutContainer}>
//         <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
//           <Icon name="sign-out" size={20} color="white" />
//           <Text style={styles.logoutText}>Logout</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   headerContainer: {
//     alignItems: 'center',
//     paddingVertical: 20,
//     backgroundColor: '#2E8B57', // Customize based on your app theme
//   },
//   userName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   logoutContainer: {
//     borderTopWidth: 1,
//     borderTopColor: '#ccc',
//     padding: 15,
//   },
//   logoutButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#D9534F', // Red logout button
//     padding: 12,
//     borderRadius: 5,
//   },
//   logoutText: {
//     color: 'white',
//     marginLeft: 8,
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// export default CustomDrawer;
///////////////////////////////////...............................///////////////////////////////////
// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
// import Icon from 'react-native-vector-icons/FontAwesome';
// import { useNavigation } from '@react-navigation/native';

// const CustomDrawer = (props) => {
//   const navigation = useNavigation();

//   const handleLogout = () => {
//     // Perform any logout-related actions here, like clearing async storage
//     navigation.replace('LoginScreen'); // Navigate to LoginScreen after logout
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
//         {/* Profile Section */}
//         <View style={styles.headerContainer}>
//           <Icon name="user-circle" size={40} color="white" style={styles.profileIcon} />
//           <Text style={styles.userName}>Welcome, User!</Text>
//         </View>

//         {/* Drawer Items */}
//         <DrawerItemList {...props} />
//       </DrawerContentScrollView>
      
//       {/* Logout Button at the Bottom */}
//       <View style={styles.logoutContainer}>
//         <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
//           <Icon name="sign-out" size={24} color="white" />
//           <Text style={styles.logoutText}> Logout</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   headerContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 20,
//     backgroundColor: '#2E8B57', // Customize based on your app theme
//     paddingHorizontal: 15,
//   },
//   profileIcon: {
//     marginRight: 10,
//   },
//   userName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   logoutContainer: {
//     borderTopWidth: 1,
//     borderTopColor: '#ccc',
//     padding: 15,
//   },
//   logoutButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#D9534F', // Red logout button
//     padding: 12,
//     borderRadius: 5,
//   },
//   logoutText: {
//     color: 'white',
//     marginLeft: 8,
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// export default CustomDrawer; 
/////////////////////////////////.......................................
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const CustomDrawer = (props) => {
  const navigation = useNavigation();

  const handleLogout = () => {
    navigation.replace('LoginScreen'); // Navigate to LoginScreen after logout
  };

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props}>
        
        {/* Profile Section */}
        <View style={styles.headerContainer}>
          <Icon name="user-circle" size={40} color="white" style={styles.profileIcon} />
          <Text style={styles.userName}>Welcome, User!</Text>
        </View>

        {/* Drawer Items */}
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Logout Button at the Bottom */}
      <View style={styles.logoutContainer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="sign-out" size={24} color="white" />
          <Text style={styles.logoutText}> Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#2E8B57', // Green theme
    paddingHorizontal: 15,
  },
  profileIcon: {
    marginRight: 10,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  logoutContainer: {  
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    padding: 15,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D9534F', // Red logout button
    padding: 12,
    borderRadius: 5,
  },
  logoutText: {
    color: 'white',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CustomDrawer;