import { useEffect, useState } from "react";
import axios from "axios";

function History() {
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const headers = {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    };

    axios
      .get("http://localhost:5000/api/donation/history", { headers })
      .then((res) => setDonations(res.data))
      .catch((err) => console.log(err));

    axios
      .get("http://localhost:5000/api/request/history", { headers })
      .then((res) => setRequests(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>History</h1>

      <h2>Donation History</h2>
      {donations.length === 0 && (
        <p className="empty-message">No donation history yet</p>
      )}
      {donations.map((donation) => (
        <div className="info-card" key={donation._id}>
          <h3>
            {donation.donor?.name} - {donation.bloodGroup}
          </h3>
          <p>{donation.units} units</p>
          <p>Status: {donation.status}</p>
        </div>
      ))}

      <h2>Blood Request History</h2>
      {requests.length === 0 && (
        <p className="empty-message">No blood request history yet</p>
      )}
      {requests.map((request) => (
        <div className="info-card" key={request._id}>
          <h3>
            {request.patientName} - {request.bloodGroup}
          </h3>
          <p>
            {request.units} units, {request.city}
          </p>
          <p>Status: {request.status}</p>
        </div>
      ))}
    </div>
  );
}

export default History;
