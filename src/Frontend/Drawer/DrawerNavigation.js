                    
import React, { useState } from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Icon from "react-native-vector-icons/FontAwesome";
import { TouchableOpacity, ScrollView } from "react-native";
import { List } from "react-native-paper";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// Import All Screens
import Dashboard from "../../DrawerScreens/Dashboard/Dashbaord";
import HomeScreen from "../Home/HomeScreen";
import ProfileScreen from "../../DrawerScreens/ProfileScreen/ProfileScreen";
import MultiBranch from "../../DrawerScreens/MultiBranch/MultiBranch";
import OnlineExam from "../../DrawerScreens/OnlineExam/OnlineExamination";
import StudentInformation from "../../DrawerScreens/StudentInformation/StudentInformation";
import HomeWork from "../HomeWork/HomeWork";
import Examinations from "../Examinations/Examinations";
import StudentCategories from "../../DrawerScreens/StudentInformation/StudentCategories";
import StudentDetails from "../../DrawerScreens/StudentInformation/StudentDetails";
import StudentHouse from "../../DrawerScreens/StudentInformation/StudentHouse";
import DisabledStudents from "../../DrawerScreens/StudentInformation/DisabledStudent";
import DisableReason from "../../DrawerScreens/StudentInformation/DisableReason";
import MultiClassStudent from "../../DrawerScreens/StudentInformation/MultiClassStudent";
import StudentAdmission from "../../DrawerScreens/StudentInformation/StudentAdmission";
import BulkDeleteScreen from "../../DrawerScreens/StudentInformation/Bulkdelete";
import CollectFees from "../../DrawerScreens/CollectFees/CollectFees";
import Income from "../../DrawerScreens/Income/Income";
import Expenses from "../../DrawerScreens/Expenses/Expenses";
import HumanResource from "../../DrawerScreens/HumanResource/HumanResource";
import Communicate from "../../DrawerScreens/Comunicate/Communicate";
import DownloadCenter from "../../DrawerScreens/DownloadCenter/DownloadCenter";
import Attendance from "../../DrawerScreens/Attendance/Attendance";
import Library from "../../DrawerScreens/Library/Library";
import AddIncome from "../../DrawerScreens/Income/AddIncome";
import SearchIncome from "../../DrawerScreens/Income/SearchIncome";
import IncomeHead from "../../DrawerScreens/Income/IncomeHead";
import FrontOffice from "../../DrawerScreens/FrontOffice/FrontOffice";
import FeesCollection from "../../DrawerScreens/FeesCollection/FeesCollection";
import LessonPlan from "../../DrawerScreens/LessonPlan/LessonPlan";
import Inventory from "../../DrawerScreens/Inventory/Inventory";
import Transport from "../../DrawerScreens/Transport/Transport";
import Hostel from "../../DrawerScreens/Hostel/Hostel";
import Certificate from "../../DrawerScreens/Certificate/Certificate";
import Alumni from "../../DrawerScreens/Alumni/Alumni";
import Reports from "../../DrawerScreens/Reports/Reports";
import ApproveLeave from "../../DrawerScreens/Attendance/ApproveLeave";
import AttendanceByDate from "../../DrawerScreens/Attendance/AttendanceByDate";
import StudentAttendance from "../../DrawerScreens/Attendance/StudentAttendance";
import Assignments from "../../DrawerScreens/DownloadCenter/Assignments";
import StudyMaterial from "../../DrawerScreens/DownloadCenter/StudyMaterial";
import AttendancebyDate from "../../DrawerScreens/Attendance/Attendance";
import AdmissionEnquiry from "../../DrawerScreens/FrontOffice/AdmissionEnquiry";
import VisitorBook from "../../DrawerScreens/FrontOffice/VisitorBook";
import PhoneCallLog from "../../DrawerScreens/FrontOffice/PhoneCallLog";
import PostalDispatch from "../../DrawerScreens/FrontOffice/PostalDispatch";
import PostalReceive from "../../DrawerScreens/FrontOffice/PostalReceive";
import Complain from "../../DrawerScreens/FrontOffice/Complain";                                                                                                                                                                                                                                                
import SetupFrontOffice from "../../DrawerScreens/FrontOffice/SetupFrontOffice";
import AddItemStock from "../../DrawerScreens/Inventory/AddItemStock";
import ItemCategory from "../../DrawerScreens/Inventory/ItemCategory";
import ItemStore from "../../DrawerScreens/Inventory/ItemStore";
import ItemSupplier from "../../DrawerScreens/Inventory/ItemSupplier";
import Issueitem from "../../DrawerScreens/Inventory/IssueItem";
import AddItem from "../../DrawerScreens/Inventory/AddItem";
import QuestionBankScreen from "../../DrawerScreens/OnlineExam/QuestionBank";
import Routes from "../../DrawerScreens/Transport/Routes";
import Vehicles from "../../DrawerScreens/Transport/Vehicles";
import AssignVehicles from "../../DrawerScreens/Transport/AssignVehicles";
import Academics from "../../DrawerScreens/Academics/Academics";
import ClassTimetable from "../../DrawerScreens/Academics/ClassTimeTable";
import TeachersTimetable from "../../DrawerScreens/Academics/TeachersTimetable";
import SubjectGroups from "../../DrawerScreens/Academics/SubjectGroups";
import AssignClassTeacherScreen from "../../DrawerScreens/Academics/AssignClassTeacher";
import Subjects from "../../DrawerScreens/Academics/Suubjects";
import UploadContentScreen from "../../DrawerScreens/DownloadCenter/UploadContentScreen";



