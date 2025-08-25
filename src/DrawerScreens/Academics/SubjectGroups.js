// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity, 
//   Alert,
//   StyleSheet,
//   ScrollView,
// } from "react-native";
// import { Checkbox } from "react-native-paper";
// import DropDownPicker from "react-native-dropdown-picker";
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Add_SUBJECT = "https://api.rademo.in//subjectGroupClassSection/addSubjectgroup";
// const CLASS_URL = "https://api.rademo.in//class/class";
// const SECTIONS_URL = "https://api.rademo.in//classSections/SectionsByClass";
// const SUBJECTS_URL = "https://api.rademo.in//subjects/subject";
 
// const SubjectGroups = () => {
//   const [name, setName] = useState("");
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [selectedSections, setSelectedSections] = useState([]);
//   const [selectedSubjects, setSelectedSubjects] = useState([]);
//   const [classes, setClasses] = useState([]);
//   const [sections, setSections] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [classDropdownOpen, setClassDropdownOpen] = useState(false);
//   const [loadingClasses, setLoadingClasses] = useState(true);
//   const [loadingSections, setLoadingSections] = useState(false);
//   const [loadingSubjects, setLoadingSubjects] = useState(true);

//   useEffect(() => {
//     loadClasses();
//     fetchSubjects();
//   }, []);

//   useEffect(() => {
//     if (selectedClass) {
//       loadSectionsByClass(selectedClass);
//     }
//   }, [selectedClass]);

//   const loadClasses = async () => {
//     try {
//       const response = await fetch(CLASS_URL);
//       const data = await response.json();
//       setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load classes");
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   const loadSectionsByClass = async classId => {
//     try {
//       setLoadingSections(true);
//       const response = await fetch(`${SECTIONS_URL}/${classId}`);
//       const data = await response.json();
//       setSections(data.map(sec => ({ id: sec.id, name: sec.Section })));
//     } catch (error) {
//       Alert.alert("Error", "Failed to load sections");
//     } finally {
//       setLoadingSections(false);
//     }
//   };

//   const fetchSubjects = async () => {
//     try {
//       setLoadingSubjects(true);
//       const response = await fetch(SUBJECTS_URL);
//       const data = await response.json();
//       const extractedSubjects = data.map(subject => subject.SubjectName);
//       setSubjects(extractedSubjects);
//     } catch (error) {
//       Alert.alert("Error", "Failed to fetch subjects.");
//     } finally {
//       setLoadingSubjects(false);
//     }
//   };

//   const handleSave = async () => {
//     if (!name || !selectedClass || selectedSections.length === 0 || selectedSubjects.length === 0) {
//       Alert.alert("Error", "Please fill all fields.");
//       return;
//     }
//     try {
//       const payload = {
//         name,
//         classId: selectedClass,
//         sectionNames: selectedSections,
//         subjectNames: selectedSubjects,
//       };

//       await axios.post(Add_SUBJECT, payload);
//       Alert.alert("Success", "Subject Group added successfully!");
//       setName("");
//       setSelectedClass(null);
//       setSelectedSections([]);
//       setSelectedSubjects([]);
//     } catch (error) {
//       console.error("Error response:", error.response?.data || error.message);
//       Alert.alert("Error", `Failed to save Subject Group: ${error.response?.data?.message || error.message}`);
//     }
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>Add Subject Group</Text>
//       <TextInput
//         style={styles.input}
//         value={name}
//         onChangeText={setName}
//         placeholder="Enter group name"
//       />
//       <Text style={styles.label}>Select Class *</Text>
//       <DropDownPicker
//         open={classDropdownOpen}
//         value={selectedClass}
//         items={classes.map(cls => ({ label: cls.name, value: cls.id }))}
//         setOpen={setClassDropdownOpen}
//         setValue={setSelectedClass}
//         placeholder="Select a Class"
//         style={styles.dropdown}
//       />
//       <Text style={styles.label}>Sections *</Text>
//       {sections.map(section => (
//         <View key={section.id} style={styles.checkboxContainer}>
//           <Checkbox
//             status={selectedSections.includes(section.name) ? "checked" : "unchecked"}
//             onPress={() =>
//               setSelectedSections(prev =>
//                 prev.includes(section.name)
//                   ? prev.filter(s => s !== section.name)
//                   : [...prev, section.name]
//               )
//             }
//           />
//           <Text>{section.name}</Text>
//         </View>
//       ))}
//       <Text style={styles.label}>Subjects *</Text>
//       {loadingSubjects ? (
//         <Text>Loading subjects...</Text>
//       ) : (
//         <View style={styles.subjectContainer}>
//           {subjects.map(subject => (
//             <View key={subject} style={styles.subjectBox}>
//               <Checkbox
//                 status={selectedSubjects.includes(subject) ? "checked" : "unchecked"}
//                 onPress={() =>
//                   setSelectedSubjects(prev =>
//                     prev.includes(subject)
//                       ? prev.filter(s => s !== subject)
//                       : [...prev, subject]
//                   )
//                 }
//               />
//               <Text>{subject}</Text>
//             </View>
//           ))}
//         </View>
//       )}
//       <TouchableOpacity style={styles.button} onPress={handleSave}>
//         <Text style={styles.buttonText}>Save</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20 },
//   title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
//   input: { borderWidth: 1, padding: 8, marginBottom: 10, borderRadius: 5 },
//   label: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
//   dropdown: { marginBottom: 10, borderWidth: 1, borderRadius: 5 },
//   checkboxContainer: { flexDirection: "row", alignItems: "center", marginVertical: 5 },
//   subjectContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-start" },
//   subjectBox: { flexDirection: "row", alignItems: "center", width: "48%", marginBottom: 5 },
//   button: { backgroundColor: "blue", padding: 10, borderRadius: 5, alignItems: "center", marginTop: 10 },
//   buttonText: { color: "white", fontWeight: "bold" },
// });

// export default SubjectGroups;   



import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Checkbox } from "react-native-paper";
import DropDownPicker from "react-native-dropdown-picker";
import axios from "axios";
import { AuthContext } from '../../Context/authContext'; // Adjust path if necessary

