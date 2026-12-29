const express = require("express");
const Donor = require("../models/Donor");

const router = express.Router();

router.post("/add", async (req, res) => {
  try {
    const donor = await Donor.create(req.body);
    res.status(201).json({ message: "Donor added", donor });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/search", async (req, res) => {
  try {
    const { bloodGroup, city } = req.query;
    const filter = { available: true };
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (city) filter.city = city;
    const donors = await Donor.find(filter);
    res.json(donors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
