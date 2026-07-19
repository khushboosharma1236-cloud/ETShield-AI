const express = require("express");
const router = express.Router();
const { exec } = require("child_process");
const fs = require("fs");

const SCAM_WORDS = ["loan", "kyc", "otp", "bank", "aadhar", "pan", "upi", "reward", "prize", "account", "block", "verify","money"];

router.post("/", async (req, res) => {
  try {
    if(!req.file){
      return res.status(400).json({error: "No audio file received"});
    }
    
    const audioPath = req.file.path;
    console.log("✅ File received:", req.file.filename);

    // TEST KE LIYE DUMMY - Baad me ffmpeg + whisper lagayenge
    const dummyTranscript = "hello sir aapka kyc otp bank verify karna hai";
    
    const lowerText = dummyTranscript.toLowerCase();
    const found = SCAM_WORDS.filter(word => lowerText.includes(word));
    const threat = found.length * 10 > 100? 100 : found.length * 10;
    
    // File turant delete karo
    fs.unlink(audioPath, (err) => {
      if(err) console.log("Delete error:", err);
    });
    
    res.json({ 
      transcript: dummyTranscript,
      threat: threat,
      keywords: found
    });

  } catch(e){ 
    console.log("Backend Error:", e);
    res.status(500).json({error: e.message}) 
  }
});

module.exports = router;