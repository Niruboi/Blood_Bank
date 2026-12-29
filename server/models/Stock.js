const mongoose = require("mongoose");

const stockSchema = new mongoose.Schema({
  organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  bloodGroup: {
    type: String,
    required: true,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  },
  units: { type: Number, default: 0 },
});

module.exports = mongoose.model("Stock", stockSchema);
