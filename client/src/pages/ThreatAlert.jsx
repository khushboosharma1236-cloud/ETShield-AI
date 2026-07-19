import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom"; // useSearchParams add kiya
import axios from "axios"; // axios add kiya

export default function ThreatAlert() {
  const [time, setTime] = useState("");
  const [data, setData] = useState(null); // API data ke liye
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams(); // URL se number lene ke liye
  const threatScore = Number(searchParams.get("score")) || 0;
const transcript = searchParams.get("transcript") || "";

const riskLevel =
  threatScore >= 70
    ? "HIGH"
    : threatScore >= 40
    ? "MEDIUM"
    : "SAFE";
  
  const phoneNumber = searchParams.get("phoneNumber") || "+91 98765 43210";

  // Status Bar Time - Same layout rule
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // BACKEND SE DATA LANE WALA CODE
  useEffect(() => {
    const fetchThreat = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/call/threat?phoneNumber=${phoneNumber}`);
        setData(res.data);
      } catch (error) {
        console.log("API Error:", error);
        // Agar API fail ho to fake data
        setData({
          number: phoneNumber,
          risk: "HIGH",
          spamReports: 847,
          reason: "Scam Pattern Detected",
          location: "Saharanpur, UP"
        });
      } finally {
        setLoading(false);
      }
    };
    fetchThreat();
  }, [phoneNumber]);

  if(loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Scanning Threat...</div>

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* RED PHONE FRAME */}
      <div className="relative w-[393px] h-[852px] bg-black rounded-[3.5rem] p-4 shadow-[0_0_60px_rgba(239,68,68,0.6)] border-2 border-red-600/50">
        <div className="w-full h-full bg-gradient-to-b from-[#4A0000] via-[#1A0000] to-black rounded-[2.8rem] flex-col relative text-white overflow-hidden p-4">
          
          {/* SCAM DETECTED BADGE TOP */}
          <div className="flex justify-center mb-3">
            <div className="bg-red-600/90 px-4 py-1 rounded-full flex items-center gap-2 text-xs font-bold animate-pulse">
              <div className="w-2 h-2 bg-red-300 rounded-full"></div>
              SCAM DETECTED
            </div>
          </div>

          {/* HEADER */}
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center">
                <div className="w-5 h-5 bg-cyan-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <p className="font-bold text-sm">ET Shield AI</p>
                <p className="text-xs text-cyan-300">Real-time scan active</p>
              </div>
            </div>
            <div className="bg-red-600/30 border border-red-500/40 px-3 py-1 rounded-full text-xs font-bold">
              ● LIVE
            </div>
          </div>

          {/* PHONE NUMBER ADD KIYA */}
          <div className="text-center mb-2">
            <p className="text-3xl font-bold text-white">{phoneNumber}</p>
            <p className="text-xs text-red-300">{data.location}</p>
          </div>

          {/* BIG WARNING */}
          <div className="text-center mb-4">
            <h1 className="text-3xl font-bold text-red-400 flex items-center justify-center gap-2 mb-2">
              ⚠️ SCAM DETECTED ⚠️
            </h1>
            <div className="bg-red-600/80 px-4 py-2 rounded-full flex items-center justify-center gap-2 text-sm font-bold">
              ⚠️ {data.reason.toUpperCase()} ⚠️
            </div>
          </div>

          {/* 98% THREAT SCORE CIRCLE - RISK KE HISAB SE */}
          <div className="flex justify-center mb-6">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <div className="absolute w-48 h-48 rounded-full border-8 border-red-600/20"></div>
              <div className="absolute w-48 h-48 rounded-full border-8 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.8)] animate-pulse"></div>
              <div className="flex-col items-center justify-center">
                <p className="text-5xl font-bold text-white text-center">
  {threatScore}%
</p>
                <p className="text-xs text-red-300 text-center">THREAT SCORE</p>
                <div className="bg-red-600/80 px-3 py-1 rounded-full text-xs font-bold mt-2 text-center">
                  {threatScore >= 70 ? "HIGH" : threatScore >= 40 ? "MEDIUM" : "SAFE"} RISK
                </div>
              </div>
            </div>
          </div>

          {/* SCAM TYPE CARD */}
          <div className="bg-[#2A0000] border border-red-600/40 rounded-2xl p-4 mb-4">
            <div className="flex justify-between items-center mb-3">
              <div>
                <p className="text-xs text-red-300 flex items-center gap-1">👑 SCAM TYPE IDENTIFIED</p>
                <p className="text-lg font-bold text-white">Digital Arrest Scam</p>
              </div>
              <span className="bg-red-600/50 px-3 py-1 rounded-full text-xs font-bold">FRAUD</span>
            </div>
            
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-red-300">Reports</span>
                <span className="font-bold">{data.spamReports} Users Reported</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-300">Method</span>
                <span className="font-bold">Fake Arrest Threat</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-300">Target</span>
                <span className="font-bold">OTP + Bank Details</span>
              </div>
            </div>
          </div>
          <div className="bg-[#2A0000] border border-red-600/40 rounded-2xl p-4 mb-4">
  <p className="text-xs text-red-300 mb-2">
    📝 AI DETECTED TRANSCRIPT
  </p>

  <p className="text-sm text-white">
    {transcript || "No transcript available"}
  </p>
</div>

          {/* SIGNALS DETECTED */}
          <div className="mb-6">
            <p className="text-xs text-red-300 mb-2">SIGNALS DETECTED</p>
            <div className="flex flex-wrap gap-2">
              {['CBI Officer', 'OTP Request', 'Bank Details', 'Arrest Threat', 'Aadhaar Fraud', 'Urgent Pressure'].map(tag => (
                <span key={tag} className="bg-red-600/20 border-red-500/40 px-3 py-1 rounded-full text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* END CALL BUTTON */}

       <button
  onClick={() => {
    console.log("Report Button Clicked");

    navigate(
      '/report?phoneNumber=${data.number}&score=${threatScore}&risk=${riskLevel}&transcript=${encodeURIComponent(transcript)}'
    );
  }}
  className="w-full bg-cyan-600 py-4 rounded-2xl font-bold text-lg mb-3"
>
  📄 Generate 1930 Report
</button>  
          <button 
            onClick={() => navigate('/call')}
            className="w-full bg-red-600 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(239,68,68,0.8)] hover:bg-red-700"
          >
            ✂️ End Call & Stay Safe →
          </button>

          <p className="text-xs text-red-400/60 text-center mt-2">
            Never share OTP, Bank details, or Aadhaar with anyone over call
          </p>

        </div>
      </div>
    </div>
  );
} 