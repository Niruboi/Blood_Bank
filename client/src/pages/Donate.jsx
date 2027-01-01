import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";

function Donate() {
  const [organizations, setOrganizations] = useState([]);
  const [form, setForm] = useState({ organization: "", bloodGroup: "", units: 1 });

  useEffect(() => {
    axios.get(`${API_URL}/api/auth/organizations`)
      .then((res) => setOrganizations(res.data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      await axios.post(`${API_URL}/api/donation/add`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Donation request sent");
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div>
      <h1>Donate Blood</h1>
      <form onSubmit={handleDonate}>
        <select name="organization" onChange={handleChange} required>
          <option value="">Select Organization</option>
          {organizations.map((org) => (
            <option key={org._id} value={org._id}>{org.name} - {org.city}</option>
          ))}
        </select>
        <select name="bloodGroup" onChange={handleChange} required>
          <option value="">Blood Group</option>
          <option>A+</option><option>A-</option>
          <option>B+</option><option>B-</option>
          <option>AB+</option><option>AB-</option>
          <option>O+</option><option>O-</option>
        </select>
        <input name="units" type="number" min="1" value={form.units} onChange={handleChange} required />
        <button type="submit">Donate</button>
      </form>
    </div>
  );
}

export default Donate;
