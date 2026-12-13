
import { useState } from "react";
import axios from "axios";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const register = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:5000/register",
                {
                    name,
                    email,
                    password
                }
            );

            alert(res.data);

            setName("");
            setEmail("");
            setPassword("");

        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <>
            <h1>Registration Form</h1>

            <form onSubmit={register}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <br /><br />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <br /><br />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <br /><br />

                <button type="submit">Register</button>

            </form>
        </>
    );
}

export default Register;
