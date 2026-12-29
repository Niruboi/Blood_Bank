const express = require("express");
const Request = require("../models/Request");
const Stock = require("../models/Stock");
const { auth, organizationOnly , userOrHospital } = require("../middleware/auth");

const router = express.Router();

router.post("/add", auth, userOrHospital, async (req, res) => {
  try {
    const request = await Request.create(req.body);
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
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { status: "fulfilled" },
      { new: true }
    );
    await Stock.findOneAndUpdate(
      { organization: request.organization, bloodGroup: request.bloodGroup },
      { $inc: { units: -request.units } }
    );
    res.json({ message: "Request approved", request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
