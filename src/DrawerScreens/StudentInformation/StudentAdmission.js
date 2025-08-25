import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  Button,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import DropDownPicker from "react-native-dropdown-picker";
import * as ImagePicker from "react-native-image-picker";
import axios from "axios";
import API_ENDPOINTS from "../../Api/ApiConfig";



const StudentAdmission = () => {
  const [formData, setFormData] = useState({
    admissionNo: "",
    rollNumber: "",
    firstName: "",
    lastName: "",
    gender: "",
    class: "",
    section: "",
    dob: new Date(),
    mobileNumber: "",
    email: "",
    fatherName: "",
    fatherPhone: "",
    fatherPhoto: null,
  });

  const [showDobPicker, setShowDobPicker] = useState(false);
  const [openClassDropdown, setOpenClassDropdown] = useState(false);
  const [openSectionDropdown, setOpenSectionDropdown] = useState(false);
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [loadingSections, setLoadingSections] = useState(false);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.CLASS_URL);
      const data = await response.json();
      setClasses(data.map(cls => ({ label: cls.Class, value: cls.id })));
    } catch (error) {
      Alert.alert("Error", "Failed to load classes");
    } finally {
      setLoadingClasses(false);
    }
  };

  const loadSectionsByClass = async (classId) => {
    try {
      setLoadingSections(true);
      const response = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
      const data = await response.json();
      setSections(data.map(sec => ({ label: sec.Section, value: sec.id })));
    } catch (error) {
      Alert.alert("Error", "Failed to load sections");
    } finally {
      setLoadingSections(false);
    }
  };

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImagePick = (field) => {
    ImagePicker.launchImageLibrary({ mediaType: "photo" }, (response) => {
      if (!response.didCancel && response.assets?.length > 0) {
        setFormData((prev) => ({
          ...prev,
          [field]: response.assets[0].uri,
        }));
      }
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post(API_ENDPOINTS.STUDENTS_URL_BASE, formData);
      console.log("API Response:", response.data);
      Alert.alert("Success", "Student added successfully!");
    } catch (error) {
      console.log("API Error:", error.response?.data || error.message);
      Alert.alert("Error", error.response?.data?.message || "Failed to add student.");
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.header}>Student Admission</Text>
      <TextInput placeholder="Admission No" style={styles.input} onChangeText={(text) => handleInputChange("admissionNo", text)} />
      <TextInput placeholder="Roll Number" style={styles.input} onChangeText={(text) => handleInputChange("rollNumber", text)} />
      <TextInput placeholder="First Name" style={styles.input} onChangeText={(text) => handleInputChange("firstName", text)} />
      <TextInput placeholder="Last Name" style={styles.input} onChangeText={(text) => handleInputChange("lastName", text)} />

      <View style={{ zIndex: 3000, elevation: 3000 }}>
        <DropDownPicker
          open={openClassDropdown}
          setOpen={setOpenClassDropdown}
          value={formData.class}
          setValue={(callback) => {
            const newClass = callback(formData.class);
            setFormData((prev) => ({ ...prev, class: newClass }));
            loadSectionsByClass(newClass);
          }}
          items={classes}
          placeholder="Select Class"
          containerStyle={styles.dropdown}
          loading={loadingClasses}
        />
      </View>

      <View style={{ zIndex: 2000, elevation: 2000 }}>
        <DropDownPicker
          open={openSectionDropdown}
          setOpen={setOpenSectionDropdown}
          value={formData.section}
          setValue={(callback) => setFormData((prev) => ({ ...prev, section: callback(prev.section) }))}
          items={sections}
          placeholder="Select Section"
          containerStyle={styles.dropdown}
          loading={loadingSections}
        />
      </View>

      <Button title="Pick Date of Birth" onPress={() => setShowDobPicker(true)} />
      {showDobPicker && (
        <DateTimePicker
          value={formData.dob}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDobPicker(false);
            if (selectedDate) {
              handleInputChange("dob", selectedDate);
            }
          }}
        />
      )}

      <TextInput placeholder="Mobile Number" keyboardType="numeric" style={styles.input} onChangeText={(text) => handleInputChange("mobileNumber", text)} />
      <TextInput placeholder="Email" keyboardType="email-address" style={styles.input} onChangeText={(text) => handleInputChange("email", text)} />

      <Text style={styles.sectionTitle}>Parent/Guardian Details</Text>
      <TextInput placeholder="Father Name" style={styles.input} onChangeText={(text) => handleInputChange("fatherName", text)} />
      <TextInput placeholder="Father Phone" keyboardType="numeric" style={styles.input} onChangeText={(text) => handleInputChange("fatherPhone", text)} />

      <TouchableOpacity style={styles.uploadButton} onPress={() => handleImagePick("fatherPhoto")}>
        <Text>Upload Father Photo</Text>
      </TouchableOpacity>
      {formData.fatherPhoto && <Image source={{ uri: formData.fatherPhoto }} style={styles.image} />}

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

