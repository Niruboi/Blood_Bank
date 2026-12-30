import { useEffect, useState } from "react";
import "./Stock.css";
import axios from "axios";

function Stock() {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/stock", {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
})
      .then((res) => setStocks(res.data))
      .catch((err) => console.log(err));
  }, []);

  const groupedStocks = stocks.reduce((groups, stock) => {
  const orgId = stock.organization?._id || "unknown";
  if (!groups[orgId]) {
    groups[orgId] = {
      name: stock.organization?.name || "Unknown",
      city: stock.organization?.city || "",
      items: [],
    };
  }
  groups[orgId].items.push(stock);
  return groups;
}, {});
  
  return (
    <div>
      <h1>Blood Stock</h1>
      {stocks.length === 0 && (
  <p className="empty-message">No blood stock available</p>
)}
      {Object.values(groupedStocks).map((org) => (
  <div className="stock-org-card" key={org.name + org.city}>
    <div className="stock-org-info">
      <h3>{org.name}</h3>
      <p>{org.city}</p>
    </div>
    <div className="stock-items">
      {org.items.map((stock) => (
        <span className="stock-chip" key={stock._id}>
          {stock.bloodGroup}: {stock.units} units
        </span>
      ))}
    </div>
  </div>
))}
    </div>
  );
}

export default Stock;
