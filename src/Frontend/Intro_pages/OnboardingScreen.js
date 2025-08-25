// // import React from 'react';
// // import {
// //   Text,
// //   View,
// //   StyleSheet,
// //   Dimensions,
// //   TouchableOpacity,
// //   StatusBar,
// // } from 'react-native';
// // import Onboarding from 'react-native-onboarding-swiper';
// // import { useNavigation } from '@react-navigation/native';
// // import LottieView from 'lottie-react-native';

// // // Define colors for Edura theme
// // const primaryColor = '#5C67F2'; // Edura Primary Color (Blue Shade)
// // const secondaryColor = '#FFC107'; // Yellow Shade for contrast
// // const backgroundColor = '#F4F6F8'; // Light Grey Background
// // const textColor = '#333'; // Dark text

// // const { height } = Dimensions.get('window');

// // // Custom Buttons
// // const OnboardingScreen = () => {
// //   const navigation = useNavigation();

// //   const handleDone = () => {
// //     navigation.navigate('Login'); // Navigate to Login Page
// //   };

// //   const DoneButton = ({ ...props }) => (
// //     <TouchableOpacity style={styles.doneButton} {...props}>
// //       <Text style={styles.letsBeginButton}>Get Started</Text>
// //     </TouchableOpacity>
// //   );

// //   const SkipButton = ({ ...props }) => (
// //     <TouchableOpacity {...props} style={{ marginLeft: 13 }}>
// //       <Text style={styles.skipButton}>Skip</Text>
// //     </TouchableOpacity>
// //   );

// //   const NextButton = ({ ...props }) => (
// //     <TouchableOpacity {...props} style={{ marginRight: 13 }}>
// //       <Text style={styles.nextButton}>Next</Text>
// //     </TouchableOpacity>
// //   );

// //   return (
// //     <View style={styles.container}>
// //       <StatusBar backgroundColor="white" barStyle="dark-content" />
// //       <Onboarding
// //         onDone={handleDone}
// //         onSkip={handleDone}
// //         DoneButtonComponent={DoneButton}
// //         SkipButtonComponent={SkipButton}
// //         NextButtonComponent={NextButton}
// //         containerStyles={{ paddingHorizontal: 15 }}
// //         pages={[
// //           {
// //             backgroundColor: backgroundColor,
// //             image: (
// //               <View style={styles.imgContainer}>
// //                 <LottieView
// //                   source={require('/Users/Soham Khule/Edura1/src/Animations/Animation - 1739520535993.json')}
// //                   autoPlay
// //                   loop
// //                   style={{ height: height * 0.45, width: height }}
// //                 />
// //               </View>
// //             ),
// //             title: 'Learn Anytime, Anywhere',
// //             subtitle:
// //               'Access quality education from the comfort of your home with interactive courses.',
// //           },
// //           {
// //             backgroundColor: secondaryColor,
// //             image: (
// //               <View style={styles.imgContainer}>
// //                 <LottieView
// //                   source={require('/Users/Soham Khule/Edura1/src/Animations/Animation - 1739520901511.json')}
// //                   autoPlay
// //                   loop
// //                   style={{ height: height * 0.4, width: height }}
// //                 />
// //               </View>
// //             ),
// //             title: 'Expert Instructors',
// //             subtitle:
// //               'Learn from industry experts with years of experience in their respective fields.',
// //           },
// //           {
// //             backgroundColor: primaryColor,
// //             image: (
// //               <View style={styles.imgContainer}>
// //                 <LottieView
// //                   source={require('/Users/Soham Khule/Edura1/src/Animations/Animation - 1739521126550.json')}
// //                   autoPlay
// //                   loop
// //                   style={{ height: height * 0.5, width: height }}
// //                 />
// //               </View>
// //             ),
// //             title: 'Track Your Progress',
// //             subtitle:
// //               'Monitor your learning progress and achieve your educational goals efficiently.',
// //           },
// //         ]}
// //       />
// //     </View>
// //   );
// // };

// // // Styles for the screen
// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: 'white',
// //   },
// //   imgContainer: {
// //     marginTop: '-15%',
// //     alignItems: 'center',
// //   },
// //   doneButton: {
// //     marginTop: 2,
// //     padding: '10%',
// //     backgroundColor: primaryColor,
// //     borderTopLeftRadius: 100,
// //     borderBottomLeftRadius: 100,
// //     marginRight: '-7%',
// //   },
// //   skipButton: {
// //     fontSize: 15,
// //     fontWeight: '500', 
// //     color: textColor,
// //   },
// //   letsBeginButton: {
// //     fontSize: 14,
// //     fontWeight: '600',
// //     color: 'white',
// //   },
// //   nextButton: {
// //     fontSize: 15,
// //     fontWeight: '500',
// //     color: textColor,
// //   },
// // });

// // export default OnboardingScreen;
// ////////////////////................///////////////////
// import React from 'react';
// import {
//   Text,
//   View,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   StatusBar,
// } from 'react-native';
// import Onboarding from 'react-native-onboarding-swiper';
// import { useNavigation } from '@react-navigation/native';
// import LottieView from 'lottie-react-native';