const Add_SUBJECT = "https://api.rademo.in//subjectGroupClassSection/addSubjectgroup";
const CLASS_URL = "https://api.rademo.in//class/class";
const SECTIONS_URL = "https://api.rademo.in//classSections/SectionsByClass";
const SUBJECTS_URL = "https://api.rademo.in//subjects/subject";

const SubjectGroups = () => {
  const [authState] = useContext(AuthContext);
  const session_id = authState?.user?.session_id;

  const [name, setName] = useState("");
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSections, setSelectedSections] = useState([]);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [classDropdownOpen, setClassDropdownOpen] = useState(false);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [loadingSections, setLoadingSections] = useState(false);
  const [loadingSubjects, setLoadingSubjects] = useState(true);

  useEffect(() => {
    loadClasses();
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      loadSectionsByClass(selectedClass);
    }
  }, [selectedClass]);

  const loadClasses = async () => {
    try {
      const response = await fetch(CLASS_URL);
      const data = await response.json();
      setClasses(data.map(cls => ({ id: cls.id, name: cls.Class })));
    } catch (error) {
      Alert.alert("Error", "Failed to load classes");
    } finally {
      setLoadingClasses(false);
    }
  };

  const loadSectionsByClass = async classId => {
    try {
      setLoadingSections(true);
      const response = await fetch(`${SECTIONS_URL}/${classId}`);
      const data = await response.json();
      setSections(data.map(sec => ({ id: sec.id, name: sec.Section })));
    } catch (error) {
      Alert.alert("Error", "Failed to load sections");
    } finally {
      setLoadingSections(false);
    }
  };

  const fetchSubjects = async () => {
    try {
      setLoadingSubjects(true);
      const response = await fetch(SUBJECTS_URL);
      const data = await response.json();
      setSubjects(data.map(subject => ({
        id: subject.id,
        name: subject.SubjectName
      })));
    } catch (error) {
      Alert.alert("Error", "Failed to fetch subjects.");
    } finally {
      setLoadingSubjects(false);
    }
  };
  

  const handleSave = async () => {
    if (!session_id) {
      Alert.alert("Error", "Session ID is not available.");
      return;
    }
  
    const trimmedName = name.trim(); // Trim the name to avoid whitespaces-only submission
  
    if (!trimmedName || !selectedClass || selectedSections.length === 0 || selectedSubjects.length === 0) {
      Alert.alert("Error", "Please fill all required fields.");
      return;
    }
  
    Alert.alert("Session ID", `Your session ID is: ${session_id}`, [
      {
        text: "OK",
        onPress: async () => {
          try {
  const payload = {
  SubjectGroupName: trimmedName,
  classId: selectedClass,
  sectionNames: selectedSections,
  subjectIds: selectedSubjects,
  session_id: session_id,
};

  
            console.log("Payload:", payload);
  
            const response = await axios.post(Add_SUBJECT, payload);
  
            if (response.status === 200) {
              Alert.alert("Success", "Subject Group added successfully!");
              setName("");
              setSelectedClass(null);
              setSelectedSections([]);
              setSelectedSubjects([]);
            } else {
              Alert.alert("Error", `Failed to save Subject Group: ${response.statusText}`);
            }
          } catch (error) {
            console.error("Error response:", error.response?.data || error.message);
            Alert.alert("Error", `Failed to save Subject Group: ${error.response?.data?.message || error.message}`);
          }
        },
      },
    ]);
  };
  
  
  

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add Subject Group</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter group name"
      />

      <Text style={styles.label}>Select Class *</Text>
      <DropDownPicker
        open={classDropdownOpen}
        value={selectedClass}
        items={classes.map(cls => ({ label: cls.name, value: cls.id }))}
        setOpen={setClassDropdownOpen}
        setValue={setSelectedClass}
        placeholder="Select a Class"
        style={styles.dropdown}
      />

      <Text style={styles.label}>Sections *</Text>
      {sections.map(section => (
        <View key={section.id} style={styles.checkboxContainer}>
          <Checkbox
            status={selectedSections.includes(section.name) ? "checked" : "unchecked"}
            onPress={() =>
              setSelectedSections(prev =>
                prev.includes(section.name)
                  ? prev.filter(s => s !== section.name)
                  : [...prev, section.name]
              )
            }
          />
          <Text>{section.name}</Text>
        </View>
      ))}

      <Text style={styles.label}>Subjects *</Text>
      {loadingSubjects ? (
        <Text>Loading subjects...</Text>
      ) : (
        <View style={styles.subjectContainer}>
          {subjects.map(subject => (
  <View key={subject.id} style={styles.subjectBox}>
    <Checkbox
      status={selectedSubjects.includes(subject.id) ? "checked" : "unchecked"}
      onPress={() =>
        setSelectedSubjects(prev =>
          prev.includes(subject.id)
            ? prev.filter(s => s !== subject.id)
            : [...prev, subject.id]
        )
      }
    />
    <Text>{subject.name}</Text>
  </View>
      
))}
</View>
      )}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 8, marginBottom: 10, borderRadius: 5 },
  label: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
  dropdown: { marginBottom: 10, borderWidth: 1, borderRadius: 5 },
  checkboxContainer: { flexDirection: "row", alignItems: "center", marginVertical: 5 },
  subjectContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-start" },
  subjectBox: { flexDirection: "row", alignItems: "center", width: "48%", marginBottom: 5 },
  button: { backgroundColor: "blue", padding: 10, borderRadius: 5, alignItems: "center", marginTop: 10 },
  buttonText: { color: "white", fontWeight: "bold" },
});

export default SubjectGroups;  
