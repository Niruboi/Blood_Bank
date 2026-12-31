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
          <a href="#how-it-works">How it Works</a>
          <a href="#about">About</a>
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

      <section className="home-section" id="how-it-works">
        <p className="home-badge">How it Works</p>
        <h2>Simple steps, faster help.</h2>

        <div className="home-steps">
          <div className="home-card">
            <span>1</span>
            <h3>Search</h3>
            <p>Search blood stock or available donors by blood group and city.</p>
          </div>

          <div className="home-card">
            <span>2</span>
            <h3>Request or Donate</h3>
            <p>Patients and hospitals request blood. Donors send donation requests.</p>
          </div>

          <div className="home-card">
            <span>3</span>
            <h3>Organization Approves</h3>
            <p>The blood bank reviews the request and updates the stock.</p>
          </div>
        </div>
      </section>

      <section className="home-section home-about" id="about">
        <p className="home-badge">About</p>
        <h2>One place for donors, hospitals and blood banks.</h2>
        <p>
          Blood Bank helps people find available blood and donors quickly,
          while organizations manage stock and requests in one simple system.
        </p>
        <Link className="home-btn" to="/register">Join Blood Bank</Link>
      </section>
    </div>
  );
}

export default Home;
