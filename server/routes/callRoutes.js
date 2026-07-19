const express = require('express');
const router = express.Router();
const {
  checkCall,
  handleCallAction,
  getThreat,
  getIncomingCall
} = require("../controllers/callController");

// 1. Call check karne ke liye - pehle se hai
router.post('/check', checkCall);

// 2. NAYA: Accept/Block/End karne ke liye
router.post('/action', handleCallAction);

// 3. NAYA: Threat Alert data lane ke liye  
router.get('/threat', getThreat);
router.get('/incoming', getIncomingCall);


module.exports = router;