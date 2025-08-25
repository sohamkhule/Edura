// import React, { useState, useEffect, useContext } from 'react';
// import {
//   View,
//   StyleSheet,
//   Dimensions,
//   Text,
//   ScrollView,
//   StatusBar,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   Animated,
//   Easing,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import Button from '../../Reuse_comp/Button'; 
// import { AuthContext } from '../../Context/authContext';
// import Icon from 'react-native-vector-icons/Feather';
// import API_ENDPOINTS from '../../Api/ApiConfig';

// const { width } = Dimensions.get('window');

// const AdminLog = ({ navigation }) => {
//   const [captchaValue, setCaptchaValue] = useState('');
//   const [userInput, setUserInput] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [state, setState] = useContext(AuthContext);
//   const scaleAnim = useState(new Animated.Value(0))[0];
//   const LOGIN = 'https://api.rademo.in//staff/Stafflogin';
//   useEffect(() => {
//     generateCaptcha();
//     animateLoginBox();
//   }, []);

//   const animateLoginBox = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       friction: 6,
//       tension: 80,
//       useNativeDriver: true,
//     }).start();
//   };

//   const generateCaptcha = () => {
//     const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789';
//     let result = '';
//     for (let i = 0; i < 6; i++) {
//       result += characters.charAt(Math.floor(Math.random() * characters.length));
//     }
//     setCaptchaValue(result);
//   };

//   const validateCaptcha = () => {
//     if (userInput !== captchaValue) {
//       Alert.alert('Error', 'CAPTCHA is incorrect.');
//       generateCaptcha();
//       return false;
//     }
//     return true;
//   };

//   const handleLogin = async () => {
//     if (!email.trim() || !password.trim()) {
//       Alert.alert('Error', 'All fields are required.');
//       return; 
//     }

//     if (!validateCaptcha()) {
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await axios.post(LOGIN, { email,password });

//       if (response.data.token) {
//         const userData = {
//           user: {
//             email: response.data.email,
//             userid: response.data._id,
//             role: response.data.role
//           },
//           token: response.data.token,
//         };

//         await AsyncStorage.setItem('@auth', JSON.stringify(userData));

//         setState(userData);

//         Alert.alert('Success', 'Login successful!', [
//           { text: 'OK', onPress: () => navigation.replace('DrawerNavigation') },
//         ]);
//       } else {
//         Alert.alert('Error', 'Invalid email or password.');
//       }
//     } catch (error) {
//       Alert.alert('Error', 'Login failed. Please try again.');
//       console.error('Login error:', error.response?.data || error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient colors={["#00C9A7", "#92FE9D"]} style={styles.outerContainer}>
//       <StatusBar backgroundColor="#00C9A7" barStyle="light-content" />
//       <ScrollView contentContainerStyle={styles.contentContainer}>
//         <Animated.View style={[styles.loginBox, { transform: [{ scale: scaleAnim }] }]}> 
//           <Text style={styles.loginText}>Welcome Edura</Text>

//           <TextInput 
//             placeholder="Email" 
//             style={styles.input} 
//             value={email} 
//             onChangeText={setEmail} 
//             placeholderTextColor="#aaa"
//           />

//           <View style={styles.passwordContainer}>
//             <TextInput
//               placeholder="Password"
//               style={styles.passwordInput}
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry={!passwordVisible}
//               placeholderTextColor="#aaa"
//             />
//             <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
//               <Icon name={passwordVisible ? 'eye' : 'eye-off'} size={20} color="#00C9A7" />
//             </TouchableOpacity>
//           </View>

//           <View style={styles.captchaContainer}>
//             <View style={styles.captchaBox}>
//               <Text style={styles.captchaText}>{captchaValue}</Text>
//               <TouchableOpacity onPress={generateCaptcha} style={styles.refreshButton}>
//                 <Text style={styles.refreshText}>↻</Text>
//               </TouchableOpacity>
//             </View>
//             <TextInput
//               placeholder="Enter CAPTCHA"
//               style={styles.captchaInput}
//               value={userInput}
//               onChangeText={setUserInput}
//               placeholderTextColor="#aaa"
//             />
//           </View>