// // Define colors for Edura theme
// const primaryColor = '#5C67F2'; // Edura Primary Color (Blue Shade)
// const secondaryColor = '#FFC107'; // Yellow Shade for contrast
// const backgroundColor = '#F4F6F8'; // Light Grey Background
// const textColor = '#333'; // Dark text

// const { height } = Dimensions.get('window');

// // Onboarding Screen Component
// const OnboardingScreen = ({ navigation }) => {
  
//   const handleDone = () => {
//     navigation.replace('LoginScreen'); // Navigate & remove Onboarding from stack
//   };

//   // Custom Buttons
//   const DoneButton = (props) => (
//     <TouchableOpacity style={styles.doneButton} {...props}>
//       <Text style={styles.letsBeginButton}>Get Started</Text>
//     </TouchableOpacity>
//   );

//   const SkipButton = (props) => (
//     <TouchableOpacity {...props} style={{ marginLeft: 13 }}>
//       <Text style={styles.skipButton}>Skip</Text>
//     </TouchableOpacity>
//   );

//   const NextButton = (props) => (
//     <TouchableOpacity {...props} style={{ marginRight: 13 }}>
//       <Text style={styles.nextButton}>Next</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor="white" barStyle="dark-content" />
//       <Onboarding
//         onDone={handleDone}
//         onSkip={handleDone}
//         DoneButtonComponent={DoneButton}
//         SkipButtonComponent={SkipButton}
//         NextButtonComponent={NextButton}
//         containerStyles={{ paddingHorizontal: 15 }}
//         pages={[
//           {
//             backgroundColor: backgroundColor,
//             image: (
//               <View style={styles.imgContainer}>
//                 <LottieView
//                   source={require('/Users/Soham Khule/Edura1/src/Animations/Animation - 1739520535993.json')}
//                   autoPlay
//                   loop
//                   style={{ height: height * 0.45, width: height }}
//                 />
//               </View>
//             ),
//             title: 'Learn Anytime, Anywhere',
//             subtitle:
//               'Access quality education from the comfort of your home with interactive courses.',
//           },
//           {
//             backgroundColor: secondaryColor,
//             image: (
//               <View style={styles.imgContainer}>
//                 <LottieView
//                   source={require('/Users/Soham Khule/Edura1/src/Animations/Animation - 1739521126550.json')}
//                   autoPlay
//                   loop
//                   style={{ height: height * 0.4, width: height }}
//                 />
//               </View>
//             ),
//             title: 'Expert Instructors',
//             subtitle:
//               'Learn from industry experts with years of experience in their respective fields.',
//           },
//           {
//             backgroundColor: primaryColor,
//             image: (
//               <View style={styles.imgContainer}>
//                 <LottieView
//                   source={require('/Users/Soham Khule/Edura1/src/Animations/Animation - 1739520901511.json')}
//                   autoPlay
//                   loop
//                   style={{ height: height * 0.5, width: height }}
//                 />
//               </View>
//             ),
//             title: 'Track Your Progress',
//             subtitle:
//               'Monitor your learning progress and achieve your educational goals efficiently.',
//           },
//         ]}
//       />
//     </View>
//   );
// };

// // Styles for the screen
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//   },
//   imgContainer: {
//     marginTop: '-15%',
//     alignItems: 'center',
//   },
//   doneButton: {
//     marginTop: 2,
//     padding: '10%',
//     backgroundColor: primaryColor,
//     borderTopLeftRadius: 100,
//     borderBottomLeftRadius: 100,
//     marginRight: '-7%',
//   },
//   skipButton: {
//     fontSize: 15,
//     fontWeight: '500', 
//     color: textColor,
//   },
//   letsBeginButton: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: 'white',
//   },
//   nextButton: {
//     fontSize: 15,
//     fontWeight: '500',
//     color: textColor,
//   },
// });

// export default OnboardingScreen;
///////////////////.....................////////////////////////////////////////////////////


// import React from 'react';
// import {
//   Text,
//   View,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   StatusBar,
// } from 'react-native';
// import Onboarding from 'react-native-onboarding-swiper';

// // Define colors for Edura theme
// const primaryColor = '#5C67F2'; // Edura Primary Color (Blue Shade)
// const secondaryColor = '#FFC107'; // Yellow Shade for contrast
// const backgroundColor = '#F4F6F8'; // Light Grey Background
// const textColor = '#333'; // Dark text

// const { height } = Dimensions.get('window');

// // Onboarding Screen Component
// const OnboardingScreen = ({ navigation }) => {
  
//   const handleDone = () => {
//     navigation.replace('AdminLog'); // Navigate & remove Onboarding from stack
//   };

//   // Custom Buttons
//   const DoneButton = (props) => (
//     <TouchableOpacity style={styles.doneButton} {...props}>
//       <Text style={styles.letsBeginButton}>Get Started</Text>
//     </TouchableOpacity>
//   );

//   const SkipButton = (props) => (
//     <TouchableOpacity {...props} style={{ marginLeft: 13 }}>
//       <Text style={styles.skipButton}>Skip</Text>
//     </TouchableOpacity>
//   );

