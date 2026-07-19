exports.getHomeData = async (req, res) => {
  res.json({
    success: true,
    data: {
      totalReports: 120,
      blockedCalls: 45,
      threatLevel: "Medium",
      lastAlert: "Spam call blocked 2 min ago"
    }
  });
};