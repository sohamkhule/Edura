// Define the Base URL (Change only this if the backend URL changes)
const BASE_URL = 'https://api.rademo.in/';

// Define API Endpoints
const API_ENDPOINTS = {
   CLASS_URL :`${BASE_URL}/class/class`,
   SECTIONS_BY_CLASS_URL:`${BASE_URL}/classSections/SectionsByClass`,
   API_URL: `${BASE_URL}/studenthouse`,
  DISABLE_REASON: `${BASE_URL}/disablereason`,
  STUDENT_CATEGORIES: `${BASE_URL}/category`,
  STUDENTS_URL_BASE: `${BASE_URL}/student/getAllByActiveSessionClassSection`,  
  DELETE_STUDENT_URL:`${BASE_URL}/student/:id`,
  Add_Student_URL:`${BASE_URL}/student/addstudent`,
  LOGIN: `${BASE_URL}staff/Stafflogin`,
  SUBJECT_GROUP_URL:`${BASE_URL}/subjectGroupClassSection/AllSubjectGroup/session_id`,
  
};

// Export the endpoints
export default API_ENDPOINTS; 