//   const NextButton = (props) => (
//     <TouchableOpacity {...props} style={{ marginRight: 13 }}>
//       <Text style={styles.nextButton}>Next</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor="white" barStyle="dark-content" />
//       <Onboarding
//         onDone={handleDone}
//         onSkip={handleDone}
//         DoneButtonComponent={DoneButton}
//         SkipButtonComponent={SkipButton}
//         NextButtonComponent={NextButton}
//         containerStyles={{ paddingHorizontal: 15 }}
//         pages={[
//           {
//             backgroundColor: backgroundColor,
//             image: <View style={styles.imgPlaceholder} />,
//             title: 'Learn Anytime, Anywhere',
//             subtitle:
//               'Access quality education from the comfort of your home with interactive courses.',
//           },
//           {
//             backgroundColor: secondaryColor,
//             image: <View style={styles.imgPlaceholder} />,
//             title: 'Expert Instructors',
//             subtitle:
//               'Learn from industry experts with years of experience in their respective fields.',
//           },
//           {
//             backgroundColor: primaryColor,
//             image: <View style={styles.imgPlaceholder} />,
//             title: 'Track Your Progress',
//             subtitle:
//               'Monitor your learning progress and achieve your educational goals efficiently.',
//           },
//         ]}
//       />
//     </View>
//   );
// };

// // Styles for the screen
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: 'white',
//   },
//   imgPlaceholder: {
//     height: height * 0.4,
//     width: height * 0.4,
//     backgroundColor: '#ddd', // Placeholder for removed animations
//     borderRadius: 10,
//     alignSelf: 'center',
//   },
//   doneButton: {
//     marginTop: 2,
//     padding: '10%',
//     backgroundColor: primaryColor,
//     borderTopLeftRadius: 100,
//     borderBottomLeftRadius: 100,
//     marginRight: '-7%',
//   },
//   skipButton: {
//     fontSize: 15,
//     fontWeight: '500', 
//     color: textColor,
//   },
//   letsBeginButton: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: 'white',
//   },
//   nextButton: {
//     fontSize: 15,
//     fontWeight: '500',
//     color: textColor,
//   },
// });

// export default OnboardingScreen;



import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Onboarding from 'react-native-onboarding-swiper';

// Vector Icons from react-native-vector-icons
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const { height, width } = Dimensions.get('window');

// Theme Colors
const primaryColor = '#5C67F2';
const secondaryColor = '#FFC107';
const backgroundColor = '#F4F6F8';
const textColor = '#333';

const OnboardingScreen = ({ navigation }) => {
  const handleDone = () => {
    navigation.replace('AdminLog');
  };

  const DoneButton = (props) => (
    <TouchableOpacity style={styles.doneButton} {...props}>
      <Text style={styles.buttonText}>Get Started</Text>
    </TouchableOpacity>
  );

  const SkipButton = (props) => (
    <TouchableOpacity {...props}>
      <Text style={styles.skipButton}>Skip</Text>
    </TouchableOpacity>
  );

  const NextButton = (props) => (
    <TouchableOpacity {...props}>
      <Text style={styles.nextButton}>Next</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />
      <Onboarding
        onDone={handleDone}
        onSkip={handleDone}
        DoneButtonComponent={DoneButton}
        SkipButtonComponent={SkipButton}
        NextButtonComponent={NextButton}
        bottomBarColor="white"
        containerStyles={styles.onboardingContainer}
        pages={[
          {
            backgroundColor: backgroundColor,
            image: (
              <View style={styles.iconContainer}>
                <MaterialIcons name="school" size={width * 0.4} color={primaryColor} />
              </View>
            ),
            title: 'Learn Anytime, Anywhere',
            subtitle:
              'Access quality education from the comfort of your home with interactive courses.',
            titleStyles: styles.title,
            subTitleStyles: styles.subtitle,
          },
          {
            backgroundColor: '#FFFBE6',
            image: (
              <View style={styles.iconContainer}>
                <FontAwesome5 name="chalkboard-teacher" size={width * 0.35} color="#FF9800" />
              </View>
            ),
            title: 'Expert Instructors',
            subtitle:
              'Learn from industry experts with years of experience in their fields.',
            titleStyles: styles.title,
            subTitleStyles: styles.subtitle,
          },
          {
            backgroundColor: '#E3E9FF',
            image: (
              <View style={styles.iconContainer}>
                <Ionicons name="analytics" size={width * 0.35} color={primaryColor} />
              </View>
            ),
            title: 'Track Your Progress',
            subtitle:
              'Monitor your learning and achieve your goals efficiently.',
            titleStyles: styles.title,
            subTitleStyles: styles.subtitle,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  onboardingContainer: {
    paddingHorizontal: 20,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    color: primaryColor,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: textColor,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  doneButton: {
    backgroundColor: primaryColor,
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 30,
    marginRight: 15,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  skipButton: {
    fontSize: 16,
    color: textColor,
    paddingLeft: 15,
  },
  nextButton: {
    fontSize: 16,
    color: textColor,
    paddingRight: 15,
  },
});

export default OnboardingScreen;


