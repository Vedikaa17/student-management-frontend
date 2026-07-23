import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App(){
  const BASE_URL = "https://student-management-s5yz.onrender.com"
  const [students, setStudents] = useState([]) //here students is state which is called variable
  const [id, setID] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [update, setUpdate] = useState(false)

  async function getStudents(){
    const response = await axios.get(BASE_URL + '/students')
    setStudents(response.data)
  }

  useEffect(() => {
    getStudents()
  },[]) 

function handleID(){
  setID(event.target.value) 
}
function handleName(){
  setName(event.target.value) 
}
function handleCourse(){
  setCourse(event.target.value) 
}

async function sendData(){
    course: course
  if(update == false){      // call post method
    const response = await axios.post(BASE_URL + '/students', {
    id: id,
    name: name,
  })
  alert(response.data.message)
} else{   // call put method
  await axios.put(BASE_URL + "/students/" + id, {
    id: id,
    name: name,
    course: course
  })
  alert(response.data.message)
}
}

function editStudent(student){
  setID(student.id)
  setName(student.name)
  setCourse(student.course)
  setUpdate(true)
}

async function deleteStudent(id){
  const response = await axios.delete(BASE_URL + '/students/' +id)
  alert(response.data.message)
  getStudents()
}




  return(
    <div className='container'>
      <h1>Student Management System</h1>

      <form className='student-form'>
        <input type= 'number' placeholder='Student ID' onChange={handleID} value={id}/>
        <input type= 'text' placeholder='Student Name' onChange={handleName} value={name} />
        <input type= 'text' placeholder='Student Course' onChange={handleCourse} value={course} />
        <button onClick={sendData}>{ update ? "Update": "Submit"}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
          <tbody>
            { students.map((student) => {
              return(
                <tr key ={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  <td><button className='edit-btn' onClick={() => {editStudent(student)}}>Edit</button></td>
                  <td><button className='delete-btn' onClick={() => {deleteStudent(student.id)}}>Delete</button></td>
                  
                </tr>

              ) 
            })}  

          </tbody>
      </table>
    </div>
  )
}

export default App