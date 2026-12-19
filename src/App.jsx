import { useEffect, useState } from 'react'
import axios from 'axios';
import './App.css'


function App() {
  const[students,setStudents] = useState([])
  const[id,setId] = useState('')
  const[name, setName] = useState('')
  const[course,setCourse] = useState('')
  const[isEdit,setIsEdit] = useState(false)
  const[editId, setEditId] = useState('')
  
  console.log(id, name, course)
  
  const BASE_URL = 'https://student-backend-charusat-xpj3.onrender.com/'

  async function fetchAllStudents(){
    const response = await axios.get(`${BASE_URL}/students`)
    const result = response.data
    setStudents(result)
  }

  // useEffect(function, array)
  useEffect(()=>{
    fetchAllStudents()
  },[])

  function saveId(event){
    setId(event.target.value)
  }
  function saveName(event){
    setName(event.target.value)
  }
  function saveCourse(event){
    setCourse(event.target.value)
  }

  async function submitForm(){

    if(isEdit){
      const response = await axios.put(`${BASE_URL}/students/${editId}`, {id: id, name: name, course: course})
      window.alert(response.data.detail)
    }
    else{
      const response = await axios.post(`${BASE_URL}/students`, {id: id, name: name, course: course})
      window.alert(response.data.detail)
    }

  }

  async function editData(s){
    setEditId(s.id)
    setId(s.id)
    setName(s.name)
    setCourse(s.course)
    setIsEdit(true)
  }


  async function deleteData(id){
    setId(id)
    const response = await axios.delete(`http://127.0.0.1:8000/students/${id}`)
    fetchAllStudents()
    window.alert(response.data.detail)
  }

  return (
  <div className = "container"> 
  <h1>Student Management System</h1>

  <form className='student-form'>
    <input type="number" placeholder='ID' onChange={saveId} value = {id}/>
    <input type="text" placeholder='name' onChange={saveName} value = {name}/>
    <input type="text" placeholder='Course' onChange={saveCourse} value = {course}/>
    <button onClick={submitForm}>{ isEdit? 'Update': 'Submit' }</button>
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
        {students.map((s)=>{      //student -> array, s-->object
          return(
            <tr>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td><button className='edit-btn' onClick={() => {editData(s)}}>Edit</button></td>
              <td><button className='delete-btn' onClick={() => {deleteData(s.id)}}>Delete</button></td>
            </tr>
          )

        })}

    </tbody>
  
  </table>
    </div>
)
}
export default App