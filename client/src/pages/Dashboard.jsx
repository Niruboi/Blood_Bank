import "./Dashboard.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

function Dashboard() {
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const [available, setAvailableState] = useState(true);

useEffect(() => {
  if (role === "donor") {
    axios.get("http://localhost:5000/api/donor/my-profile", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        if (res.data) setAvailableState(res.data.available);
      })
      .catch(() => {});
  }
}, []);
  
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const toggleAvailable = async (e) => {
  const value = e.target.checked;
  setAvailableState(value);
  try {
    await axios.patch(
      "http://localhost:5000/api/donor/available",
      { available: value },
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
  } catch (err) {
    setAvailableState(!value);
    alert(err.response?.data?.message || "Failed");
  }
};
  
  return (
    <div className="dashboard-page">
      <h1>Welcome {name}</h1>
      <p>Role: {role}</p>

      <Link className="dashboard-card" to="/stock">Blood Stock</Link>
      <Link className="dashboard-card" to="/donors">Search Donors</Link>

      {role === "donor" && (
  <>
    <Link className="dashboard-card" to="/donate">Donate Blood</Link>
    <div className="toggle-row">
      <span>Available for donation</span>
      <label className="switch">
        <input type="checkbox" checked={available} onChange={toggleAvailable} />
        <span className="slider"></span>
      </label>
    </div>
  </>
)}
      {(role === "user" || role === "hospital") && (
        <Link className="dashboard-card" to="/request">Request Blood</Link>
      )}
      {role === "organization" && (
        <>
          <Link className="dashboard-card" to="/update-stock">Update Stock</Link>
          <Link className="dashboard-card" to="/donations">Donation Requests</Link>
          <Link className="dashboard-card" to="/requests">Blood Requests</Link>
        </>
      )}

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
