const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  city: { type: String },
  phone: { type: String },
  role: {
    type: String,
    enum: ["user", "donor", "hospital", "organization"],
    default: "user",
  },
});

module.exports = mongoose.model("User", userSchema);
