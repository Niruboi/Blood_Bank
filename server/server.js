const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/auth"));
app.use("/api/donor", require("./routes/donor"));
app.use("/api/stock", require("./routes/stock"));
app.use("/api/request", require("./routes/request"));
app.use("/api/donation", require("./routes/donation"));

app.get("/", (req, res) => {
  res.send("Blood Bank Server Running");
});

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Database Connected"))
  .catch((err) => console.log(err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
