import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";

function MyDonations() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/donation/my`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setDonations(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>My Donations</h1>

      {donations.length === 0 && (
        <p className="empty-message">No donations yet</p>
      )}

      {donations.map((donation) => (
        <div className="info-card" key={donation._id}>
          <h3>
            {donation.bloodGroup} - {donation.units} units
          </h3>
          <p>
            {donation.organization?.name}, {donation.organization?.city}
          </p>
          <p>Status: {donation.status}</p>
        </div>
      ))}
    </div>
  );
}

export default MyDonations;
