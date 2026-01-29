import { useState } from "react";
import axios from "axios";
function Home() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState(storedUser);
  const [newPic, setNewPic] = useState(null);
  const updateProfile = async () => {
    if (!newPic) {
      alert("Please select image");
      return;
    }
    const formData = new FormData();
    formData.append("profilePic", newPic);
    const res = await axios.put(
      `http://localhost:5000/api/user/profile/${user._id}`,
      formData
    );
    setUser(res.data);
    localStorage.setItem("user", JSON.stringify(res.data));
    alert("Profile updated");
  };
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="card">
        <img
          src={`http://localhost:5000/${user.profilePic}`}
          className="profile-img"
        />
        <h3>{user.username}</h3>
        <p>{user.email}</p>
        <input type="file" onChange={e => setNewPic(e.target.files[0])} />
        <button onClick={updateProfile}>Update Profile</button>
      </div>
    </div>
  );
}
export default Home;
