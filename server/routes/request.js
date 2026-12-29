const express = require("express");
const Request = require("../models/Request");

const router = express.Router();

router.post("/add", async (req, res) => {
  try {
    const request = await Request.create(req.body);
    res.status(201).json({ message: "Request added", request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const requests = await Request.find({ status: "pending" });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