// import ClassSectionSelector from "../../DrawerScreens/Attendance/ClassSectionSelector";




const Drawer = createDrawerNavigator(); 

// 🔔 Notification Button in Header
const NotificationButton = ({ navigation }) => (
  <TouchableOpacity onPress={() => navigation.navigate("Notifications")} style={{ marginRight: 15 }}>
    <Icon name="bell" size={24} color="#fff" />
  </TouchableOpacity>
);

// 📜 Custom Drawer Content
const CustomDrawerContent = ({ navigation }) => {
  const [studentInfoExpanded, setStudentInfoExpanded] = useState(false);
  const [onlineCourseExpanded, setOnlineCourseExpanded] = useState(false);
  const [IncomeExpanded, setIncomeExpanded]= useState(false);
  const[InventoryExpanded, setInventoryExpanded]=useState(false);
  const[FrontOfficeExpanded, setFrontOfficeExpanded]=useState(false);
  const[AttendanceExpanded, setAttendanceExpanded]=useState(false);
  const[DownloadCenterExpanded, setDownloadCenterExpanded]=useState(false);
  const[AcademicsExpanded, setAcademicsExpanded]=useState(false);
  const[TransportExpanded, setTransportExpanded]=useState(false);

  return (
    <ScrollView style={{ flex: 1, padding: 10, backgroundColor: "#f4f4f4" }}>
      <List.Section>
  {/* Dashboard */}
  <List.Item
    title="Dashboard"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <Icon name="tachometer" size={24} color="black" />}
    onPress={() => navigation.navigate("Dashboard")}
  />

  {/* Profile */}
  <List.Item
    title="Profile"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <MaterialCommunityIcons name="account" size={24} color="orange" />}
    onPress={() => navigation.navigate("ProfileScreen")}
  />

  {/* Student Information Dropdown */}
  <List.Accordion
    title="Student Information"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <Icon name="id-badge" size={24} color="black" />}
    expanded={studentInfoExpanded}
    onPress={() => setStudentInfoExpanded(!studentInfoExpanded)}  
  >
    {[
      { title: "Bulk Delete", icon: "delete" },
      { title: "Disable Reason", icon: "alert-circle-outline" },
      { title: "Student Categories", icon: "account-group-outline" },
      { title: "Student Details", icon: "account-details" },
      { title: "Student House", icon: "home-account" },
      { title: "Student Admission", icon: "account-plus-outline" },
      { title: "Multi Class Student", icon: "account-multiple" },
    ].map((item, index) => (
      <List.Item
        key={index}
        title={item.title}
        titleStyle={{ color: "#007AFF" }}
        style={{ backgroundColor: "#E3F2FD" }}
        left={() => <MaterialCommunityIcons name={item.icon} size={24} color="#007AFF" />}
        onPress={() => navigation.navigate(item.title.replace(/\s+/g, ""))}
      />
    ))}
  </List.Accordion>

  {/* Online Exam Dropdown */}
  <List.Accordion
    title="Online Exam"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <Icon name="laptop" size={24} color="black" />}
    expanded={onlineCourseExpanded}
    onPress={() => setOnlineCourseExpanded(!onlineCourseExpanded)}
  >
    <List.Item
      title="Online Examination"
      titleStyle={{ color: "#007AFF" }}
      style={{ backgroundColor: "#E3F2FD" }}
      left={() => <MaterialCommunityIcons name="clipboard-text" size={24} color="black" />}
      onPress={() => navigation.navigate("OnlineExam")}

    />
        <List.Item
      title="Question Bank"
      titleStyle={{ color: "#007AFF" }}
      style={{ backgroundColor: "#E3F2FD" }}
      left={() => <MaterialCommunityIcons name="clipboard-text" size={24} color="black" />}
      onPress={() => navigation.navigate("QuestionBank")}
      />

  </List.Accordion>

  {/* Income Dropdown */}
  <List.Accordion
    title="Income"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <MaterialCommunityIcons name="currency-usd" size={24} color="black" />}
    expanded={IncomeExpanded}
    onPress={() => setIncomeExpanded(!IncomeExpanded)}
  >
    {[  
      { title: "Add Income", icon: "cash-plus", color: "#007AFF", bg: "#E3F2FD" },
      { title: "Search Income", icon: "magnify", color: "#D32F2F", bg: "#FFEBEE" },
      { title: "Income Head", icon: "currency-usd", color: "#388E3C", bg: "#E8F5E9" },
    ].map((item, index) => (
      <List.Item
        key={index}
        title={item.title}
        titleStyle={{ color: item.color }}
        style={{ backgroundColor: item.bg }}
        left={() => <MaterialCommunityIcons name={item.icon} size={24} color={item.color} />}
        onPress={() => navigation.navigate(item.title.replace(/\s+/g, ""))}
      />
    ))}
  </List.Accordion>
  <List.Accordion
    title="Inventory"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <MaterialCommunityIcons name="warehouse" size={24} color="orange" />}
    expanded={InventoryExpanded}
    onPress={() => setInventoryExpanded(!InventoryExpanded)}
  >
    {[
      { title: "Issue Item", icon: "archive-arrow-down-outline" },
      { title: "Add Item Stock", icon: "plus-box-outline" },
      { title: "Add Item ", icon: "package-variant-plus" },
      { title: " Item Category", icon: "format-list-bulleted-type" },
      { title: "Item Store ", icon: "storefront-outline" },
      { title: " Item Supplier", icon: "truck-fast" },
    
    ].map((item, index) => (
      <List.Item
        key={index}
        title={item.title}
        titleStyle={{ color: "#007AFF" }}
        style={{ backgroundColor: "#E3F2FD" }}
        left={() => <MaterialCommunityIcons name={item.icon} size={24} color="#007AFF" />}
        onPress={() => navigation.navigate(item.title.replace(/\s+/g, ""))}
      />
    ))}
    </List.Accordion>
      <List.Accordion
    title="Attendance"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <MaterialCommunityIcons name="clipboard-check-outline" size={24} color="Green" />}
    expanded={AttendanceExpanded}
    onPress={() => setAttendanceExpanded(!AttendanceExpanded)}
  >
    {[
      { title: "Student Attendance", icon:"check-circle" , color: "#007AFF"},
      { title: "Attendance by Date", icon:"calendar-outline" , color: "#007AFF" },
      { title: "Approve Leave", icon: "checkbox-outline", color: "#007AFF" },
    
    ].map((item, index) => (
      <List.Item
        key={index}
        title={item.title}
        titleStyle={{ color: item.color }}
        style={{ backgroundColor: item.bg }}
        left={() => <MaterialCommunityIcons name={item.icon} size={24} color={item.color} />}
        onPress={() => navigation.navigate(item.title.replace(/\s+/g, ""))}
      />
    ))}
  </List.Accordion>
  <List.Accordion
    title="Front Office"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <MaterialCommunityIcons name="office-building" size={24} color="blue" />}
    expanded={FrontOfficeExpanded}
    onPress={() => setFrontOfficeExpanded(!FrontOfficeExpanded)}
  >
    {[
      { title: "Admission Enquiry", icon: "account-question-outline" },
      { title: "Visitor Book", icon: "book-account-outline" },
      { title: "Phone Call Log", icon: "phone-log" },
      { title: "Postal Dispatch", icon: "email-send-outline" },
      { title: "Postal Receive", icon: "email-receive-outline" },
      { title: "Complain", icon: "message-alert-outline" },
      {title:"Setup Front Office", icon:"office-building-cog-outline"}
    
    ].map((item, index) => (
      <List.Item
        key={index}
        title={item.title}
        titleStyle={{ color: "#007AFF" }}
        style={{ backgroundColor: "#E3F2FD" }}
        left={() => <MaterialCommunityIcons name={item.icon} size={24} color="#007AFF" />}
        onPress={() => navigation.navigate(item.title.replace(/\s+/g, ""))}
      />
    ))}
  </List.Accordion>
  <List.Accordion
    title="Academics"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <MaterialCommunityIcons name="school" size={24} color="blue" />}
    expanded={AcademicsExpanded}
    onPress={() => setAcademicsExpanded(!AcademicsExpanded)}
  >
    {[
      { title: "Class Time Table", icon: "calendar-clock" },
      { title: "Teachers Timetable", icon: "account-clock" },
      { title: "Assign Class Teacher", icon: "account-plus" },
      { title: "Promote Students", icon: "account-arrow-up" },
      { title: "Subject Groups", icon: "folder-multiple" },
      { title: "Subjects", icon: "book-open-page-variant" },
     

    
    ].map((item, index) => (
      <List.Item
        key={index}
        title={item.title}
        titleStyle={{ color: "#007AFF" }}
        style={{ backgroundColor: "#E3F2FD" }}
        left={() => <MaterialCommunityIcons name={item.icon} size={24} color="#007AFF" />}
        onPress={() => navigation.navigate(item.title.replace(/\s+/g, ""))}
      />
    ))}
  </List.Accordion>
  
      <List.Accordion
    title="Transport"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <MaterialCommunityIcons name= "bus" size={24} color="Green" />}
    expanded={TransportExpanded}
    onPress={() => setTransportExpanded(!TransportExpanded)}
  >
    {[
     { title: "Routes", icon: "map-marker-path", color: "#007AFF" },
     { title: "Vehicles", icon: "bus-side", color: "#007AFF" },
     { title: "Assign Vehicles", icon: "account-switch", color: "#007AFF" },
    
    ].map((item, index) => (
      <List.Item
        key={index}
        title={item.title}
        titleStyle={{ color: item.color }}
        style={{ backgroundColor: item.bg }}
        left={() => <MaterialCommunityIcons name={item.icon} size={24} color={item.color} />}
        onPress={() => navigation.navigate(item.title.replace(/\s+/g, ""))}
      />
    ))}
    </List.Accordion>

  {/* Main Screens */}
  {[

    { title: "Fees Collection", icon: "cash", color: "green" },
    { title: "Examinations", icon: "book-open-variant", color: "red" },
    { title: "Lesson Plan", icon: "clipboard-text", color: "purple" },
    { title: "Inventory", icon: "warehouse", color: "orange" },
    { title: "Hostel", icon: "bed", color: "brown" },
    { title: "Certificate", icon: "certificate", color: "gold" },
    { title: "Alumni", icon: "account-group", color: "teal" },
    { title: "Reports", icon: "file-chart", color: "blue" },
    { title: "Expenses", icon: "cash-minus", color: "orange" },
    { title: "Library", icon: "bookshelf", color: "red" },
    { title: "Human Resource", icon: "account-group", color: "#007AFF" },
    { title: "Communicate", icon: "message-text", color: "#007AFF" },
   
  ].map((item, index) => (
    <List.Item
      key={index}
      title={item.title}
      titleStyle={{ fontWeight: "bold" }}
      left={() => <MaterialCommunityIcons name={item.icon} size={24} color={item.color} />}
      onPress={() => navigation.navigate(item.title.replace(/\s+/g, ""))}
    />
  ))}
          <List.Accordion
    title="Download Center"
    titleStyle={{ fontWeight: "bold" }}
    left={() => <MaterialCommunityIcons name="upload" size={24} color="#007AFF" />}
    expanded={DownloadCenterExpanded}
    onPress={() => setDownloadCenterExpanded(!DownloadCenterExpanded)}
  >
    {[
      { title: "UploadContentScreen", icon:"cloud-upload" , color: "#007AFF"},
      { title: "Assignments", icon:"file-document-edit" , color: "#007AFF" },
      { title: "StudyMaterial", icon: "book-open-page-variant", color: "#007AFF" },
    ].map((item, index) => (
      <List.Item
        key={index}
        title={item.title}
        titleStyle={{ color: item.color }}
        style={{ backgroundColor: item.bg }}
        left={() => <MaterialCommunityIcons name={item.icon} size={24} color={item.color} />}
        onPress={() => navigation.navigate(item.title.replace(/\s+/g, ""))}
      />
    ))}
 
     </List.Accordion>

