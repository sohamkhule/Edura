// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';

// const ProfileScreen = () => {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Profile Screen</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f5f5f5',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//   },
// });

// export default ProfileScreen;

///////////////////.............../////////////////////////////////////////////////////

// import React, { useContext } from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { AuthContext } from '../../Context/authContext'; // Ensure correct path

// const ProfileScreen = () => {
//   const authContext = useContext(AuthContext);

//   if (!authContext) {
//     return (
//       <View style={styles.container}>
//         <Text style={styles.errorText}>Error: AuthContext is not available.</Text>
//       </View>
//     );
//   }

//   const [state] = authContext; // Extract state safely

//   return (
//     <View style={styles.container}>
//       <Text style={styles.header}>Profile Information</Text>
//       <Text style={styles.label}>User ID: <Text style={styles.value}>{state?.user?.userid || 'N/A'}</Text></Text>
//       <Text style={styles.label}>Email: <Text style={styles.value}>{state?.user?.email || 'N/A'}</Text></Text>
//       <Text style={styles.label}>Role: <Text style={styles.value}>{state?.user?.role || 'N/A'}</Text></Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f5f5f5',
//   },
//   header: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 18,
//     marginVertical: 5,
//   },
//   value: {
//     fontWeight: 'bold',
//     color: '#007bff',
//   },
//   errorText: {
//     fontSize: 18,
//     color: 'red',
//     textAlign: 'center',
//   },
// });

// export default ProfileScreen;


//original Code

// import React, { useContext } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { AuthContext } from '../../Context/authContext'; // Ensure correct path
// import Icon from 'react-native-vector-icons/Ionicons'; // Import Ionicons

// const ProfileScreen = () => {
//   const navigation = useNavigation();
//   const authContext = useContext(AuthContext);

//   if (!authContext) {
//     return (
//       <View style={styles.container}>
//         <Text style={styles.errorText}>Error: AuthContext is not available.</Text>
//       </View>
//     );
//   }

//   const [state, dispatch] = authContext; 

//   const handleLogout = () => {
//     dispatch({ type: 'LOGOUT' }); 
//     navigation.replace('AdminLog'); 
//   };

//   return (
//     <View style={styles.container}>
//       {/* Profile Icon */}
//       <Icon name="person-circle-outline" size={80} color="#007bff" style={styles.profileIcon} />

//       <Text style={styles.header}>Profile Information</Text>

//       <View style={styles.profileContainer}>
//         <Text style={styles.label}>User ID: <Text style={styles.value}>{state?.user?.userid || 'N/A'}</Text></Text>
//         <Text style={styles.label}>Email: <Text style={styles.value}>{state?.user?.email || 'N/A'}</Text></Text>
//         <Text style={styles.label}>Role: <Text style={styles.value}>{state?.user?.role || 'N/A'}</Text></Text>
//         <Text style={styles.label}>Session Id::<Text style={styles.value}>{state?.user?.id || 'N/A'}</Text></Text>
//       </View>

//       {/* Logout Button */}
//       <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
//         <Text style={styles.logoutText}>Logout</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'flex-start', // Move content to the top
//     alignItems: 'center',
//     backgroundColor: '#f5f5f5',
//     paddingHorizontal: 20,
//     paddingTop: 50, // Added top padding
//   },
//   profileIcon: {
//     marginBottom: 10, 
//   },
//   header: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 15, // Reduced margin for better alignment
//     color: '#333',
//   },
//   profileContainer: {
//     width: '100%',
//     padding: 20,
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     marginBottom: 20, // Adjusted spacing
//   },
//   label: {
//     fontSize: 18,
//     marginVertical: 6, // Reduced margin
//     color: '#555',
//   },
//   value: {
//     fontWeight: 'bold',
//     color: '#007bff',
//   },
//   logoutButton: {
//     backgroundColor: '#d9534f',
//     paddingVertical: 12,
//     paddingHorizontal: 40,
//     borderRadius: 8,
//     elevation: 2,
//     position: 'absolute', // Keeps button at the bottom
//     bottom: 40, // Adjust this value for spacing
//   },
//   logoutText: {
//     fontSize: 18,            
//     fontWeight: 'bold',
//     color: '#fff',
//     textAlign: 'center',
//   },
//   errorText: {
//     fontSize: 18,
//     color: 'red',
//     textAlign: 'center',
//   },
// });

// export default ProfileScreen;       





import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../Context/authContext';
import Icon from 'react-native-vector-icons/Ionicons';
import { useEffect, useRef } from 'react';

const { width } = Dimensions.get('window');

const ProfileScreen = () => {
  const navigation = useNavigation();
  const authContext = useContext(AuthContext);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  if (!authContext) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: AuthContext is not available.</Text>
      </View>
    );
  }

  const [state, dispatch] = authContext;

  const handleLogout = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      Alert.alert('Logout', 'Are you sure you want to logout?', [
        { text: 'Cancel' },
        {
          text: 'Yes',
          onPress: () => {
            dispatch({ type: 'LOGOUT' });
            navigation.replace('AdminLog');
          },
        },
      ]);
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>👤 Profile</Text>
        <TouchableOpacity onPress={() => Alert.alert('Edit Profile Coming Soon!')}>
          <Icon name="create-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Profile Avatar */}
      <View style={styles.avatarContainer}>
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
          }}
          style={styles.avatar}
        />
        <Text style={styles.nameText}>{state?.user?.email?.split('@')[0]}</Text>
        <Text style={styles.roleText}>{state?.user?.role || 'User'}</Text>
      </View>

      {/* Profile Details Card */}
      <View style={styles.profileCard}>
        <Text style={styles.cardText}>User ID: <Text style={styles.value}>{state?.user?.userid || 'N/A'}</Text></Text>
        <Text style={styles.cardText}>Email: <Text style={styles.value}>{state?.user?.email || 'N/A'}</Text></Text>
        <Text style={styles.cardText}>Role: <Text style={styles.value}>{state?.user?.role || 'N/A'}</Text></Text>
        <Text style={styles.cardText}>Session ID: <Text style={styles.value}>{state?.user?.session_id || 'N/A'}</Text></Text>
      </View>

      {/* Animated Logout Button */}
      <Animated.View style={[styles.logoutWrapper, { transform: [{ scale: scaleAnim }] }]}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3fdfd',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    paddingVertical: 18,
    paddingHorizontal: 20,
    backgroundColor: '#00C9A7',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: 25,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#00C9A7',
  },
  nameText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#333',
  },
  roleText: {
    fontSize: 16,
    color: '#777',
    marginBottom: 15,
  },
  profileCard: {
    width: width * 0.9,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 30,
  },
  cardText: {
    fontSize: 17,
    marginVertical: 6,
    color: '#555',
  },
  value: {
    fontWeight: 'bold',
    color: '#00C9A7',
  },
  logoutWrapper: {
    position: 'absolute',
    bottom: 40,
  },
  logoutButton: {
    backgroundColor: '#ff4d4d',
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 30,
    elevation: 3,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    marginTop: 20,
    textAlign: 'center',
  },
});

export default ProfileScreen;