// ✅ Styles added
const styles = {
  container: { padding: 20, backgroundColor: "#fff" },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginVertical: 5, borderRadius: 5 },
  dropdown: { marginVertical: 5 },
  uploadButton: { padding: 10, backgroundColor: "#ddd", marginVertical: 5, alignItems: "center" },
  image: { width: 100, height: 100, marginVertical: 5 },
  submitButton: { padding: 15, backgroundColor: "#007BFF", borderRadius: 5, marginVertical: 10 },
  submitText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginTop: 10 },
};

export default StudentAdmission; 




// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   Image,
//   Button,
// } from "react-native";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import DropDownPicker from "react-native-dropdown-picker";
// import * as ImagePicker from "react-native-image-picker";
// import axios from "axios";

// const API_ENDPOINTS = {
//   CLASS_URL: "http://localhost:3000/classes",
//   SECTIONS_BY_CLASS_URL: "http://localhost:3000/sections",
// };

// const StudentAdmission = () => {
//   const [formData, setFormData] = useState({
//     admissionNo: "",
//     rollNumber: "",
//     firstName: "",
//     lastName: "",
//     gender: "",
//     class: "",
//     section: "",
//     dob: new Date(),
//     mobileNumber: "",
//     email: "",
//     fatherName: "",
//     fatherPhone: "",
//     fatherPhoto: null,
//   });

//   const [showDobPicker, setShowDobPicker] = useState(false);
  // const [openClassDropdown, setOpenClassDropdown] = useState(false);
  // const [openSectionDropdown, setOpenSectionDropdown] = useState(false);
  // const [classes, setClasses] = useState([]);
  // const [sections, setSections] = useState([]);
  // const [loadingClasses, setLoadingClasses] = useState(true);
  // const [loadingSections, setLoadingSections] = useState(false);

  // useEffect(() => {
  //   loadClasses();
  // }, []);

  // const loadClasses = async () => {
  //   try {
  //     const response = await fetch(API_ENDPOINTS.CLASS_URL);
  //     const data = await response.json();
  //     setClasses(data.map(cls => ({ label: cls.Class, value: cls.id })));
  //   } catch (error) {
  //     Alert.alert("Error", "Failed to load classes");
  //   } finally {
  //     setLoadingClasses(false);
  //   }
  // };

  // const loadSectionsByClass = async (classId) => {
  //   try {
  //     setLoadingSections(true);
  //     const response = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
  //     const data = await response.json();
  //     setSections(data.map(sec => ({ label: sec.Section, value: sec.id })));
  //   } catch (error) {
  //     Alert.alert("Error", "Failed to load sections");
  //   } finally {
  //     setLoadingSections(false);
  //   }
  // };

