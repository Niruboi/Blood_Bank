const express = require("express");
const Donation = require("../models/Donation");
const Stock = require("../models/Stock");
const { auth, organizationOnly , donorOnly } = require("../middleware/auth");

const router = express.Router();

router.post("/add", auth, donorOnly, async (req, res) => {
  try {
    const donation = await Donation.create({ ...req.body, donor: req.user.id });
    res.status(201).json({ message: "Donation request sent", donation });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", auth, organizationOnly, async (req, res) => {
  try {
    const donations = await Donation.find({ status: "pending", organization: req.user.id })
      .populate("donor", "name")
      .populate("organization", "name city");
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/approve/:id", auth, organizationOnly, async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    await Stock.findOneAndUpdate(
      { organization: donation.organization, bloodGroup: donation.bloodGroup },
      { $inc: { units: donation.units } },
      { upsert: true }
    );
    res.json({ message: "Donation approved", donation });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/reject/:id", auth, organizationOnly, async (req, res) => {
  try {
    const donation = await Donation.findOneAndUpdate(
      { _id: req.params.id, organization: req.user.id, status: "pending" },
      { status: "rejected" },
      { new: true }
    );
    if (!donation) {
      return res.status(404).json({ message: "Donation request not found" });
    }
    res.json({ message: "Donation request rejected", donation });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/my", auth, donorOnly, async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user.id })
      .populate("organization", "name city")
      .sort({ _id: -1 });

    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/history", auth, organizationOnly, async (req, res) => {
  try {
    const donations = await Donation.find({
      organization: req.user.id,
      status: { $ne: "pending" },
    })
      .populate("donor", "name")
      .sort({ _id: -1 });

    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