//           <View style={styles.buttonContainer}>
//             <Button
//               bgColor="#00C9A7"
//               textColor="white"
//               btnLabel="Login"
//               Press={handleLogin}
//               disabled={loading}
//               style={{ alignSelf: 'center' }}
//             />
//           </View>
//         </Animated.View>
//       </ScrollView>
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   outerContainer: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   contentContainer: {
//     justifyContent: 'center',
//     paddingVertical: 50,
//   },
//   loginBox: {
//     backgroundColor: 'white',
//     padding: 25,
//     borderRadius: 20,
//     marginHorizontal: 30,
//     elevation: 10,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 6,
//   },
//   loginText: {
//     fontSize: 30,
//     fontWeight: 'bold',
//     color: '#00C9A7',
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 12,
//     padding: 12,
//     marginVertical: 10,
//     fontSize: 16,
//     color: '#333',
//   },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     marginVertical: 10,
//   },
//   passwordInput: {
//     flex: 1,
//     paddingVertical: 12,
//     fontSize: 16,
//     color: '#333',
//   },
//   captchaContainer: {
//     marginTop: 15,
//   },
//   captchaBox: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#E6F9F4',
//     padding: 10,
//     borderRadius: 10,
//     justifyContent: 'space-between',
//   },
//   captchaText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#00C9A7',
//   },
//   refreshButton: {
//     paddingHorizontal: 10,
//   },
//   refreshText: {
//     fontSize: 20,
//     color: '#00C9A7',
//   },
//   captchaInput: {
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 12,
//     padding: 10,
//     marginTop: 10,
//     fontSize: 16,
//     color: '#333',
//   },
//   buttonContainer: {
//     marginTop: 25,
//   },
// });
// export default AdminLog;





// import React, { useState, useEffect, useContext } from 'react';
// import {
//   View,
//   StyleSheet,
//   Dimensions,
//   Text,
//   ScrollView,
//   StatusBar,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   Animated,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import Button from '../../Reuse_comp/Button'; 
// import { AuthContext } from '../../Context/authContext';
// import Icon from 'react-native-vector-icons/Feather';

// const { width } = Dimensions.get('window');
// const LOGIN = 'https://api.rademo.in//staff/Stafflogin';

// const AdminLog = ({ navigation }) => {
//   const [captchaValue, setCaptchaValue] = useState('');
//   const [userInput, setUserInput] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [state, setState] = useContext(AuthContext);
//   const scaleAnim = useState(new Animated.Value(0))[0];

//   useEffect(() => {
//     generateCaptcha();
//     animateLoginBox();
//   }, []);

//   const animateLoginBox = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       friction: 6,
//       tension: 80,
//       useNativeDriver: true,
//     }).start();
//   };

//   const generateCaptcha = () => {
//     const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789';
//     let result = '';
//     for (let i = 0; i < 6; i++) {
//       result += characters.charAt(Math.floor(Math.random() * characters.length));
//     }
//     setCaptchaValue(result);
//   };

//   const validateCaptcha = () => {
//     if (userInput !== captchaValue) {
//       Alert.alert('Error', 'CAPTCHA is incorrect.');
//       generateCaptcha();
//       return false;
//     }
//     return true;
//   };

//   const handleLogin = async () => {
//     if (!email.trim() || !password.trim()) {
//       Alert.alert('Error', 'All fields are required.');
//       return;
//     }

//     if (!validateCaptcha()) {
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await axios.post(LOGIN, { email, password });
//       if (response.data.token) {
//         const userData = {
//           user: {
//             email: response.data.email,
//             userid: response.data._id,
//             role: response.data.role,
//             session_id: response.data.session_id,  // 🔹 Capture session_id
//           },
//           token: response.data.token,
//         };

//         await AsyncStorage.setItem('@auth', JSON.stringify(userData));
//         setState(userData); // 🔹 Save session_id in AuthContext

//         Alert.alert('Success', 'Login successful!', [
//           { text: 'OK', onPress: () => navigation.replace('DrawerNavigation') },
//         ]);
//       } else {
//         Alert.alert('Error', 'Invalid email or password.');
//       }
//     } catch (error) {
//       Alert.alert('Error', 'Login failed. Please try again.');
//       console.error('Login error:', error.response?.data || error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient colors={['#00C9A7', '#92FE9D']} style={styles.outerContainer}>
//       <StatusBar backgroundColor='#00C9A7' barStyle='light-content' />
//       <ScrollView contentContainerStyle={styles.contentContainer}>
//         <Animated.View style={[styles.loginBox, { transform: [{ scale: scaleAnim }] }]}> 
//           <Text style={styles.loginText}>Welcome Edura</Text>

//           <TextInput 
//             placeholder='Email' 
//             style={styles.input} 
//             value={email} 
//             onChangeText={setEmail} 
//             placeholderTextColor='#aaa'
//           />

//           <View style={styles.passwordContainer}>
//             <TextInput
//               placeholder='Password'
//               style={styles.passwordInput}
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry={!passwordVisible}
//               placeholderTextColor='#aaa'
//             />
//             <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
//               <Icon name={passwordVisible ? 'eye' : 'eye-off'} size={20} color='#00C9A7' />
//             </TouchableOpacity>
//           </View>

//           <View style={styles.captchaContainer}>
//             <View style={styles.captchaBox}>
//               <Text style={styles.captchaText}>{captchaValue}</Text>
//               <TouchableOpacity onPress={generateCaptcha} style={styles.refreshButton}>
//                 <Text style={styles.refreshText}>↻</Text>
//               </TouchableOpacity>
//             </View>
//             <TextInput
//               placeholder='Enter CAPTCHA'
//               style={styles.captchaInput}
//               value={userInput}
//               onChangeText={setUserInput}
//               placeholderTextColor='#aaa'
//             />
//           </View>

//           <View style={styles.buttonContainer}>
//             <Button
//               bgColor='#00C9A7'
//               textColor='white'
//               btnLabel='Login'
//               Press={handleLogin}
//               disabled={loading}
//               style={{ alignSelf: 'center' }}
//             />
//           </View>
//         </Animated.View>
//       </ScrollView>
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   outerContainer: { flex: 1, justifyContent: 'center' },
//   contentContainer: { justifyContent: 'center', paddingVertical: 50 },
//   loginBox: { backgroundColor: 'white', padding: 25, borderRadius: 20, marginHorizontal: 30, elevation: 10 },
//   loginText: { fontSize: 30, fontWeight: 'bold', color: '#00C9A7', textAlign: 'center', marginBottom: 20 },
//   input: { borderWidth: 1, borderColor: '#00C9A7', borderRadius: 12, padding: 12, marginVertical: 10, fontSize: 16 },
//   passwordContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#00C9A7', borderRadius: 12, paddingHorizontal: 12, marginVertical: 10 },
//   passwordInput: { flex: 1, paddingVertical: 12, fontSize: 16 },
//   buttonContainer: { marginTop: 25 },
// });

// export default AdminLog;



// import React, { useState, useEffect, useContext } from 'react';
// import {
//   View,
//   StyleSheet,
//   Dimensions,
//   Text,
//   ScrollView,
//   StatusBar,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   Animated,
//   Image,
//   ActivityIndicator,
//   Modal,
//   InteractionManager,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { AuthContext } from '../../Context/authContext';
// import Icon from 'react-native-vector-icons/Feather';

// const { width } = Dimensions.get('window');
// const LOGIN = 'https://api.rademo.in//staff/Stafflogin';

// const AdminLog = ({ navigation }) => {
//   const [captchaValue, setCaptchaValue] = useState('');
//   const [userInput, setUserInput] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [state, setState] = useContext(AuthContext);
//   const [modalVisible, setModalVisible] = useState(false);
//   const scaleAnim = useState(new Animated.Value(0))[0];

//   useEffect(() => {
//     generateCaptcha();
//     animateLoginBox();
//   }, []);

//   const animateLoginBox = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       friction: 6,
//       tension: 80,
//       useNativeDriver: true,
//     }).start();
//   };

//   const generateCaptcha = () => {
//     const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789';
//     let result = '';
//     for (let i = 0; i < 6; i++) {
//       result += characters.charAt(Math.floor(Math.random() * characters.length));
//     }
//     setCaptchaValue(result);
//   };

//   const validateCaptcha = () => {
//     if (userInput !== captchaValue) {
//       Alert.alert('Error', 'CAPTCHA is incorrect.');
//       generateCaptcha();
//       return false;
//     }
//     return true;
//   };

//   const handleLogin = async () => {
//     if (!email.trim() || !password.trim()) {
//       Alert.alert('Error', 'All fields are required.');
//       return;
//     }

//     if (!validateCaptcha()) return;

//     setLoading(true);

//     try {
//       const response = await axios.post(LOGIN, { email, password });
//       if (response.data.token) {
//         const userData = {
//           user: {
//             email: response.data.email,
//             userid: response.data._id,
//             role: response.data.role,
//             session_id: response.data.session_id,
//           },
//           token: response.data.token,
//         };

//         await AsyncStorage.setItem('@auth', JSON.stringify(userData));
//         setState(userData);

//         setModalVisible(true);
//         setTimeout(() => {
//           setModalVisible(false);
//           InteractionManager.runAfterInteractions(() => {
//             navigation.replace('DrawerNavigation');
//           });
//         }, 1800);
//       } else {
//         Alert.alert('Error', 'Invalid email or password.');
//       }
//     } catch (error) {
//       Alert.alert('Error', 'Login failed. Please try again.');
//       console.error('Login error:', error.response?.data || error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient colors={['#00C9A7', '#92FE9D']} style={styles.outerContainer}>
//       <StatusBar backgroundColor='#00C9A7' barStyle='light-content' />
//       <ScrollView contentContainerStyle={styles.contentContainer}>
//         <Animated.View style={[styles.loginBox, { transform: [{ scale: scaleAnim }] }]}>
//           <Image
//             source={{ uri: 'https://img.icons8.com/?size=96&id=mBzT9ySeO_go&format=png' }}
//             style={styles.logo}
//             resizeMode="contain"
//           />
//           <Text style={styles.loginText}>Welcome to Edura</Text>

//           <View style={styles.input}>
//             <Icon name="mail" size={20} color="#00C9A7" />
//             <TextInput
//               style={styles.textInputField}
//               placeholder="Email"
//               value={email}
//               onChangeText={setEmail}
//               placeholderTextColor="#ccc"
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />
//           </View>

//           <View style={styles.passwordContainer}>
//             <TextInput
//               placeholder="Password"
//               style={styles.passwordInput}
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry={!passwordVisible}
//               placeholderTextColor="#ccc"
//               autoCapitalize="none"
//             />
//             <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
//               <Icon name={passwordVisible ? 'eye' : 'eye-off'} size={20} color="#00C9A7" />
//             </TouchableOpacity>
//           </View>

//           <View style={styles.captchaContainer}>
//             <View style={styles.captchaBox}>
//               <Text style={styles.captchaText}>{captchaValue}</Text>
//               <TouchableOpacity onPress={generateCaptcha} style={styles.refreshButton}>
//                 <Text style={styles.refreshText}>↻</Text>
//               </TouchableOpacity>
//             </View>
//             <TextInput
//               placeholder="Enter CAPTCHA"
//               style={styles.captchaInput}
//               value={userInput}
//               onChangeText={setUserInput}
//               placeholderTextColor="#ccc"
//             />
//           </View>

//           <TouchableOpacity
//             onPress={handleLogin}
//             disabled={loading}
//             style={[styles.loginButton, loading && { opacity: 0.6 }]}
//           >
//             {loading ? (
//               <ActivityIndicator color="#fff" size="small" />
//             ) : (
//               <Text style={styles.loginButtonText}>Login</Text>
//             )}
//           </TouchableOpacity>
//         </Animated.View>
//       </ScrollView>

//       {/* Success Popup */}
//       <Modal
//         visible={modalVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalBox}>
//             <Text style={styles.modalText}>Login Successful! ✅</Text>
//           </View>
//         </View>
//       </Modal>
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   outerContainer: {
//     flex: 1,
//     backgroundColor: '#f0fdf4',
//   },
//   contentContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingVertical: 60,
//   },
//   loginBox: {
//     width: width * 0.9,
//     backgroundColor: '#ffffffee',
//     borderRadius: 20,
//     padding: 25,
//     shadowColor: '#00C9A7',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.3,
//     shadowRadius: 20,
//     elevation: 10,
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//   },
//   logo: {
//     width: 80,
//     height: 80,
//     alignSelf: 'center',
//     marginBottom: 10,
//   },
//   loginText: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     color: '#00796B',
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   input: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     marginVertical: 10,
//     backgroundColor: '#f0fefb',
//   },
//   textInputField: {
//     flex: 1,
//     fontSize: 16,
//     color: '#333',
//     paddingVertical: 12,
//     paddingLeft: 10,
//   },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     marginVertical: 10,
//     backgroundColor: '#f0fefb',
//   },
//   passwordInput: {
//     flex: 1,
//     paddingVertical: 12,
//     fontSize: 16,
//     color: '#333',
//   },
//   captchaContainer: {
//     marginVertical: 20,
//   },
//   captchaBox: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 10,
//     backgroundColor: '#f0fefb',
//   },
//   captchaText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#00796B',
//     letterSpacing: 2,
//   },
//   refreshButton: {
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//   },
//   refreshText: {
//     fontSize: 18,
//     color: '#00C9A7',
//   },
//   captchaInput: {
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 10,
//     padding: 12,
//     color: '#333',
//     fontSize: 16,
//     backgroundColor: '#f0fefb',
//   },
//   loginButton: {
//     backgroundColor: '#00C9A7',
//     borderRadius: 12,
//     paddingVertical: 14,
//     alignItems: 'center',
//     marginTop: 20,
//   },
//   loginButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   modalOverlay: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.4)',
//   },
//   modalBox: {
//     backgroundColor: '#fff',
//     padding: 25,
//     borderRadius: 14,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.4,
//     shadowRadius: 10,
//     elevation: 8,
//   },
//   modalText: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#00C9A7',
//     textAlign: 'center',
//   },
// });

// export default AdminLog;




import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Text,
  ScrollView,
  StatusBar,
  TextInput,
  TouchableOpacity,
  Alert,
  Animated,
  Image,
  ActivityIndicator,
  Modal,
  InteractionManager,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../../Context/authContext';
import Icon from 'react-native-vector-icons/Feather';

const { width } = Dimensions.get('window');
const LOGIN = 'https://api.rademo.in//staff/Stafflogin';

const AdminLog = ({ navigation }) => {
  const [captchaValue, setCaptchaValue] = useState('');
  const [userInput, setUserInput] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [state, setState] = useContext(AuthContext);
  const [modalVisible, setModalVisible] = useState(false);
  const scaleAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    generateCaptcha();
    animateLoginBox();
  }, []);

  const animateLoginBox = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 6,
      tension: 80,
      useNativeDriver: true,
    }).start();
  };

  const generateCaptcha = () => {
    const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setCaptchaValue(result);
  };

  const validateCaptcha = () => {
    if (userInput !== captchaValue) {
      Alert.alert('Error', 'CAPTCHA is incorrect.');
      generateCaptcha();
      return false;
    }
    return true;
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'All fields are required.');
      return;
    }

    if (!validateCaptcha()) return;

    setLoading(true);

    try {
      const response = await axios.post(LOGIN, { email, password });

      if (response.data.token) {
        const userData = {
          user: {
            email: response.data.email,
            userid: response.data._id,
            role: response.data.role,
            session_id: response.data.current_session_id, // storing correct key
          },
          token: response.data.token,
        };

        await AsyncStorage.setItem('@auth', JSON.stringify(userData));
        await AsyncStorage.setItem('@session_id', response.data.current_session_id.toString());

        setState(userData);

        setModalVisible(true);
        setTimeout(() => {
          setModalVisible(false);
          InteractionManager.runAfterInteractions(() => {
            navigation.replace('DrawerNavigation');
          });
        }, 1800);
      } else {
        Alert.alert('Error', 'Invalid email or password.');
      }
    } catch (error) {
      Alert.alert('Error', 'Login failed. Please try again.');
      console.error('Login error:', error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#00C9A7', '#92FE9D']} style={styles.outerContainer}>
      <StatusBar backgroundColor='#00C9A7' barStyle='light-content' />
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Animated.View style={[styles.loginBox, { transform: [{ scale: scaleAnim }] }]}>
          <Image
            source={{ uri: 'https://img.icons8.com/?size=96&id=mBzT9ySeO_go&format=png' }}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.loginText}>Welcome to Edura</Text>

          <View style={styles.input}>
            <Icon name="mail" size={20} color="#00C9A7" />
            <TextInput
              style={styles.textInputField}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              placeholderTextColor="#ccc"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Password"
              style={styles.passwordInput}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!passwordVisible}
              placeholderTextColor="#ccc"
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
              <Icon name={passwordVisible ? 'eye' : 'eye-off'} size={20} color="#00C9A7" />
            </TouchableOpacity>
          </View>

          <View style={styles.captchaContainer}>
            <View style={styles.captchaBox}>
              <Text style={styles.captchaText}>{captchaValue}</Text>
              <TouchableOpacity onPress={generateCaptcha} style={styles.refreshButton}>
                <Text style={styles.refreshText}>↻</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              placeholder="Enter CAPTCHA"
              style={styles.captchaInput}
              value={userInput}
              onChangeText={setUserInput}
              placeholderTextColor="#ccc"
            />
          </View>

          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            style={[styles.loginButton, loading && { opacity: 0.6 }]}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.loginButtonText}>Login</Text>
            )}
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>Login Successful! ✅</Text>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  contentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  loginBox: {
    width: width * 0.9,
    backgroundColor: '#ffffffee',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#00C9A7',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: '#00C9A7',
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 10,
  },
  loginText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#00796B',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00C9A7',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginVertical: 10,
    backgroundColor: '#f0fefb',
  },
  textInputField: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 12,
    paddingLeft: 10,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00C9A7',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginVertical: 10,
    backgroundColor: '#f0fefb',
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  captchaContainer: {
    marginVertical: 20,
  },
  captchaBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00C9A7',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#f0fefb',
  },
  captchaText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00796B',
    letterSpacing: 2,
  },
  refreshButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  refreshText: {
    fontSize: 18,
    color: '#00C9A7',
  },
  captchaInput: {
    borderWidth: 1,
    borderColor: '#00C9A7',
    borderRadius: 10,
    padding: 12,
    color: '#333',
    fontSize: 16,
    backgroundColor: '#f0fefb',
  },
  loginButton: {
    backgroundColor: '#00C9A7',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalBox: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  modalText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#00C9A7',
    textAlign: 'center',
  },
});

