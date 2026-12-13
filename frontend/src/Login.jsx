import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function Login(){
    const [email,setEmail]=useState("");
    const [password, setPassword] = useState("");
    const navigate=useNavigate();

    const login=async(e)=>{
        e.preventDefault();
        try{
            var res=await axios.post("http://localhost:5000/login",
                {
                    email,password
                },{
                    withCredrntials:true
                }
            );
            if (res.data === "Login Successfully") {
                alert("Login Successfully");
                navigate("/Student");
            } else {
                alert("Invalid email and password");
            }
        }
        catch(err){
        alert(err.message);
    }
    }
    return(
        <>

        <h1>Login Form</h1>
        <form onSubmit={login}>
            <input type="email" value={email} placeholder="email" onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
<input
    type="password"
    placeholder="Enter Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
/>            <button type="submit">Login</button>
        </form>
        </>
    )
}
export default Login;