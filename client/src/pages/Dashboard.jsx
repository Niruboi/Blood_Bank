import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div>
      <h1>Welcome {name}</h1>
      <p>Role: {role}</p>

      <Link to="/stock">Blood Stock</Link>
      <Link to="/donors">Search Donors</Link>

      {role === "donor" && <Link to="/donate">Donate Blood</Link>}
      {(role === "user" || role === "hospital") && (
        <Link to="/request">Request Blood</Link>
      )}
      {role === "organization" && (
        <>
          <Link to="/update-stock">Update Stock</Link>
          <Link to="/donations">Donation Requests</Link>
          <Link to="/requests">Blood Requests</Link>
        </>
      )}

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
