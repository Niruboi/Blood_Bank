import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";
import { Link, useNavigate } from "react-router-dom";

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API_URL}/api/auth/register`, form);
      alert("Registered successfully");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-card">
      <p className="back-home"><Link to="/">← Back to Home</Link></p>

      <h1>Register</h1>

      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleRegister}>
        <input name="name" placeholder="Name" onChange={handleChange} required />

        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />

        <div className="password-box">
          <input name="password" type={showPassword ? "text" : "password"} placeholder="Password" minLength={6} onChange={handleChange} required />
          <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "🙈" : "👁"}
          </button>
        </div>

        <select name="role" onChange={handleChange}>
          <option value="user">User</option>
          <option value="donor">Donor</option>
          <option value="hospital">Hospital</option>
          <option value="organization">Organization</option>
        </select>

        <input name="city" placeholder="City" onChange={handleChange} />

        <input name="phone" placeholder="Phone" pattern="[0-9]{10}" title="Enter 10 digit phone number" onChange={handleChange} />

        <button type="submit">Register</button>

        <p className="auth-link">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}

export default Register;