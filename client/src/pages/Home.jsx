import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <nav className="home-nav">
        <div className="home-logo">Blood Bank</div>

        <div className="home-menu">
          <Link to="/stock">Find Blood</Link>
          <Link to="/donors">Donors</Link>
          <Link to="/stock">Blood Banks</Link>
          <a href="#features">How it Works</a>
          <a href="#features">About</a>
        </div>

        <div className="home-nav-links">
          <Link to="/login">Login</Link>
          <Link className="home-nav-btn" to="/register">Get Started</Link>
        </div>
      </nav>

      <section className="home-hero">
        <p className="home-badge">Donate Blood • Save Lives</p>
        <h1>
          Every drop can
          <br />
          save a <span>life.</span>
        </h1>
        <p className="home-subtitle">
          Find blood stock, search available donors, and request blood from
          nearby organizations — fast, simple and reliable.
        </p>
        <div className="home-actions">
          <Link className="home-btn" to="/register">Get Started</Link>
          <Link className="home-btn home-btn-ghost" to="/login">Login</Link>
        </div>
      </section>

      <section className="home-features" id="features">
        <div className="home-card">
          <span>01</span>
          <h3>Patients & Hospitals</h3>
          <p>Search live blood stock and send requests to organizations.</p>
          <Link to="/request">Request Blood →</Link>
        </div>

        <div className="home-card">
          <span>02</span>
          <h3>Donors</h3>
          <p>Create your profile, stay available, and donate when needed.</p>
          <Link to="/register">Become a Donor →</Link>
        </div>

        <div className="home-card">
          <span>03</span>
          <h3>Blood Banks</h3>
          <p>Manage stock and approve donation and blood requests.</p>
          <Link to="/stock">Explore Blood Banks →</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;