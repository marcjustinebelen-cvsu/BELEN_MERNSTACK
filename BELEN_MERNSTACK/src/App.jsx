import StudentCard from "./Components/studentcard.jsx";
import './App.css';
function App(){
  return (
    <div className="min-h-screen bg pink pink-50 p-8 flex item-center justify-center">
      
      <StudentCard 
      name = "Josh Tambol" 
      age = {55} 
      studnum = "123456"
      gender = "Male"
      course = "BSIT" 
      section = "3-3"
      />
    
    </div>
  )
}
export default App;
