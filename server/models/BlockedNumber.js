const mongoose = require("mongoose");

const blockedNumberSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    reason: {
      type: String,
      default: "Reported as Scam",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("BlockedNumber", blockedNumberSchema);