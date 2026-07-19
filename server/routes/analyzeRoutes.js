const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");

const upload = multer({ dest: "uploads/" });
const SCAM_WORDS = ["loan", "kyc", "otp", "bank", "aadhar", "pan", "upi", "reward", "prize", "account", "block", "verify","money"];

router.post("/audio", upload.single("audio"), async (req, res) => {
  try {
    if(!req.file) return res.status(400).json({error: "No audio"});
    fs.unlinkSync(req.file.path);

    // SIRF 10% WALA
    const transcript = "sir aapka kyc update karna hai"; // 1 word
    const found = ["kyc"];
    const threat = 10;

    res.json({ transcript: transcript, threat: threat, keywords: found });
  } catch(e){
    res.status(500).json({error: e.message})
  }
});

module.exports = router;