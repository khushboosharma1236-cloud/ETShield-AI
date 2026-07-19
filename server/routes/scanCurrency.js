const express = require("express");
const router = express.Router();
const multer = require("multer");

const upload = multer({ dest: "uploads/" });

router.post("/scan-currency", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        error: "Image nahi mili" 
      });
    }

    console.log("✅ Backend hit hua! Image:", req.file.originalname);

    // Abhi dummy logic hai. Baad me AI lagega
    const isFake = Math.random() > 0.5; 

    // Tumhari photo wala format me response
    res.json({
      success: true,
      scan: {
        status: isFake ? "FAKE" : "REAL",
        confidence: isFake ? "92%" : "98%",
        currency: "₹500 Note",
        message: isFake ? "Fake Note Detected!" : "Original Note"
      }
    });

  } catch (err) {
    console.log("Error:", err);
    res.status(500).json({ 
      success: false, 
      error: "Scan failed" 
    });
  }
});

module.exports = router;