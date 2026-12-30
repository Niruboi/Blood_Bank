import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <h1>Blood Bank</h1>
      <p className="home-subtitle">
        Find blood stock, search available donors, and request blood from
        nearby organizations.
      </p>

      <div className="home-actions">
        <Link className="home-btn" to="/login">
          Login
        </Link>
        <Link className="home-btn home-btn-outline" to="/register">
          Register
        </Link>
      </div>

      <div className="home-features">
        <div className="home-card">
          <h3>For Patients & Hospitals</h3>
          <p>Search blood stock and send a blood request to an organization.</p>
        </div>

        <div className="home-card">
          <h3>For Donors</h3>
          <p>Create your donor profile and donate blood when needed.</p>
        </div>

        <div className="home-card">
          <h3>For Blood Banks</h3>
          <p>Manage blood stock and approve donation and blood requests.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