export default AdminLog;

// import React, { useState, useEffect, useContext } from 'react';
// import {
//   View,
//   StyleSheet,
//   Dimensions,
//   Text,
//   ScrollView,
//   StatusBar,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   Animated,
//   Image,
//   ActivityIndicator,
//   Modal,
//   InteractionManager,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { AuthContext } from '../../Context/authContext';
// import Icon from 'react-native-vector-icons/Feather';

// const { width } = Dimensions.get('window');
// const LOGIN = 'https://api.rademo.in//staff/Stafflogin';

// const AdminLog = ({ navigation }) => {
//   const [captchaValue, setCaptchaValue] = useState('');
//   const [userInput, setUserInput] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [state, setState] = useContext(AuthContext);
//   const [modalVisible, setModalVisible] = useState(false);
//   const scaleAnim = useState(new Animated.Value(0))[0];

//   useEffect(() => {
//     generateCaptcha();
//     animateLoginBox();
//   }, []);

//   const animateLoginBox = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       friction: 6,
//       tension: 80,
//       useNativeDriver: true,
//     }).start();
//   };

//   const generateCaptcha = () => {
//     const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789';
//     let result = '';
//     for (let i = 0; i < 6; i++) {
//       result += characters.charAt(Math.floor(Math.random() * characters.length));
//     }
//     setCaptchaValue(result);
//   };

