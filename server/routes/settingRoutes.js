const express = require('express');
const router = express.Router();
const settingController = require('../controllers/settingController');

router.get('/', settingController.getSettings);      // Settings lene ke liye
router.post('/update', settingController.updateSettings); // Settings update karne ke liye

module.exports = router;