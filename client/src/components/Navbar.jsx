import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="navbar">
      <Link className="navbar-title" to="/dashboard">
        <span className="title-drop"></span>
        <span className="title-text">Blood Bank</span>
      </Link>
      <div className="navbar-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/stock">Stock</Link>
        {role !== "donor" && <Link to="/donors">Donors</Link>}
      </div>
      <div className="navbar-user">
        <span>{name}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;