//   const validateCaptcha = () => {
//     if (userInput !== captchaValue) {
//       Alert.alert('Error', 'CAPTCHA is incorrect.');
//       generateCaptcha();
//       return false;
//     }
//     return true;
//   };

//   const handleLogin = async () => {
//     if (!email.trim() || !password.trim()) {
//       Alert.alert('Error', 'All fields are required.');
//       return;
//     }

//     if (!validateCaptcha()) return;

//     setLoading(true);

//     try {
//       const response = await axios.post(LOGIN, { email, password });

//       if (response.data.token) {
//         const userData = {
//           user: {
//             email: response.data.email,
//             userid: response.data._id,
//             role: response.data.role,
//             session_id: response.data.current_session_id,
//           },
//           token: response.data.token,
//         };

//         await AsyncStorage.setItem('@auth', JSON.stringify(userData));
//         setState(userData);

//         // ✅ Show Alert with user details
//         Alert.alert(
//           'Login Successful ✅',
//           `User ID: ${response.data._id}\nEmail: ${response.data.email}\nRole: ${response.data.role}\nSession ID: ${response.data.current_session_id}`
//         );

//         setModalVisible(true);
//         setTimeout(() => {
//           setModalVisible(false);
//           InteractionManager.runAfterInteractions(() => {
//             navigation.replace('DrawerNavigation');
//           });
//         }, 1800);
//       } else {
//         Alert.alert('Error', 'Invalid email or password.');
//       }
//     } catch (error) {
//       Alert.alert('Error', 'Login failed. Please try again.');
//       console.error('Login error:', error.response?.data || error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient colors={['#00C9A7', '#92FE9D']} style={styles.outerContainer}>
//       <StatusBar backgroundColor='#00C9A7' barStyle='light-content' />
//       <ScrollView contentContainerStyle={styles.contentContainer}>
//         <Animated.View style={[styles.loginBox, { transform: [{ scale: scaleAnim }] }]}>
//           <Image
//             source={{ uri: 'https://img.icons8.com/?size=96&id=mBzT9ySeO_go&format=png' }}
//             style={styles.logo}
//             resizeMode="contain"
//           />
//           <Text style={styles.loginText}>Welcome to Edura</Text>

