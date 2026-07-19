const express = require('express');
const router = express.Router();
const User = require('../models/User.js');

// 1. SEND OTP - DB me save karega
router.post('/send-otp', async (req, res) => {
  try {
    // YE LINE ADD KI - purana kharab index hata dega
    await User.collection.dropIndex("email_1").catch(()=>{}); 

    const { phone } = req.body;
    if(!phone) return res.status(400).json({error: "Phone number do"});

    const otp = Math.floor(10000 + Math.random() * 90000).toString();
    const otpExpiry = Date.now() + 5 * 60 * 1000; // 5 min valid

    await User.findOneAndUpdate(
      { phone },
      { otp, otpExpiry },
      { upsert: true, returnDocument: 'after' } // <-- YHA CHANGE KIYA
    );

    console.log(`PHONE: ${phone} | OTP: ${otp}`);
    res.json({success: true, message: "OTP bhej diya"});
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

// 2. VERIFY OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { phone, otp } = req.body;
    const user = await User.findOne({ phone });

    if(!user || user.otp !== otp) return res.status(400).json({error: "Galat OTP"});
    if(user.otpExpiry < Date.now()) return res.status(400).json({error: "OTP expire ho gaya"});

    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    res.json({success: true, message: "OTP verify ho gaya"});
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

// 3. REGISTER
router.post('/register', async (req, res) => {
  try {
    const {phone, name, email} = req.body;
    const user = await User.findOneAndUpdate(
      {phone},
      {name, email},
      {returnDocument: 'after'} // <-- YHA BHI CHANGE KIYA
    );
    if(!user) return res.status(400).json({error: "Pehle OTP verify karo"});
    res.json({success: true, message: "Register ho gaya", user});
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

// 4. GET PROFILE
router.get('/profile/:phone', async (req, res) => {
  try {
    const user = await User.findOne({phone: req.params.phone}).select("-password -otp -otpExpiry");
    if(!user) return res.status(400).json({error: "User nahi mila"});
    res.json({success: true, user});
  } catch(err) {
    res.status(500).json({error: err.message});
  }
});

module.exports = router;