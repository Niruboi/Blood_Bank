import "./Dashboard.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

function Dashboard() {
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const [available, setAvailableState] = useState(true);
  const [totalStock, setTotalStock] = useState(0);
  const [donorCount, setDonorCount] = useState(0);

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

  useEffect(() => {
  const headers = {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };
  axios.get("http://localhost:5000/api/stock", { headers })
    .then((res) => {
      const total = res.data.reduce((sum, item) => sum + item.units, 0);
      setTotalStock(total);
    })
    .catch(() => {});

  axios.get("http://localhost:5000/api/donor/search", { headers })
    .then((res) => setDonorCount(res.data.length))
    .catch(() => {});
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

    <div className="stats-row">
    <div className="stat-card">
      <h2>{totalStock}</h2>
      <p>Total Blood Units</p>
  </div>
  <div className="stat-card">
    <h2>{donorCount}</h2>
    <p>Available Donors</p>
  </div>
</div>
      <Link className="dashboard-card" to="/edit-profile">Edit Profile</Link>
      <Link className="dashboard-card" to="/stock">Blood Stock</Link>
      {role !== "donor" && (
  <Link className="dashboard-card" to="/donors">Search Donors</Link>
)}

      {role === "donor" && (
  <>
    <Link className="dashboard-card" to="/donate">Donate Blood</Link>
    <Link className="dashboard-card" to="/my-donations">My Donations</Link>
    <div className="toggle-row">
      <span>Available for donation</span>
      <p>Let other donors and hospitals see your availability</p>
      <label className="switch">
        <input type="checkbox" checked={available} onChange={toggleAvailable} />
        <span className="slider"></span>
      </label>
    </div>
  </>
)}
      {(role === "user" || role === "hospital") && (
        <>
          <Link className="dashboard-card" to="/request">Request Blood</Link>
          <Link className="dashboard-card" to="/my-requests"> My Requests </Link>
        </>
      )}
      
      
      {role === "organization" && (
        <>
          <Link className="dashboard-card" to="/update-stock">Update Stock</Link>
          <Link className="dashboard-card" to="/donations">Donation Requests</Link>
          <Link className="dashboard-card" to="/requests">Blood Requests</Link>
          <Link className="dashboard-card" to="/history">History</Link>
        </>
      )}

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