//           <View style={styles.input}>
//             <Icon name="mail" size={20} color="#00C9A7" />
//             <TextInput
//               style={styles.textInputField}
//               placeholder="Email"
//               value={email}
//               onChangeText={setEmail}
//               placeholderTextColor="#ccc"
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />
//           </View>

//           <View style={styles.passwordContainer}>
//             <TextInput
//               placeholder="Password"
//               style={styles.passwordInput}
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry={!passwordVisible}
//               placeholderTextColor="#ccc"
//               autoCapitalize="none"
//             />
//             <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
//               <Icon name={passwordVisible ? 'eye' : 'eye-off'} size={20} color="#00C9A7" />
//             </TouchableOpacity>
//           </View>

//           <View style={styles.captchaContainer}>
//             <View style={styles.captchaBox}>
//               <Text style={styles.captchaText}>{captchaValue}</Text>
//               <TouchableOpacity onPress={generateCaptcha} style={styles.refreshButton}>
//                 <Text style={styles.refreshText}>↻</Text>
//               </TouchableOpacity>
//             </View>
//             <TextInput
//               placeholder="Enter CAPTCHA"
//               style={styles.captchaInput}
//               value={userInput}
//               onChangeText={setUserInput}
//               placeholderTextColor="#ccc"
//             />
//           </View>

