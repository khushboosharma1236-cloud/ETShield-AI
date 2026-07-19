const axios = require("axios");
const transcribeAudio = async (audioFile) => {
  const FormData = require("form-data");
  const fs = require("fs");

  const form = new FormData();
  form.append("audio", fs.createReadStream(audioFile));

  const response = await axios.post(
    "http://127.0.0.1:8000/transcribe",
    form,
    {
      headers: form.getHeaders(),
    }
  );

  return response.data.text;
};
const analyzeScam = async (req, res) => {
  try {
    let transcript = req.body.transcript;

if (req.file) {
  transcript = await transcribeAudio(req.file.path);
}

   const keywords = [
  "otp",
  "bank",
  "cbi",
  "police",
  "digital arrest",
  "kyc",
  "aadhaar",
  "pan",
  "account",
  "transfer",
  "upi",
  "atm",
  "debit card",
  "credit card",
  "cvv",
  "pin",
  "ifsc",
  "net banking",
  "verification",
  "reward",
  "lottery",
  "refund",
  "income tax",
  "rbi",
  "customs",
  "ed",
  "freeze account",
  "arrest warrant",
  "urgent",
  "payment"
]; 

    let score = 0;

    keywords.forEach((word) => {
      if (transcript.toLowerCase().includes(word)) {
        score += 10;
      }
    });

    if (score > 100) score = 100;

    let status = "Safe";
    if (score >= 70) status = "High Risk";
    else if (score >= 40) status = "Medium Risk";

    res.json({
  success: true,
  transcript,
  threatScore: score,
  status,
  detectedKeywords: keywords.filter((word) =>
    transcript.toLowerCase().includes(word)
  ),
});

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { analyzeScam };