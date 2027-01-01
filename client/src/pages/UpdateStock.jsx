import { useState } from "react";
import axios from "axios";
import API_URL from "../api";

function UpdateStock() {
  const [form, setForm] = useState({ bloodGroup: "", units: 0 });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      await axios.post(`${API_URL}/api/stock/update`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Stock updated");
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div>
      <h1>Update Stock</h1>
      <form onSubmit={handleUpdate}>
        <select name="bloodGroup" onChange={handleChange} required>
          <option value="">Blood Group</option>
          <option>A+</option><option>A-</option>
          <option>B+</option><option>B-</option>
          <option>AB+</option><option>AB-</option>
          <option>O+</option><option>O-</option>
        </select>
        <input name="units" type="number" min="0" value={form.units} onChange={handleChange} required />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default UpdateStock;
