import { useState } from "react";
import axios from "axios";
import API_URL from "../api";
import "./Donors.css";

function Donors() {
  const [donors, setDonors] = useState([]);
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const searchDonors = async () => {
    setLoading(true);

    const res = await axios.get(`${API_URL}/api/donor/search`, {
      params: { bloodGroup, city },
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    setDonors(res.data);
    setLoading(false);
    setSearched(true);
  };

  return (
    <div className="donors-page">
      <h1>Search Donors</h1>

      <div className="donor-search">
        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          required
        >
          <option value="">All Groups</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>AB+</option>
          <option>AB-</option>
          <option>O+</option>
          <option>O-</option>
        </select>

        <input
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />

        <button onClick={searchDonors}>Search</button>
      </div>

      {loading && (
        <p className="empty-message">Searching donors...</p>
      )}

      {!searched && (
        <p className="empty-message">
          Select blood group and search donors
        </p>
      )}

      {searched && donors.length === 0 && (
        <p className="empty-message">No available donors found</p>
      )}

      {searched &&
        donors.map((donor) => (
          <div className="donor-card" key={donor._id}>
            <div className="donor-info">
              <h3>{donor.name}</h3>
              <p>
                {donor.city} - {donor.phone}
              </p>
            </div>

            <span className="donor-group">{donor.bloodGroup}</span>
          </div>
        ))}
    </div>
  );
}

export default Donors;