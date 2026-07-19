const ScamReport = require("../models/ScamReport");

const searchNumber = async (req, res) => {
  try {
    const { number } = req.query;

    const reports = await ScamReport.find({
      callerNumber: number,
    });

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

module.exports = { searchNumber };