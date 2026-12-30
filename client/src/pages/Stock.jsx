import { useEffect, useState } from "react";
import "./Stock.css";
import axios from "axios";


function Stock() {
  const [stocks, setStocks] = useState([]);
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/api/stock", {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
})
      .then((res) => {
      setStocks(res.data);
      setLoading(false);
    })
    .catch((err) => {
      console.log(err);
      setLoading(false);
    });
}, []);
  const filteredStocks = stocks.filter((stock) => {
  const groupMatch = !bloodGroup || stock.bloodGroup === bloodGroup;
  const cityMatch =
    !city ||
    stock.organization?.city?.toLowerCase().includes(city.toLowerCase());
  return groupMatch && cityMatch;
});
  const groupedStocks = filteredStocks.reduce((groups, stock) => {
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
      {loading && <p className="empty-message">Loading stock...</p>}
      <form
      className="stock-search"
      onSubmit={(e) => {
        e.preventDefault();
        setSearched(true);
      }}
    >
      <select
        value={bloodGroup}
        onChange={(e) => setBloodGroup(e.target.value)}
        required
      >
        <option value="">Blood Group</option>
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
      />
      <button type="submit">Search</button>
    </form>

    {!searched && (
  <p className="empty-message">Select blood group and search stock</p>
)}

{searched && filteredStocks.length === 0 && (
  <p className="empty-message">No blood stock available</p>
)}

{searched &&
  Object.values(groupedStocks).map((org) => (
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
