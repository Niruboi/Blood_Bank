import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api";

function MyRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/request/my`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setRequests(res.data))
      .catch((err) => console.log(err));
  }, []);

  const cancelRequest = async (id) => {
  try {
    await axios.put(
      `${API_URL}/api/request/cancel/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    setRequests((old) =>
      old.map((request) =>
        request._id === id ? { ...request, status: "cancelled" } : request
      )
    );
  } catch (err) {
    alert(err.response?.data?.message || "Failed to cancel request");
  }
};
  
  return (
    <div>
      <h1>My Requests</h1>

      {requests.length === 0 && (
        <p className="empty-message">No blood requests yet</p>
      )}

      {requests.map((request) => (
        <div className="info-card" key={request._id}>
          <h3>
            {request.bloodGroup} - {request.units} units
          </h3>
          <p>
            {request.organization?.name}, {request.organization?.city}
          </p>
          <p>Status: {request.status}</p>
          {request.status === "pending" && (
          <button className="reject-btn"onClick={() => cancelRequest(request._id)}>Cancel Request</button>
)}
        </div>
      ))}
    </div>
  );
}

export default MyRequests;
