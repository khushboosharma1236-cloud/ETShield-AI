exports.getThreats = async (req, res) => {
  try {
    res.json({
      success: true,
      threats: [
        {id: 1, type: "SMS Scam", number: "+91 98xxxxxx45", level: "High"},
        {id: 2, type: "Fake Link", url: "fakebank.com", level: "Medium"}
      ]
    });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};