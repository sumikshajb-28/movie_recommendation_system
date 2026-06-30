import { useState } from "react";
import API from "../services/api";
import {  useNavigate,Link } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post("/login/", {
        email,
        password,
      });

if(response.data.success){

    localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
    );

    if(response.data.user.role==="superadmin"){

        navigate("/dashboard");

    }else{

        navigate("/dashboard");

    }

}else {

        setMessage("Invalid Email or Password");
      }

    } catch (error) {

      setMessage("Server Error");
    }
  };

  return (

    <div className="container">

      <h2>Login Page</h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Login
        </button>
        <p>

Don't have an account?

<Link to="/register">
  Register
</Link>

</p>

      </form>

      <h3>{message}</h3>

    </div>
  );
}

export default Login;