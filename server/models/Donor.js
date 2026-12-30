const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  bloodGroup: {
    type: String,
    required: true,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  },
  city: { type: String, required: true },
  phone: { type: String, required: true },
  available: { type: Boolean, default: true },
});

module.exports = mongoose.model("Donor", donorSchema);
