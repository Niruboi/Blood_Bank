import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    city: "",
    phone: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registered successfully");
      navigate("/login");
    } 
    catch (err) {
        setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-card">
      <h1>Register</h1>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleRegister}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type={showPassword ? "text" : "password"} placeholder="Password" minLength={6} onChange={handleChange} required />
        <button type="button" className="reject-btn" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide Password" : "Show Password"}</button>
        <select name="role" onChange={handleChange}>
          <option value="user">User</option>
          <option value="donor">Donor</option>
          <option value="hospital">Hospital</option>
          <option value="organization">Organization</option>
        </select>
        <input name="city" placeholder="City" onChange={handleChange} />
        <input name="phone" placeholder="Phone" pattern="[0-9]{10}" title="Enter 10 digit phone number" onChange={handleChange} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
