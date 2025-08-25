// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';
// import { createDrawerNavigator } from '@react-navigation/drawer';

import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "./Frontend/Home/HomeScreen";
//import SignupScreen from "./Frontend/Intro_pages/SignupScreen";
import DrawerNavigation from "./Frontend/Drawer/DrawerNavigation";
import OnboardingScreen from "./Frontend/Intro_pages/OnboardingScreen";
import AddIncomeScreen from "./DrawerScreens/Income/AddIncome";
import IncomeListScreen from "./DrawerScreens/Income/IncomeListScreen";
import SearchIncome from "./DrawerScreens/Income/SearchIncome";
import AdminLog from "./Frontend/Intro_pages/AdminLog";
import ProfileScreen from "./DrawerScreens/ProfileScreen/ProfileScreen";
import AssignExamScreen from "./DrawerScreens/OnlineExam/AssignExamScreen";
import ExamFormScreen from "./DrawerScreens/OnlineExam/OnlineExamination";

// // Import Screens
// import LoginScreen from './Frontend/LoginScreen';
// import SignupScreen from './Frontend/SignupScreen';
// import HomeScreen from './Frontend/HomeScreen';
// // import StudentInformation from './DrawerNavigator/StudentInformation';
// // import OnlineCourse from './DrawerNavigator/OnlineCourse';
// // import MultiBranch from './DrawerNavigator/MultiBranch';

// const Stack = createStackNavigator();
// const Drawer = createDrawerNavigator();

// // Drawer Navigator (After Login)
// // function DrawerMenu() {
// //   return (
// //     <Drawer.Navigator initialRouteName="Home">
// //       <Drawer.Screen name="Home" component={HomeScreen} />
// //       <Drawer.Screen name="Student Information" component={StudentInformation} />
// //       <Drawer.Screen name="Online Course" component={OnlineCourse} />
// //       <Drawer.Screen name="Multi Branch" component={MultiBranch} />
// //     </Drawer.Navigator>
// //   );
// // }

// // Stack Navigator (Login, Signup & Drawer Navigation)
// export default function ScreenMenu() {
//   return (
//     <Stack.Navigator initialRouteName="LoginScreen" screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="LoginScreen" component={LoginScreen} />
//       <Stack.Screen name="SignupScreen" component={SignupScreen} />
//       <Stack.Screen name="HomeScreen" component={DrawerMenu} />
//     </Stack.Navigator>
//   );
// }

// import React from 'react';
// //import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import LoginScreen from './Frontend/Intro_pages/LoginScreen';
// import HomeScreen from './Frontend/Home/HomeScreen';
// import SignupScreen from './Frontend/Intro_pages/SignupScreen';

// const Stack = createStackNavigator();

// export default function ScreenMenu() {
//   return (
//       <Stack.Navigator initialRouteName="LoginScreen">
//         <Stack.Screen name="LoginScreen" component={LoginScreen} /> 
//         <Stack.Screen name="HomeScreen" component={HomeScreen} />
//         <Stack.Screen name="SignupScreen" component={SignupScreen} />
//       </Stack.Navigator>
//   );
// }


// const Stack = createStackNavigator();
// const ScreenMenu =()=>{

//   return(
//     <Stack.Navigator>
//       <Stack.Screen name="Onboarding" component={OnboardingScreen}/>
//        <Stack.Screen name="LoginScreen" component={LoginScreen} /> 
//             <Stack.Screen name="HomeScreen" component={HomeScreen} />
//             <Stack.Screen name="DrawerNavigation" component={DrawerNavigation}/>
//           </Stack.Navigator>
//   )
// }
// export default ScreenMenu;                                                                                                                                
const Stack = createStackNavigator();

const ScreenMenu = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="AdminLog" component={AdminLog} />
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="AddIncome" component={AddIncomeScreen} options={{ title: "Add Income" }} />
      <Stack.Screen name="IncomeList" component={IncomeListScreen} options={{ title: "Income List" }} />
      <Stack.Screen name="SearchIncome" component={SearchIncome} options={{ title: "Search Income" }} />
      <Stack.Screen name="DrawerNavigation" component={DrawerNavigation}/>
      <Stack.Screen name="ProfilScreen" component={ProfileScreen}/>
      <Stack.Screen name="OnlineExamination" component={ExamFormScreen} options={{ title: 'Online Examination' }} />
      <Stack.Screen name="AssignExamScreen" component={AssignExamScreen} options={{ title: 'Assign Exam' }} />
    </Stack.Navigator>
  );
};

export default ScreenMenu;

