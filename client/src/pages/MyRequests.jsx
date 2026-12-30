import { useEffect, useState } from "react";
import axios from "axios";

function MyRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/request/my", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setRequests(res.data))
      .catch((err) => console.log(err));
  }, []);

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
        </div>
      ))}
    </div>
  );
}

export default MyRequests;
