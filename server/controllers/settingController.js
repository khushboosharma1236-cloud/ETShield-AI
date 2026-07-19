// Temporary - baad me DB se lenge
let userSettings = {
  callBlocking: true,
  smsBlocking: true,
  threatAlert: true,
  autoReport: false
};

exports.getSettings = async (req, res) => {
  try {
    res.json({
      success: true,
      settings: userSettings
    });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const newSettings = req.body;
    userSettings = { ...userSettings, ...newSettings };
    
    res.json({
      success: true,
      message: "Settings updated",
      settings: userSettings
    });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};