//   const handleInputChange = (name, value) => {
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImagePick = (field) => {
//     ImagePicker.launchImageLibrary({ mediaType: "photo" }, (response) => {
//       if (!response.didCancel && response.assets?.length > 0) {
//         setFormData((prev) => ({
//           ...prev,
//           [field]: response.assets[0].uri,
//         }));
//       }
//     });
//   };

//   const handleSubmit = async () => {
//     try {
//       await axios.post("http://localhost:3000/student/addstudent", formData);
//       Alert.alert("Success", "Student added successfully!");
//     } catch (error) {
//       Alert.alert("Error", "Failed to add student.");
//     }
//   };

//   return (
//     <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//       <Text style={styles.header}>Student Admission</Text>
//       <TextInput placeholder="Admission No" style={styles.input} onChangeText={(text) => handleInputChange("admissionNo", text)} />
//       <TextInput placeholder="Roll Number" style={styles.input} onChangeText={(text) => handleInputChange("rollNumber", text)} />
//       <TextInput placeholder="First Name" style={styles.input} onChangeText={(text) => handleInputChange("firstName", text)} />
//       <TextInput placeholder="Last Name" style={styles.input} onChangeText={(text) => handleInputChange("lastName", text)} />

//       <View style={{ zIndex: 3000, elevation: 3000 }}>
//         <DropDownPicker
//           open={openClassDropdown}
//           setOpen={setOpenClassDropdown}
//           value={formData.class}
//           setValue={(callback) => {
//             const newClass = callback(formData.class);
//             setFormData((prev) => ({ ...prev, class: newClass }));
//             loadSectionsByClass(newClass);
//           }}
//           items={classes}
//           placeholder="Select Class"
//           containerStyle={styles.dropdown}
//           loading={loadingClasses}
//         />
//       </View>

//       <View style={{ zIndex: 2000, elevation: 2000 }}>
//         <DropDownPicker
//           open={openSectionDropdown}
//           setOpen={setOpenSectionDropdown}
//           value={formData.section}
//           setValue={(callback) => setFormData((prev) => ({ ...prev, section: callback(prev.section) }))}
//           items={sections}
//           placeholder="Select Section"
//           containerStyle={styles.dropdown}
//           loading={loadingSections}
//         />
//       </View>

//       <Button title="Pick Date of Birth" onPress={() => setShowDobPicker(true)} />
//       {showDobPicker && (
//         <DateTimePicker
//           value={formData.dob}
//           mode="date"
//           display="default"
//           onChange={(event, selectedDate) => {
//             setShowDobPicker(false);
//             if (selectedDate) {
//               handleInputChange("dob", selectedDate);
//             }
//           }}
//         />
//       )}

//       <TextInput placeholder="Mobile Number" keyboardType="numeric" style={styles.input} onChangeText={(text) => handleInputChange("mobileNumber", text)} />
//       <TextInput placeholder="Email" keyboardType="email-address" style={styles.input} onChangeText={(text) => handleInputChange("email", text)} />

//       <Text style={styles.sectionTitle}>Parent/Guardian Details</Text>
//       <TextInput placeholder="Father Name" style={styles.input} onChangeText={(text) => handleInputChange("fatherName", text)} />
//       <TextInput placeholder="Father Phone" keyboardType="numeric" style={styles.input} onChangeText={(text) => handleInputChange("fatherPhone", text)} />

//       <TouchableOpacity style={styles.uploadButton} onPress={() => handleImagePick("fatherPhoto")}>
//         <Text>Upload Father Photo</Text>
//       </TouchableOpacity>
//       {formData.fatherPhoto && <Image source={{ uri: formData.fatherPhoto }} style={styles.image} />}

//       <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//         <Text style={styles.submitText}>Submit</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// // ✅ Styles added
// const styles = {
//   container: { padding: 20, backgroundColor: "#fff" },
//   header: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
//   input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginVertical: 5, borderRadius: 5 },
//   dropdown: { marginVertical: 5 },
//   uploadButton: { padding: 10, backgroundColor: "#ddd", marginVertical: 5, alignItems: "center" },
//   image: { width: 100, height: 100, marginVertical: 5 },
//   submitButton: { padding: 15, backgroundColor: "#007BFF", borderRadius: 5, marginVertical: 10 },
//   submitText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
//   sectionTitle: { fontSize: 18, fontWeight: "bold", marginTop: 10 },
// };

// export default StudentAdmission;






// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   Image,
//   Button,
// } from "react-native";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import DropDownPicker from "react-native-dropdown-picker";
// import * as ImagePicker from "react-native-image-picker";
// import axios from "axios";
// import API_ENDPOINTS from "../../Api/ApiConfig";

// const StudentAdmission = () => {
//   const [formData, setFormData] = useState({
//     admissionNo: "",
//     rollNumber: "",
//     firstName: "",
//     lastName: "",
//     gender: "",
//     class: "",
//     section: "",
//     dob: new Date(),
//     category: "",
//     religion: "",
//     caste: "",
//     mobileNumber: "",
//     email: "",
//     admissionDate: new Date(),
//     bloodGroup: "",
//     studentHouse: "",
//     height: "",
//     weight: "",
//     studentInfo: "",
//     fatherName: "",
//     fatherPhone: "",
//     fatherOccupation: "",
//     fatherPhoto: null,
//     motherName: "",
//     motherPhone: "",
//     motherOccupation: "",
//     motherPhoto: null,
//     guardianName: "",
//     guardianRelation: "",
//     guardianPhone: "",
//     guardianEmail: "",
//     guardianOccupation: "",
//     guardianAddress: "",
//     guardianPhoto: null,
//   });

//   const [showDobPicker, setShowDobPicker] = useState(false);
//   const [openClassDropdown, setOpenClassDropdown] = useState(false);
//   const [openSectionDropdown, setOpenSectionDropdown] = useState(false);
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch(API_ENDPOINTS.CLASS_URL);
//       const data = await res.json();
//       setClasses(data.map(cls => ({ label: cls.Class, value: cls.id })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load classes");
//     }
//   };

//   const fetchSections = async (classId) => {
//     try {
//       setSections([]);
//       setFormData(prev => ({ ...prev, section: "" }));
//       const res = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
//       const data = await res.json();
//       setSections(data.map(sec => ({ label: sec.Section, value: sec.id })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load sections");
//     }
//   };

//   const handleInputChange = (name, value) => {
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImagePick = (field) => {
//     ImagePicker.launchImageLibrary({ mediaType: "photo" }, (response) => {
//       if (!response.didCancel && response.assets?.length > 0) {
//         setFormData((prev) => ({
//           ...prev,
//           [field]: response.assets[0].uri,
//         }));
//       }
//     });
//   };

//   const handleSubmit = async () => {
//     try {
//       await axios.post("http://localhost:3000/student/addstudent", formData);
//       Alert.alert("Success", "Student added successfully!");
//     } catch (error) {
//       Alert.alert("Error", "Failed to add student.");
//     }
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.header}>Student Admission</Text>

//       <TextInput placeholder="Admission No" style={styles.input} onChangeText={(text) => handleInputChange("admissionNo", text)} />
//       <TextInput placeholder="Roll Number" style={styles.input} onChangeText={(text) => handleInputChange("rollNumber", text)} />
//       <TextInput placeholder="First Name" style={styles.input} onChangeText={(text) => handleInputChange("firstName", text)} />
//       <TextInput placeholder="Last Name" style={styles.input} onChangeText={(text) => handleInputChange("lastName", text)} />

//       <DropDownPicker open={openClassDropdown} setOpen={setOpenClassDropdown} value={formData.class} setValue={(callback) => {
//         const newClass = callback(formData.class);
//         setFormData(prev => ({ ...prev, class: newClass }));
//         fetchSections(newClass);
//       }} items={classes} placeholder="Select Class" containerStyle={styles.dropdown} />

//       <DropDownPicker open={openSectionDropdown} setOpen={setOpenSectionDropdown} value={formData.section} setValue={(callback) => {
//         setFormData(prev => ({ ...prev, section: callback(prev.section) }));
//       }} items={sections} placeholder="Select Section" containerStyle={styles.dropdown} />

//       <Button title="Pick Date of Birth" onPress={() => setShowDobPicker(true)} />
//       {showDobPicker && (
//         <DateTimePicker value={formData.dob} mode="date" display="default" onChange={(event, selectedDate) => {
//           setShowDobPicker(false);
//           if (selectedDate) {
//             handleInputChange("dob", selectedDate);
//           }
//         }} />
//       )}

//       <TextInput placeholder="Mobile Number" keyboardType="numeric" style={styles.input} onChangeText={(text) => handleInputChange("mobileNumber", text)} />
//       <TextInput placeholder="Email" keyboardType="email-address" style={styles.input} onChangeText={(text) => handleInputChange("email", text)} />

//       <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//         <Text style={styles.submitText}>Submit</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = {
//   container: { padding: 20, backgroundColor: "#fff" },
//   header: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
//   input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginVertical: 5, borderRadius: 5 },
//   dropdown: { marginVertical: 5, zIndex: 1000 },
//   submitButton: { padding: 15, backgroundColor: "#007BFF", borderRadius: 5, marginVertical: 10 },
//   submitText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
// };

// export default StudentAdmission;  






// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   Button,
//   FlatList,
//   KeyboardAvoidingView,
// } from "react-native";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import DropDownPicker from "react-native-dropdown-picker";
// import * as ImagePicker from "react-native-image-picker";
// import axios from "axios";
// import API_ENDPOINTS from "../../Api/ApiConfig";

// const StudentAdmission = () => {
//   const [formData, setFormData] = useState({
//     admissionNo: "",
//     rollNumber: "",
//     firstName: "",
//     lastName: "",
//     gender: "",
//     class: "",
//     section: "",
//     dob: new Date(),
//     mobileNumber: "",
//     email: "",
//   });

//   const [showDobPicker, setShowDobPicker] = useState(false);
//   const [openClassDropdown, setOpenClassDropdown] = useState(false);
//   const [openSectionDropdown, setOpenSectionDropdown] = useState(false);
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   const fetchClasses = async () => {
//     try {
//       const res = await fetch(API_ENDPOINTS.CLASS_URL);
//       const data = await res.json();
//       setClasses(data.map((cls) => ({ label: cls.Class, value: cls.id })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load classes");
//     }
//   };

//   const fetchSections = async (classId) => {
//     try {
//       setSections([]);
//       setFormData((prev) => ({ ...prev, section: "" }));
//       const res = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}/${classId}`);
//       const data = await res.json();
//       setSections(data.map((sec) => ({ label: sec.Section, value: sec.id })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load sections");
//     }
//   };

//   const handleInputChange = (name, value) => {
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async () => {
//     try {
//       await axios.post("http://localhost:3000/student/addstudent", formData);
//       Alert.alert("Success", "Student added successfully!");
//     } catch (error) {
//       Alert.alert("Error", "Failed to add student.");
//     }
//   };

//   const formFields = [
//     { placeholder: "Admission No", key: "admissionNo" },
//     { placeholder: "Roll Number", key: "rollNumber" },
//     { placeholder: "First Name", key: "firstName" },
//     { placeholder: "Last Name", key: "lastName" },
//     { placeholder: "Mobile Number", key: "mobileNumber", keyboardType: "numeric" },
//     { placeholder: "Email", key: "email", keyboardType: "email-address" },
//   ];

//   return (
//     <KeyboardAvoidingView behavior="padding" style={styles.container}>
//       <FlatList
//         data={formFields}
//         keyExtractor={(item) => item.key}
//         renderItem={({ item }) => (
//           <TextInput
//             placeholder={item.placeholder}
//             style={styles.input}
//             keyboardType={item.keyboardType || "default"}
//             onChangeText={(text) => handleInputChange(item.key, text)}
//           />
//         )}
//         ListHeaderComponent={
//           <>
//             <Text style={styles.header}>Student Admission</Text>

//             <DropDownPicker
//               open={openClassDropdown}
//               setOpen={setOpenClassDropdown}
//               value={formData.class}
//               setValue={(callback) => {
//                 const newClass = callback(formData.class);
//                 setFormData((prev) => ({ ...prev, class: newClass }));
//                 fetchSections(newClass);
//               }}
//               items={classes}
//               placeholder="Select Class"
//               containerStyle={styles.dropdown}
//             />

//             <DropDownPicker
//               open={openSectionDropdown}
//               setOpen={setOpenSectionDropdown}
//               value={formData.section}
//               setValue={(callback) => {
//                 setFormData((prev) => ({ ...prev, section: callback(prev.section) }));
//               }}
//               items={sections}
//               placeholder="Select Section"
//               containerStyle={styles.dropdown}
//             />

//             <Button title="Pick Date of Birth" onPress={() => setShowDobPicker(true)} />
//             {showDobPicker && (
//               <DateTimePicker
//                 value={formData.dob}
//                 mode="date"
//                 display="default"
//                 onChange={(event, selectedDate) => {
//                   setShowDobPicker(false);
//                   if (selectedDate) {
//                     handleInputChange("dob", selectedDate);
//                   }
//                 }}
//               />
//             )}
//           </>
//         }
//         ListFooterComponent={
//           <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//             <Text style={styles.submitText}>Submit</Text>
//           </TouchableOpacity>
//         }
//         keyboardShouldPersistTaps="handled"
//       />
//     </KeyboardAvoidingView>
//   );
// };

// const styles = {
//   container: { flex: 1, padding: 20, backgroundColor: "#fff" },
//   header: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
//   input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginVertical: 5, borderRadius: 5 },
//   dropdown: { marginVertical: 5, zIndex: 1000 },
//   submitButton: { padding: 15, backgroundColor: "#007BFF", borderRadius: 5, marginVertical: 10 },
//   submitText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
// };

// export default StudentAdmission;


// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   Button,
//   KeyboardAvoidingView,
//   Platform,
//   Image,
//   FlatList,
// } from "react-native";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import DropDownPicker from "react-native-dropdown-picker";
// import * as ImagePicker from "react-native-image-picker";
// import axios from "axios";
// import API_ENDPOINTS from "../../Api/ApiConfig";

// const StudentAdmission = () => {
//   const [formData, setFormData] = useState({
//     admissionNo: "",
//     rollNumber: "",
//     firstName: "",
//     lastName: "",
//     gender: "",
//     class: null,
//     section: null,
//     dob: new Date(),
//     category: "",
//     mobileNumber: "",
//     email: "",
//     image: null,
//   });

//   const [showDobPicker, setShowDobPicker] = useState(false);
//   const [openClassDropdown, setOpenClassDropdown] = useState(false);
//   const [openSectionDropdown, setOpenSectionDropdown] = useState(false);
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);

//   useEffect(() => {
//     loadClasses();
//   }, []);

//   const loadClasses = async () => {
//     try {
//       const response = await fetch(API_ENDPOINTS.CLASS_URL);
//       const data = await response.json();
//       setClasses(data.map(cls => ({ label: cls.Class, value: cls.id })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load classes");
//     }
//   };

//   const loadSectionsByClass = async (classId) => {
//     if (!classId) return;
//     try {
//       console.log(`Fetching sections for classId: ${classId}`);
//       const response = await fetch(`${API_ENDPOINTS.SECTIONS_BY_CLASS_URL}?classId=${classId}`);
//       const data = await response.json();
//       console.log("Sections Response:", data);
  
//       if (!Array.isArray(data)) {
//         Alert.alert("Error", "Invalid response format from server");
//         return;
//       }
  
//       setSections(data.map(sec => ({ label: sec.Section, value: sec.id })));
//     } catch (error) {
//       console.error("Failed to load sections:", error);
//       Alert.alert("Error", "Failed to load sections");
//     }
//   };
  

//   const handleInputChange = (name, value) => {
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImagePicker = () => {
//     ImagePicker.launchImageLibrary({ mediaType: "photo" }, (response) => {
//       if (response.didCancel) return;
//       if (response.assets && response.assets.length > 0) {
//         setFormData((prev) => ({ ...prev, image: response.assets[0].uri }));
//       }
//     });
//   };

//   const handleSubmit = async () => {
//     try {
//       await axios.post("http://localhost:3000/student/addstudent", formData);
//       Alert.alert("Success", "Student added successfully!");
//     } catch (error) {
//       Alert.alert("Error", "Failed to add student.");
//     }
//   };

//   const formFields = [
//     { placeholder: "Admission No", name: "admissionNo" },
//     { placeholder: "Roll Number", name: "rollNumber" },
//     { placeholder: "First Name", name: "firstName" },
//     { placeholder: "Last Name", name: "lastName" },
//     { placeholder: "Mobile Number", name: "mobileNumber", keyboardType: "numeric" },
//     { placeholder: "Email", name: "email", keyboardType: "email-address" },
//   ];

//   const renderItem = ({ item }) => (
//     <TextInput
//       key={item.name}
//       placeholder={item.placeholder}
//       style={styles.input}
//       keyboardType={item.keyboardType || "default"}
//       onChangeText={(text) => handleInputChange(item.name, text)}
//     />
//   );

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//     >
//       <FlatList
//         data={formFields}
//         keyExtractor={(item, index) => index.toString()} // Ensuring unique keys
//         renderItem={renderItem}
//         ListHeaderComponent={
//           <>
//             <Text style={styles.header}>Student Admission</Text>

//             {/* Class Selection */}
//             <View style={{ zIndex: 3000, elevation: 3000 }}>
//               <DropDownPicker
//                 open={openClassDropdown}
//                 setOpen={setOpenClassDropdown}
//                 value={formData.class}
//                 items={classes}
//                 setValue={(callback) => {
//                   const classValue = callback(formData.class);
//                   setFormData((prev) => ({ ...prev, class: classValue, section: null }));
//                   loadSectionsByClass(classValue);
//                 }}
//                 placeholder="Select Class"
//                 containerStyle={styles.dropdown}
//               />
//             </View>

//             {/* Section Selection */}
//             <View style={{ zIndex: 2000, elevation: 2000 }}>
//               <DropDownPicker
//                 open={openSectionDropdown}
//                 setOpen={setOpenSectionDropdown}
//                 value={formData.section}
//                 items={sections}
//                 setValue={(callback) =>
//                   setFormData((prev) => ({ ...prev, section: callback(prev.section) }))
//                 }
//                 placeholder="Select Section"
//                 containerStyle={styles.dropdown}
//                 disabled={!formData.class}
//               />
//             </View>

//             {/* Date Picker */}
//             <Button title="Pick Date of Birth" onPress={() => setShowDobPicker(true)} />
//             {showDobPicker && (
//               <DateTimePicker
//                 value={formData.dob}
//                 mode="date"
//                 display="default"
//                 onChange={(event, selectedDate) => {
//                   setShowDobPicker(false);
//                   if (selectedDate) {
//                     handleInputChange("dob", selectedDate);
//                   }
//                 }}
//               />
//             )}

//             {/* Image Picker */}
//             {formData.image && <Image source={{ uri: formData.image }} style={styles.image} />}
//             <TouchableOpacity style={styles.imagePicker} onPress={handleImagePicker}>
//               <Text style={styles.imagePickerText}>Select Image</Text>
//             </TouchableOpacity>
//           </>
//         }
//         ListFooterComponent={
//           <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//             <Text style={styles.submitText}>Submit</Text>
//           </TouchableOpacity>
//         }
//         keyboardShouldPersistTaps="handled"
//       />
//     </KeyboardAvoidingView>
//   );
// };

// const styles = {
//   container: { flex: 1, padding: 20, backgroundColor: "#fff" },
//   header: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
//   input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginVertical: 5, borderRadius: 5 },
//   dropdown: { marginVertical: 5 },
//   submitButton: { padding: 15, backgroundColor: "#007BFF", borderRadius: 5, marginVertical: 10 },
//   submitText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
//   image: { width: 100, height: 100, marginVertical: 10 },
//   imagePicker: { padding: 10, backgroundColor: "#ccc", borderRadius: 5, marginVertical: 5 },
//   imagePickerText: { textAlign: "center", fontWeight: "bold" },
// };

// export default StudentAdmission;


