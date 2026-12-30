import { useEffect, useState } from "react";
import axios from "axios";

function Requests() {
  const [requests, setRequests] = useState([]);
  const token = localStorage.getItem("token");

  const loadRequests = async () => {
    const res = await axios.get("http://localhost:5000/api/request", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setRequests(res.data);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const approve = async (id) => {
    await axios.put(`http://localhost:5000/api/request/approve/${id}`, {}, {
      headers: { Authorization: `Bearer ${token}` },
    });
    loadRequests();
  };

  const rejectRequest = async (id) => {
  try {
    await axios.put(
      `http://localhost:5000/api/request/reject/${id}`,
      {},
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    loadRequests();
  } catch (err) {
    alert(err.response?.data?.message || "Failed");
  }
};
  
  return (
    <div>
      <h1>Blood Requests</h1>
      {requests.length === 0 && (
  <p className="empty-message">No pending blood requests</p>
)}
      {requests.map((request) => (
        <div className="info-card" key={request._id}>
          <p>{request.patientName} - {request.bloodGroup} - {request.units} units</p>
          <p>{request.city} - {request.phone}</p>
          <div className="card-actions">
            <button onClick={() => approveRequest(request._id)}>Approve</button>
            <button className="reject-btn" onClick={() => rejectRequest(request._id)}>Reject</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Requests;
