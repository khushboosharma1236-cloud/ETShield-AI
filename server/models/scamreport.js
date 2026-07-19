const mongoose = require("mongoose");

const scamReportSchema = new mongoose.Schema(
  {
    callerNumber: {
      type: String,
      required: true,
    },
    transcript: {
      type: String,
      required: true,
    },
    threatScore: {
      type: Number,
      required: true,
    },
    scamType: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Low Risk", "Medium Risk", "High Risk"],
      default: "Low Risk",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ScamReport", scamReportSchema);