</List.Section>

    </ScrollView>
  );
};

// 🎯 Main Drawer Navigation
const DrawerNavigation = () => (
  <Drawer.Navigator
    drawerContent={(props) => <CustomDrawerContent {...props} />}
    screenOptions={({ navigation }) => ({
      headerStyle: { backgroundColor: "#007AFF" },
      headerTintColor: "#fff",
      headerRight: () => <NotificationButton navigation={navigation} />,
      drawerStyle: { backgroundColor: "#f4f4f4", width: 280 },
    })}
  >
    <Drawer.Screen name="Dashboard" component={Dashboard}/>
    <Drawer.Screen name="Home" component={HomeScreen}/>
    <Drawer.Screen name="ProfileScreen" component={ProfileScreen}/>
    <Drawer.Screen name="MultiBranch" component={MultiBranch}/>
    <Drawer.Screen name="OnlineExam" component={OnlineExam}/>
    <Drawer.Screen name="StudentInformation" component={StudentInformation}/>
    <Drawer.Screen name="HomeWork" component={HomeWork}/>
    <Drawer.Screen name="Academics" component={Academics}/>
    <Drawer.Screen name="StudentCategories" component={StudentCategories}/>
    <Drawer.Screen name="StudentDetails" component={StudentDetails}/>
    <Drawer.Screen name="StudentHouse" component={StudentHouse}/>
    <Drawer.Screen name="DisabledStudent" component={DisabledStudents} />
    <Drawer.Screen name="DisableReason" component={DisableReason}/>
    <Drawer.Screen name="MultiClassStudent" component={MultiClassStudent}/>
    <Drawer.Screen name="StudentAdmission" component={StudentAdmission}/>
    <Drawer.Screen name="BulkDelete" component={BulkDeleteScreen}/>
    <Drawer.Screen name="CollectFees" component={CollectFees}/>
    <Drawer.Screen name="Income" component={Income}/>
    <Drawer.Screen name="Expenses" component={Expenses}/>
    <Drawer.Screen name="Attendance" component={Attendance}/>
    <Drawer.Screen name="Library" component={Library}/>
    <Drawer.Screen name="HumanResource" component={HumanResource}/>
    <Drawer.Screen name="Communicate" component={Communicate}/>
    <Drawer.Screen name="DownloadCenter" component={DownloadCenter}/>
    <Drawer.Screen name="AddIncome" component={AddIncome}/>
    <Drawer.Screen name="SearchIncome" component={SearchIncome}/>
    <Drawer.Screen name="IncomeHead" component={IncomeHead}/>
    <Drawer.Screen name="FrontOffice" component={FrontOffice}/>
    <Drawer.Screen name="FeesCollection" component={FeesCollection}/>
    <Drawer.Screen name="Examinations" component={Examinations}/>
    <Drawer.Screen name="LessonPlan" component={LessonPlan}/>
    <Drawer.Screen name="Inventory" component={Inventory}/>
    <Drawer.Screen name="Transport" component={Transport}/>
    <Drawer.Screen name="Hostel" component={Hostel}/>
    <Drawer.Screen name="Certificate" component={Certificate}/>
    <Drawer.Screen name="Alumni" component={Alumni}/>
    <Drawer.Screen name="Reports" component={Reports}/>
    <Drawer.Screen name="StudentAttendance" component={StudentAttendance}/>
    <Drawer.Screen name="ApproveLeave" component={ApproveLeave}/>
    <Drawer.Screen name="AttendancebyDate" component={AttendancebyDate}/>
    <Drawer.Screen name="UploadContentScreen" component ={UploadContentScreen}/>
    <Drawer.Screen name="Assignments" component={Assignments}/>
    <Drawer.Screen name="StudyMaterial" component={StudyMaterial}/>
    <Drawer.Screen name="AdmissionEnquiry" component={AdmissionEnquiry}/>
    <Drawer.Screen name="VisitorBook" component={VisitorBook}/>
    <Drawer.Screen name="PhoneCallLog" component={PhoneCallLog}/>
    <Drawer.Screen name="PostalDispatch" component={PostalDispatch}/>
    <Drawer.Screen name="PostalReceive" component={PostalReceive}/>
    <Drawer.Screen name="Complain" component={Complain}/>
    <Drawer.Screen name="SetupFrontOffice" component={SetupFrontOffice}/>
    <Drawer.Screen name="AddItem" component={AddItem}/>
    <Drawer.Screen name="AddItemStock" component={AddItemStock}/>
    <Drawer.Screen name="IssueItem" component={Issueitem}/>
    <Drawer.Screen name="ItemCategory" component={ItemCategory}/>
    <Drawer.Screen name="ItemStore" component={ItemStore}/>
    <Drawer.Screen name="ItemSupplier" component={ItemSupplier}/>
    <Drawer.Screen name="AssignClassTeacher" component={AssignClassTeacherScreen}/>
    <Drawer.Screen name="SubjectGroups" component={SubjectGroups}/>
    <Drawer.Screen name="TeachersTimetable" component={TeachersTimetable}/>
    <Drawer.Screen name="ClassTimeTable" component={ClassTimetable}/> 
    <Drawer.Screen name="Subjects" component={Subjects}/>
    <Drawer.Screen name="QuestionBank" component={QuestionBankScreen}/>
    <Drawer.Screen name="Routes" component={Routes}/>
    <Drawer.Screen name="Vehicles" component={Vehicles}/>
    <Drawer.Screen name="AssignVehicles" component={AssignVehicles}/>


    
</Drawer.Navigator>
);
  
export default DrawerNavigation;         



