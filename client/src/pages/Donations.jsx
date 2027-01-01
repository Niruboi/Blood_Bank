import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";

function Donations() {
  const [donations, setDonations] = useState([]);
  const token = localStorage.getItem("token");

  const loadDonations = async () => {
    const res = await axios.get(`${API_URL}/api/donation`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setDonations(res.data);
  };

  useEffect(() => {
    loadDonations();
  }, []);

  const approveDonation = async (id) => {
    try {
      await axios.put(
        `${API_URL}/api/donation/approve/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      loadDonations();
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  const rejectDonation = async (id) => {
    try {
      await axios.put(
        `${API_URL}/api/donation/reject/${id}`,
        {},
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      loadDonations();
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div>
      <h1>Donation Requests</h1>

      {donations.length === 0 && (
        <p className="empty-message">No pending donation requests</p>
      )}

      {donations.map((donation) => (
        <div className="info-card" key={donation._id}>
          <p>{donation.donor?.name} - {donation.bloodGroup} - {donation.units} units</p>

          <div className="card-actions">
            <button onClick={() => approveDonation(donation._id)}>Approve</button>
            <button className="reject-btn" onClick={() => rejectDonation(donation._id)}>
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Donations;