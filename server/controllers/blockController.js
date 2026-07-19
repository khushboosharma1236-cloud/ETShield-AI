const BlockedNumber = require("../models/BlockedNumber");

// Block a number
const blockNumber = async (req, res) => {
  try {
    const { phone, reason } = req.body;

    const blocked = await BlockedNumber.create({
      phone,
      reason,
    });

    res.status(201).json({
      success: true,
      message: "Number blocked successfully",
      data: blocked,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all blocked numbers
const getBlockedNumbers = async (req, res) => {
  try {
    const numbers = await BlockedNumber.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: numbers.length,
      data: numbers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  blockNumber,
  getBlockedNumbers,
};