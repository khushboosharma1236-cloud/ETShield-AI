const express = require('express');
const router = express.Router();
const authcontroller = require('../controllers/authcontroller');

router.post('/send-otp', authcontroller.sendOTP);
router.post('/verify-otp', authcontroller.verifyOTP);
router.post('/register', authcontroller.register);

// YE NAYA WALA YAHAN PASTE KARO
router.get('/search/:number', async (req, res) => {
  try {
    const { number } = req.params;
    const Report = require('../models/Report'); 
    
    const found = await Report.findOne({ number: number });
    
    if(found){
      res.json({ isScam: true, reports: found.count, reason: found.reason });
    } else {
      res.json({ isScam: false });
    }
  } catch(e){
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;