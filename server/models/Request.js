const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  organization: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true,
},
  requestedBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
},
  patientName: { type: String, required: true },
  bloodGroup: {
    type: String,
    required: true,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  },
  city: { type: String, required: true },
  phone: { type: String, required: true },
  units: { type: Number, default: 1 },
  status: {
  type: String,
  enum: ["pending", "fulfilled", "rejected", "cancelled"],
  default: "pending",
},
});

module.exports = mongoose.model("Request", requestSchema);
