const express = require("express");
const Request = require("../models/Request");
const Stock = require("../models/Stock");
const { auth, organizationOnly , userOrHospital } = require("../middleware/auth");

const router = express.Router();

router.post("/add", auth, userOrHospital, async (req, res) => {
  try {
    const request = await Request.create({
  ...req.body,
  requestedBy: req.user.id,
});
    res.status(201).json({ message: "Request added", request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", auth, organizationOnly, async (req, res) => {
  try {
    const requests = await Request.find({ status: "pending", organization: req.user.id });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put("/approve/:id", auth, organizationOnly, async (req, res) => {
  try {
    const request = await Request.findOne({
      _id: req.params.id,
      organization: req.user.id,
      status: "pending",
    });

    if (!request) {
      return res.status(404).json({ message: "Blood request not found" });
    }

    const stock = await Stock.findOne({
      organization: req.user.id,
      bloodGroup: request.bloodGroup,
    });

    if (!stock || stock.units < request.units) {
      return res.status(400).json({ message: "Not enough blood stock" });
    }

    stock.units -= request.units;
    await stock.save();

    request.status = "fulfilled";
    await request.save();

    res.json({ message: "Request approved", request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/reject/:id", auth, organizationOnly, async (req, res) => {
  try {
    const request = await Request.findOneAndUpdate(
      { _id: req.params.id, organization: req.user.id, status: "pending" },
      { status: "rejected" },
      { new: true }
    );
    if (!request) {
      return res.status(404).json({ message: "Blood request not found" });
    }
    res.json({ message: "Blood request rejected", request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/my", auth, userOrHospital, async (req, res) => {
  try {
    const requests = await Request.find({ requestedBy: req.user.id })
      .populate("organization", "name city")
      .sort({ _id: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/history", auth, organizationOnly, async (req, res) => {
  try {
    const requests = await Request.find({
      organization: req.user.id,
      status: { $ne: "pending" },
    }).sort({ _id: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put("/cancel/:id", auth, userOrHospital, async (req, res) => {
  try {
    const request = await Request.findOneAndUpdate(
      {
        _id: req.params.id,
        requestedBy: req.user.id,
        status: "pending",
      },
      { status: "cancelled" },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({ message: "Pending request not found" });
    }

    res.json({ message: "Request cancelled", request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
