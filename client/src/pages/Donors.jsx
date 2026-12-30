import { useEffect, useState } from "react";
import axios from "axios";

function Donors() {
  const [donors, setDonors] = useState([]);
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");

  const searchDonors = async () => {
    const res = await axios.get("http://localhost:5000/api/donor/search", {
  params: { bloodGroup, city },
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});
    setDonors(res.data);
  };

  useEffect(() => {
    searchDonors();
  }, []);

  return (
    <div>
      <h1>Search Donors</h1>
      <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} required>
        <option value="">All Groups</option>
        <option>A+</option><option>A-</option>
        <option>B+</option><option>B-</option>
        <option>AB+</option><option>AB-</option>
        <option>O+</option><option>O-</option>
      </select>
      <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required />
      <button onClick={searchDonors}>Search</button>
     
      {donors.length === 0 && (
  <p className="empty-message">No available donors found</p>
)}
      {donors.map((donor) => (
        <div key={donor._id}>
          <p>{donor.name} - {donor.bloodGroup}</p>
          <p>{donor.city} - {donor.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default Donors;
