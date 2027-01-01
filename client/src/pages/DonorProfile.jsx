import { useState } from "react";
import axios from "axios";
import API_URL from "../api";
import { useNavigate } from "react-router-dom";

function DonorProfile() {
  const [form, setForm] = useState({
    name: localStorage.getItem("name") || "",
    bloodGroup: "",
    city: "",
    phone: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/donor/add`, form, {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});
      alert("Donor profile saved");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div>
      <h1>Donor Profile</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <select name="bloodGroup" onChange={handleChange} required>
          <option value="">Blood Group</option>
          <option>A+</option><option>A-</option>
          <option>B+</option><option>B-</option>
          <option>AB+</option><option>AB-</option>
          <option>O+</option><option>O-</option>
        </select>
        <input name="city" placeholder="City" onChange={handleChange} required />
        <input name="phone" placeholder="Phone" pattern="[0-9]{10}" title="Enter 10 digit phone number" onChange={handleChange} required />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default DonorProfile;
