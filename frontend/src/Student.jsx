import {useState,useEffect} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
function Student(){
       const [students,setStudents]=useState([]);
        const [name,setName]=useState("");
        const [email,setEmail]=useState("");
        const [course,setCourse]=useState("");
        const [age,setAge]=useState("");
        const [edit_id, setEditId] = useState("");
        const navigate=useNavigate()

    
    
      const logout = async () => {
    try {
        await axios.post(
            "http://localhost:5000/logout",
            {},
            { withCredentials: true }
        );

        alert("Logout Successfully");
        navigate("/login");

    } catch (err) {
        alert(err.message);
    }
};
      //get all students
      
      const getstudents=async()=> {
       try{
         const res=await axios.get("http://localhost:5000/student");
        setStudents(res.data);
       }catch(err){
        console.log(err);
       }
    
      };
    
      useEffect(()=>{
        getstudents();
      },[]);
    
      const clearForm=()=>{
        setName("");
        setEmail("");
        setCourse("");
        setAge("");
      };
      const addstudents=async(e)=>{
        e.preventDefault();
        try{
            await axios.post("http://localhost:5000/student/add",{
          name,email,course,age: Number(age)
        });
        alert("Student added done");
        getstudents();
        clearForm();
        }
        catch(err){
          alert(err.message);
        }
      }
    
      const updatestudents=async(e)=>{
        e.preventDefault();
        try{
            await axios.put(`http://localhost:5000/student/update/${edit_id}`,{
          name,email,course,age:Number(age)
        })
        alert("updated done");
        getstudents();
        clearForm();
    
        }
        catch(err){
          alert(err.message);
        }
      }
    
      const deletestudents=async(id)=>{
        await axios.delete(`http://localhost:5000/student/delete/${id}`);
        alert("delted done");
        getstudents();
      }
    
      const editstudents=(s)=>{
        setEditId(s._id),
        setName(s.name),
        setEmail(s.email),
        setCourse(s.course),
        setAge(s.age)
      };

      return(
        <>
            <h1>Student Form</h1>

            

<button onClick={logout}>Logout</button>
    <form onSubmit={edit_id?updatestudents : addstudents}>
      <input placeholder="name"value={name}onChange={(e)=>setName(e.target.value)}/><br/><br/>
      <input placeholder="email"value={email}onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
        <input placeholder="course"value={course}onChange={(e)=>setCourse(e.target.value)}/><br/><br/>
      <input type="number"placeholder="Age"value={age}onChange={(e)=>setAge(e.target.value)}/><br/><br/>

      <button type="submit">{edit_id? "updatestudents" : "addstudents"}</button>

    </form>
    <h2>student list</h2>
    <table className="table">
      <thead>
        <tr>
           <th>Name</th>
          <th>Email</th>
          <th>Course</th>
          <th>Age</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
    <tr key={s._id}>
        <td>{s.name}</td>
        <td>{s.email}</td>
        <td>{s.course}</td>
        <td>{s.age}</td>
        <td>
            <button onClick={() => editstudents(s)}>Edit</button>
            <button onClick={() => deletestudents(s._id)}>Delete</button>
        </td>
    </tr>
))}
      </tbody>

    </table>
</>
    


      )
}
export default Student;