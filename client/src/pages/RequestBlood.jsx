import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";

function RequestBlood() {
  const [organizations, setOrganizations] = useState([]);
  const [form, setForm] = useState({
    organization: "",
    patientName: "",
    bloodGroup: "",
    city: "",
    phone: "",
    units: 1,
  });

  useEffect(() => {
    axios.get(`${API_URL}/api/auth/organizations`)
      .then((res) => setOrganizations(res.data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRequest = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      await axios.post(`${API_URL}/api/request/add`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Blood request sent");
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div>
      <h1>Request Blood</h1>
      <form onSubmit={handleRequest}>
        <select name="organization" onChange={handleChange} required>
          <option value="">Select Organization</option>
          {organizations.map((org) => (
            <option key={org._id} value={org._id}>{org.name} - {org.city}</option>
          ))}
        </select>
        <input name="patientName" placeholder="Patient Name" onChange={handleChange} required />
        <select name="bloodGroup" onChange={handleChange} required>
          <option value="">Blood Group</option>
          <option>A+</option><option>A-</option>
          <option>B+</option><option>B-</option>
          <option>AB+</option><option>AB-</option>
          <option>O+</option><option>O-</option>
        </select>
        <input name="city" placeholder="City" onChange={handleChange} required />
        <input name="phone" placeholder="Phone" pattern="[0-9]{10}" title="Enter 10 digit phone number" onChange={handleChange} required />
        <input name="units" type="number" min="1" value={form.units} onChange={handleChange} required />
        <button type="submit">Request</button>
      </form>
    </div>
  );
}

export default RequestBlood;
