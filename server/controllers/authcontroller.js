const User = require('../models/user');

let tempOTP = {}; // temporary OTP store karne ke liye

exports.sendOTP = async (req, res) => {
  try {
    const { phone } = req.body;
    const otp = Math.floor(10000 + Math.random() * 90000).toString();
    
    tempOTP[phone] = otp; // memory me save
    
    console.log(`OTP for ${phone}: ${otp}`);
    res.json({ success: true, message: "OTP bhej diya" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    
    if(tempOTP[phone]!== otp) 
      return res.status(400).json({ success: false, message: "OTP galat hai" });
    
    delete tempOTP[phone];
    res.json({ success: true, message: "OTP verify ho gaya" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const { phone, name, email } = req.body;
    let user = await User.findOne({ phone });
    if(user){ return res.json({ success: true, message: "User pehle se hai", user }); }
    user = new User({ phone, name, email });
    await user.save();
    res.json({ success: true, message: "Register ho gaya", user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};