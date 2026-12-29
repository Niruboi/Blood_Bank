import { useEffect, useState } from "react";
import axios from "axios";

function Stock() {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/stock")
      .then((res) => setStocks(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>Blood Stock</h1>
      {stocks.map((stock) => (
        <div key={stock._id}>
          <p>{stock.organization?.name} - {stock.organization?.city}</p>
          <p>{stock.bloodGroup}: {stock.units} units</p>
        </div>
      ))}
    </div>
  );
}

export default Stock;
