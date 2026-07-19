const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: false,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      unique: true,
      sparse:true,
    },
    password: {
      type: String,
      
    },
    
    // 👇 YE 2 FIELD NEW ADD KAR DO OTP KE LIYE
    otp: {
      type: String,
    },
    otpExpiry: {
      type: Date,
    },

  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model("User", userSchema);