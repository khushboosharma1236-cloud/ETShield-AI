const getDashboard = async (req, res) => {
  res.json({
    shieldStatus: "ON",
    protection: "You Are Protected",
    threatBlocked: "99.9%",
    liveCallGuard: "Active",
    uploadScan: "Ready",
    notification: 1
  });
};

module.exports = { getDashboard };