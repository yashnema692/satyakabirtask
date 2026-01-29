import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/home");
    } catch (error) {
      alert(error.response.data.message);
    }
  };
  return (
    <div className="container">
      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
      <p>
        Don’t have an account?{" "}
        <Link to="/">Signup</Link>
      </p>
    </div>
  );
}
export default Login;
