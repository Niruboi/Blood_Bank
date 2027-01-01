import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";

function Requests() {
  const [requests, setRequests] = useState([]);
  const token = localStorage.getItem("token");

  const loadRequests = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/request`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRequests(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load requests");
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const approveRequest = async (id) => {
    try {
      await axios.put(
        `${API_URL}/api/request/approve/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      loadRequests();
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  const rejectRequest = async (id) => {
    try {
      await axios.put(
        `${API_URL}/api/request/reject/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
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
            <button className="reject-btn" onClick={() => rejectRequest(request._id)}>
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Requests;