import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [countryCode] = useState("+91");
  const navigate = useNavigate();

  const handleSendOTP = (e) => {
    e.preventDefault();
    if(phone.length < 10) return alert("Please enter valid number");
    
    // Yaha API call hogi: sendOTP(phone)
    console.log("Sending OTP to:", countryCode + phone);
    
    // OTP page pe bhej do number ke saath
    navigate("/otp", { state: { phone: countryCode + phone } });
  };

  return (
    <div className="min-h-screen bg-[#000B1A] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIHN0cm9rZT0iIzAwNTVGRiIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>

      {/* Phone Frame */}
      <div className="relative w-[393px] h-[852px] bg-gradient-to-b from-[#0055FF] via-[#0033CC] to-[#001A33] rounded-[3rem] p-1 shadow-[0_0_50px_rgba(0,85,255,0.4)]">
        <div className="w-full h-full bg-gradient-to-b from-[#0055FF] via-[#0033CC] to-[#001A33] rounded-[2.8rem] flex flex-col p-6 relative text-white">
          
          {/* Status Bar */}
          <div className="flex justify-between items-center text-xs mb-6">
            <span>9:41</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
            </div>
          </div>

          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 21c0.55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0.55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1l-.85.6V16h-4v-2.3l-.85-.6A4.997 4.997 0 017 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z"/>
              </svg>
            </div>
            <div>
              <h2 className="font-bold text-lg">ET Shield</h2>
              <p className="text-xs text-blue-200">AI Anti-Scam Protection</p>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold leading-tight mb-3">
            Verify your number <br/> to get protected
          </h1>
          <p className="text-sm text-blue-200 mb-8">
            Your phone number helps us shield you from scam calls and messages.
          </p>

          {/* Form */}
          <form onSubmit={handleSendOTP} className="flex-1">
            <label className="text-xs font-semibold text-blue-200 mb-2 flex items-center gap-1">
              📞 PHONE NUMBER
            </label>
            
            <div className="flex gap-2 mb-3">
              <div className="bg-white/10 backdrop-blur-sm border-white/20 rounded-xl px-3 py-3 flex items-center gap-1">
                <span className="text-sm">IN</span>
                <span className="text-sm">{countryCode}</span>
              </div>
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0,10))}
                placeholder="Enter phone number"
                className="flex-1 bg-white/10 backdrop-blur-sm border-white/20 rounded-xl px-4 py-3 placeholder-blue-300 focus:outline-none focus:border-cyan-400"
                required
              />
            </div>

            <div className="bg-white/10 backdrop-blur-sm border-white/20 rounded-xl px-3 py-2 flex items-center gap-2 mb-6 text-xs">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Your number is encrypted and never shared</span>
            </div>

            <button 
              type="submit"
              className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl py-4 font-bold flex items-center justify-center gap-2 hover:bg-white/30 transition"
            >
              Send OTP <span>→</span>
            </button>
          </form>

          <p className="text-xs text-center text-blue-300">
            By continuing, you agree to our <span className="underline">Terms</span> and <span className="underline">Privacy</span>
          </p>
        </div>
      </div>
    </div>
  );
}