const express = require("express");
const Donor = require("../models/Donor");
const { auth, donorOnly } = require("../middleware/auth");

const router = express.Router();

router.post("/add", auth, donorOnly, async (req, res) => {
  try {
    const existingDonor = await Donor.findOne({ user: req.user.id });
    if (existingDonor) {
      return res.status(400).json({ message: "Donor profile already exists" });
    }
    
    const donor = await Donor.create({ ...req.body, user: req.user.id })
    res.status(201).json({ message: "Donor added", donor });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/search", auth , async (req, res) => {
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

router.get("/my-profile", auth, donorOnly, async (req, res) => {
  try {
    const donor = await Donor.findOne({ user: req.user.id });
    res.json(donor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/available", auth, donorOnly, async (req, res) => {
  try {
    const donor = await Donor.findOneAndUpdate(
      { user: req.user.id },
      { available: req.body.available },
      { new: true }
    );
    if (!donor) {
      return res.status(404).json({ message: "Donor profile not found" });
    }
    res.json({ message: "Availability updated", donor });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/profile", auth, donorOnly, async (req, res) => {
  try {
    const donor = await Donor.findOneAndUpdate(
      { user: req.user.id },
      {
        name: req.body.name,
        bloodGroup: req.body.bloodGroup,
        city: req.body.city,
        phone: req.body.phone,
      },
      { new: true }
    );

    if (!donor) {
      return res.status(404).json({ message: "Donor profile not found" });
    }

    res.json({ message: "Donor profile updated", donor });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
