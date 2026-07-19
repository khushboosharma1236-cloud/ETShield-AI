const ScamReport = require("../models/ScamReport");

// Create Scam Report
const createReport = async (req, res) => {
  try {
    const report = await ScamReport.create(req.body);

    res.status(201).json({
      success: true,
      message: "Scam Report Created Successfully",
      data: report,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Scam Reports (History)
const getReports = async (req, res) => {
  try {
    const reports = await ScamReport.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalReports: reports.length,
      data: reports,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createReport,
  getReports,
};