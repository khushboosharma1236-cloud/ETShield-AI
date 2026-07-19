exports.getHistory = async (req, res) => {
  try {
    res.json({
      success: true,
      history: [
        {
          id: 1,
          number: "+91 98765 43210",
          date: "Today",
          time: "10:30 AM",
          duration: "0:32",
          type: "Scam",
        },
        {
          id: 2,
          number: "+91 91234 56789",
          date: "Yesterday",
          time: "08:15 PM",
          duration: "2:10",
          type: "Safe",
        },
        {
          id: 3,
          number: "+44 7911 123456",
          date: "Jul 5",
          time: "11:45 AM",
          duration: "1:20",
          type: "Scam",
        },
      ],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};