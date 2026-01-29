import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const signup = async () => {
    if (!username || !email || !password) {
      alert("Please fill all fields");
      return;
    }
    if (!profilePic) {
      alert("Please select profile image");
      return;
    }
    const formData = new FormData();
    formData.append("username", username);
    formData.append("email", email);
         formData.append("password", password);
    formData.append("profilePic", profilePic);
    await axios.post(
                   "http://localhost:5000/api/auth/signup",
      formData
    );
    alert("Signup successful");
    navigate("/login");
  };
  return (
    <div className="container">
      <h2>Signup</h2>
              <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <input type="file" onChange={e => setProfilePic(e.target.files[0])} />
        <button onClick={signup}>Signup</button>
      <p>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
export default Signup;
