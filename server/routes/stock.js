const express = require("express");
const Stock = require("../models/Stock");
const { auth, organizationOnly } = require("../middleware/auth");

const router = express.Router();

router.post("/update", auth, organizationOnly, async (req, res) => {
  try {
    const { bloodGroup, units } = req.body;
    const organization = req.user.id;
    const stock = await Stock.findOneAndUpdate(
      { organization, bloodGroup },
      { units },
      { new: true, upsert: true }
    );
    res.json({ message: "Stock updated", stock });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", auth , async (req, res) => {
  try {
    const stocks = await Stock.find().populate("organization", "name city");
    res.json(stocks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