//           <TouchableOpacity
//             onPress={handleLogin}
//             disabled={loading}
//             style={[styles.loginButton, loading && { opacity: 0.6 }]}
//           >
//             {loading ? (
//               <ActivityIndicator color="#fff" size="small" />
//             ) : (
//               <Text style={styles.loginButtonText}>Login</Text>
//             )}
//           </TouchableOpacity>
//         </Animated.View>
//       </ScrollView>

//       <Modal
//         visible={modalVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalBox}>
//             <Text style={styles.modalText}>Login Successful! ✅</Text>
//           </View>
//         </View>
//       </Modal>
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   outerContainer: {
//     flex: 1,
//     backgroundColor: '#f0fdf4',
//   },
//   contentContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingVertical: 60,
//   },
//   loginBox: {
//     width: width * 0.9,
//     backgroundColor: '#ffffffee',
//     borderRadius: 20,
//     padding: 25,
//     shadowColor: '#00C9A7',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.3,
//     shadowRadius: 20,
//     elevation: 10,
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//   },
//   logo: {
//     width: 80,
//     height: 80,
//     alignSelf: 'center',
//     marginBottom: 10,
//   },
//   loginText: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     color: '#00796B',
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   input: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     marginVertical: 10,
//     backgroundColor: '#f0fefb',
//   },
//   textInputField: {
//     flex: 1,
//     fontSize: 16,
//     color: '#333',
//     paddingVertical: 12,
//     paddingLeft: 10,
//   },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     marginVertical: 10,
//     backgroundColor: '#f0fefb',
//   },
//   passwordInput: {
//     flex: 1,
//     paddingVertical: 12,
//     fontSize: 16,
//     color: '#333',
//   },
//   captchaContainer: {
//     marginVertical: 20,
//   },
//   captchaBox: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 10,
//     backgroundColor: '#f0fefb',
//   },
//   captchaText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#00796B',
//     letterSpacing: 2,
//   },
//   refreshButton: {
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//   },
//   refreshText: {
//     fontSize: 18,
//     color: '#00C9A7',
//   },
//   captchaInput: {
//     borderWidth: 1,
//     borderColor: '#00C9A7',
//     borderRadius: 10,
//     padding: 12,
//     color: '#333',
//     fontSize: 16,
//     backgroundColor: '#f0fefb',
//   },
//   loginButton: {
//     backgroundColor: '#00C9A7',
//     borderRadius: 12,
//     paddingVertical: 14,
//     alignItems: 'center',
//     marginTop: 20,
//   },
//   loginButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   modalOverlay: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.4)',
//   },
//   modalBox: {
//     backgroundColor: '#fff',
//     padding: 25,
//     borderRadius: 14,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.4,
//     shadowRadius: 10,
//     elevation: 8,
//   },
//   modalText: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#00C9A7',
//     textAlign: 'center',
//   },
// });

// export default AdminLog;
