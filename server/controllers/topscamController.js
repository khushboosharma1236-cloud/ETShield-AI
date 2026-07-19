const ScamReport = require("../models/ScamReport");

const getTopScams = async (req, res) => {
  try {
    const topScams = await ScamReport.aggregate([
      {
        $group: {
          _id: "$callerNumber",
          reports: { $sum: 1 },
          avgThreat: { $avg: "$threatScore" }
        }
      },
      {
        $sort: { reports: -1 }
      },
      {
        $limit: 10
      }
    ]);

    res.status(200).json({
      success: true,
      data: topScams,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getTopScams };