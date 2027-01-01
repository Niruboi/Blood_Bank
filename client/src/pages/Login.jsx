import { useState } from "react";
import axios from "axios";
import API_URL from "../api";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "donor") {
        const profileRes = await axios.get(
          `${API_URL}/api/donor/my-profile`,
          {
            headers: { Authorization: `Bearer ${res.data.token}` },
          }
        );

        if (profileRes.data) {
          navigate("/dashboard");
        } else {
          navigate("/donor-profile");
        }
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-card">
      <p className="back-home"><Link to="/">← Back to Home</Link></p>

      <h1>Login</h1>

      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <div className="password-box">
          <input type={showPassword ? "text" : "password"} placeholder="Password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "🙈" : "👁"}
          </button>
        </div>

        <p className="auth-link"><Link to="/forgot-password">Forgot Password?</Link></p>

        <button type="submit">Login</button>

        <p className="auth-link">New user? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}

export default Login;
