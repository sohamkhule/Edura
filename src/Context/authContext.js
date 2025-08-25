// import React, { createContext, useState, useEffect } from 'react'; 
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';

// const AuthContext = createContext();

// const AuthProvider = ({ children }) => {
//   const [state, setState] = useState({
//     employees: null,
//     token: '',
//     admin: null,
//   });

//   useEffect(() => { 
//     const loadLocalStorageData = async () => {
//       let data = await AsyncStorage.getItem('@auth');
//       let loginData = JSON.parse(data);

//       setState({
//         ...state,
//         staff: loginData?.staff,
//         token: loginData?.token,
//         admin: loginData?.admin,
//       });
//     };

//     loadLocalStorageData();
//   }, []);

//   return (
//     <AuthContext.Provider value={[state, setState]}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export { AuthContext, AuthProvider };


// import React, { createContext, useState, useEffect } from 'react'; 
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const AuthContext = createContext();

// const AuthProvider = ({ children }) => {
//   const [state, setState] = useState({
//     employees: null,
//     token: '',
//     admin: null,
//   });

//   useEffect(() => { 
//     const loadLocalStorageData = async () => {
//       let data = await AsyncStorage.getItem('@auth');
//       let loginData = JSON.parse(data);

//       setState(prevState => ({
//         ...prevState,
//         staff: loginData?.staff,
//         token: loginData?.token,
//         admin: loginData?.admin,
//       }));
//     };

//     loadLocalStorageData();
//   }, []);

//   return (
//     <AuthContext.Provider value={[state, setState]}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export { AuthContext, AuthProvider };


// import React, { createContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const AuthContext = createContext();

// const AuthProvider = ({ children }) => {
//   const [state, setState] = useState({
//     user: null,
//     token: '',
//     admin: null,
//   });

//   useEffect(() => {
//     const loadLocalStorageData = async () => {
//       try {
//         const data = await AsyncStorage.getItem('@auth');
//         if (data) {
//           const loginData = JSON.parse(data);
//           setState({
//             user: loginData?.user || null,
//             token: loginData?.token || '',
//             admin: loginData?.admin || null,
//           });
//         }
//       } catch (error) {
//         console.error("Error loading auth data:", error);
//       }
//     };

//     loadLocalStorageData();
//   }, []);

//   return (
//     <AuthContext.Provider value={[state, setState]}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export { AuthContext, AuthProvider };
  


// import React, { createContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const AuthContext = createContext();

// const AuthProvider = ({ children }) => {
//   const [state, setState] = useState({
//     user: null,
//     token: '',
//     admin: null,
//     session_id: '', // ✅ added session_id here
//   });

//   useEffect(() => {
//     const loadLocalStorageData = async () => {
//       try {
//         const data = await AsyncStorage.getItem('@auth');
//         if (data) {
//           const loginData = JSON.parse(data);
//           setState({
//             user: loginData?.user || null,
//             token: loginData?.token || '',
//             admin: loginData?.admin || null,
//             session_id: loginData?.user?.session_id || '', // ✅ get session_id
//           });
//         }
//       } catch (error) {
//         console.error("Error loading auth data:", error);
//       }
//     };

//     loadLocalStorageData();
//   }, []);

//   return (
//     <AuthContext.Provider value={[state, setState]}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export { AuthContext, AuthProvider };

// import React, { createContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const AuthContext = createContext();

// const AuthProvider = ({ children }) => {
//   const [state, setState] = useState({
//     user: null,
//     token: '',
//     admin: null,
//   });

//   useEffect(() => {
//     const loadLocalStorageData = async () => {
//       try {
//         const data = await AsyncStorage.getItem('@auth');
//         if (data) {
//           const loginData = JSON.parse(data);
//           setState({
//             user: loginData?.user || null,
//             token: loginData?.token || '',
//             admin: loginData?.admin || null,
//           });
//         }
//       } catch (error) {
//         console.error("Error loading auth data:", error);
//       }
//     };

//     loadLocalStorageData();
//   }, []);

//   return (
//     <AuthContext.Provider value={[state, setState]}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export { AuthContext, AuthProvider };



import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [state, setState] = useState({
    user: null,
    token: '',
    admin: null,
  });

  useEffect(() => {
    const loadLocalStorageData = async () => {
      try {
        const data = await AsyncStorage.getItem('@auth');
        if (data) {
          const loginData = JSON.parse(data);
          setState({
            user: loginData?.user || null,
            token: loginData?.token || '',
            admin: loginData?.admin || null,
          });
        }
      } catch (error) {
        console.error("Error loading auth data:", error);
      }
    };

    loadLocalStorageData();
  }, []);

  return (
    <AuthContext.Provider value={[state, setState]}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };