import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Register() {
    const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

const handleRegister = async (e) => {

  e.preventDefault();

  try {

    const response = await API.post(
      "/register/",
      {
        name,
        email,
        password
      }
    );

    if(response.data.success){

      alert("Registration Successful");

      navigate("/");

    }else{

      setMessage(
        response.data.message
      );
    }

  } catch {

    setMessage(
      "Registration Failed"
    );
  }
};

  return (
    <div>

      <h2>Register Page</h2>

      <form onSubmit={handleRegister}>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e)=>
            setName(e.target.value)
          }
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>
            setEmail(e.target.value)
          }
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>
            setPassword(e.target.value)
          }
        />

        <br /><br />

        <button type="submit">
          Register
        </button>

      </form>
      <p>

Already have an account?

<Link to="/">
  Login
</Link>

</p>

      <h3>{message}</h3>

    </div>
  );
}

export default Register;