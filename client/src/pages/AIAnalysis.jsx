import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AIAnalysis() {
  const [time, setTime] = useState("");
  const [showBlockPopup, setShowBlockPopup] = useState(false); // NEW
  const [showReportPopup, setShowReportPopup] = useState(false); // NEW
  const [transcript, setTranscript] = useState( "Your bank account is blocked. Share OTP, UPI PIN and password urgently for KYC verification.");
const [threatScore, setThreatScore] = useState(0);
const [status, setStatus] = useState("");
const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

const demotranscript =
  "Sir please share your OTP and bank account details for KYC verification";

  // Status Bar Time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours? hours : 12;
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
  axios
    .post("http://localhost:5000/api/analyze", {
      transcript,
    })
    .then((res) => {
  console.log(res.data);
  setResult(res.data);
  if(res.data.threatScore >= 40){
    navigate(`/threat-alert?score=${res.data.threatScore}&transcript=${res.data.transcript}`);
  }
})
    .catch((err) => console.log(err));
}, [transcript]);

  return (
    <div className="min-h-screen bg-[#000B1A] flex items-center justify-center p-4">
      <div className="relative w-[393px] h-[852px] bg-[#000B1A] rounded-[3.5rem] p- shadow-[0_0_60px_rgba(0,195,255,0.3)] border-2 border-cyan-500/20">
        <div className="w-full h-full bg-[#000B1A] rounded-[2.8rem] flex-col relative text-white overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(0,195,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,195,255,0.05) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}>

          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150px] h- bg-black rounded-b-3xl z-50 flex items-center justify-center">
            <div className="bg-[#001A33] border-cyan-500/30 px-4 py-1 rounded-full flex items-center gap-2 text-xs shadow-[0_0_15px_rgba(0,195,255,0.3)] mt-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
              <span className="text-cyan-400">ET Shield</span>
            </div>
          </div>

          <div className="flex-1 flex-col p-5 pt-8">

            {/* STATUS BAR */}
            <div className="flex justify-between text-xs mb-4 px-2 w-full">
              <span className="text-cyan-300">{time}</span>
              <div className="flex gap-1 text-cyan-300">📶 🔋</div>
            </div>

            {/* Back Button */}
            <button onClick={() => navigate('/call')} className="text-cyan-400 text-sm mb-4 flex items-center gap-2">
              ← Back
            </button>

            <h1 className="text-2xl font-bold text-cyan-300 mb-6">🛡️ AI Threat Analysis</h1>
            <div className="bg-[#001A33] border border-cyan-500/30 rounded-2xl p-4 mb-4">
  <p className="text-cyan-300 font-bold mb-2">🎙 Whisper Processing</p>

  <div className="w-full bg-gray-700 rounded-full h-2">
    <div className="bg-cyan-400 h-2 rounded-full w-[100%]"></div>
  </div>

  <p className="text-xs text-green-400 mt-2">
    ✔ Audio converted to text successfully
  </p>
</div>

            {/* Risk Level Card */}
            <div className="bg-red-500/10 border-red-500/40 rounded-2xl p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
               <p className="font-bold text-lg text-red-400">
  {result?.status || "Loading..."}
</p>

<span className="bg-red-500/30 text-red-300 text-xs px-3 py-1 rounded-full">
  {result?.threatScore || 0}% Scam
</span>
              </div>
              <p className="text-xs text-red-300">This number matches known scam patterns</p>
            </div>
            <div className="bg-[#001A33] border border-cyan-500/30 rounded-2xl p-4 mb-4">
  <h3 className="text-cyan-400 font-bold mb-2">📝 AI Transcript</h3>
  <div className="mt-4">
  <div className="flex justify-between text-sm mb-2">
    <span>Threat Score</span>
    <span>{result ? `${result.threatScore}%` : "0%"}</span>
  </div>
  <div className="bg-[#001A33] border border-cyan-500/30 rounded-xl p-3 mt-4">
  <div className="flex justify-between">
    <span className="text-cyan-300">AI Confidence</span>
    <span className="text-green-400 font-bold">98%</span>
  </div>

  <p className="text-xs text-gray-400 mt-2">
    ET Shield AI is highly confident that this conversation matches known scam patterns.
  </p>
</div>

  <div className="w-full bg-gray-700 rounded-full h-3">
    <div
      className="bg-red-500 h-3 rounded-full"
      style={{ width: `${result?.threatScore || 0}%` }}
    ></div>
  </div>
</div>

  <p className="text-sm text-cyan-200">
    {result ? result.transcript : "Waiting for audio..."}
  </p>
</div>
<div className="bg-[#001A33] border border-yellow-500/30 rounded-2xl p-4 mb-4">
  <h3 className="text-yellow-400 font-bold mb-2">
    🚨 Scam Keywords
  </h3>

  <div className="flex gap-2 flex-wrap">
  {["OTP", "Bank", "KYC", "Account"].map((word) => (
    <span
      key={word}
      className="bg-red-600 px-2 py-1 rounded"
    >
      {word}
    </span>
  ))}
</div>
   
  
</div>
<div className="mb-4">
  <button
    onClick={() => {
      setIsAnalyzing(true);

     setTimeout(() => {
  setIsAnalyzing(false);

  setResult({
    transcript:
      "Sir please share your OTP and bank account details for KYC verification.",
    threatScore: 90,
    status: "High Risk",
  });

}, 3000);
    }}
    className="w-full bg-cyan-600 py-3 rounded-xl font-bold"
  >
    🎤 Upload Audio
  </button>

  {isAnalyzing && (
    <div className="mt-3 bg-[#001A33] border border-cyan-500 rounded-xl p-3">
      <p className="text-cyan-300">
        🤖 Whisper AI is analyzing audio...
        <div className="w-full bg-gray-700 rounded-full h-2 mt-3 overflow-hidden">
  <div className="bg-cyan-500 h-2 animate-pulse w-full"></div>
</div>
      </p>
    </div>
  )}
</div>

            {/* Details Cards */}
            <div className="space-y-3 mb-6">
              <div className="bg-[#001A33] border-cyan-500/30 rounded-xl p-3">
                <div className="flex justify-between">
                  <span className="text-cyan-300">Spam Reports</span>
                  <span className="text-red-400 font-bold">847 reports</span>
                </div>
              </div>
              <div className="bg-[#001A33] border-cyan-500/30 rounded-xl p-3">
                <div className="flex justify-between">
                  <span className="text-cyan-300">Scam Type</span>
                  <span className="text-yellow-400 font-bold">Bank Fraud</span>
                </div>
              </div>
              <div className="bg-[#001A33] border-cyan-500/30 rounded-xl p-3">
                <div className="flex justify-between">
                  <span className="text-cyan-300">Location</span>
                  <span className="text-yellow-400 font-bold">Unverified</span>
                </div>
              </div>
              <div className="bg-[#001A33] border-cyan-500/30 rounded-xl p-3">
                <div className="flex justify-between">
                  <span className="text-cyan-300">First Seen</span>
                  <span className="text-cyan-200 font-bold">2 weeks ago</span>
                </div>
              </div>
            </div>

            {/* AI Recommendation */}
            <div className="bg-green-500/10 border-green-500/30 rounded-2xl p-4 mb-6">
             <p className="text-xs text-green-300">
  Transcript: {result?.transcript || "Analyzing..."}
</p>
            </div>
            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 mt-4 flex justify-between items-center">
  <div>
    <p className="font-bold text-green-400">
      ✅ Analysis Completed
    </p>

    <p className="text-xs text-green-300">
      ET Shield AI finished scanning successfully.
    </p>
  </div>

  <span className="text-3xl">🤖</span>
</div>

            {/* WORKING ACTION BUTTONS */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowBlockPopup(true)}
                className="flex-1 bg-red-600/80 py-3 rounded-xl font-bold shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:bg-red-700"
              >
                Block Number
              </button>
              <button
                onClick={() => setShowReportPopup(true)}
                className="flex-1 bg-[#001A33] border-cyan-500/30 py-3 rounded-xl font-bold hover:bg-cyan-500/10"
                
              >
                Report
              </button>
            </div>
      {result?.threatScore >= 70 && (
  <button
    className="w-full mt-4 bg-red-700 py-3 rounded-xl font-bold"
    onClick={() => alert("Report Submitted to Cyber Crime (1930)")}
  >
    🚨 Report to Cyber Crime (1930)
  </button>
)}
          </div>

          {/* BLOCK POPUP */}
          {showBlockPopup && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50">
              <div className="bg-[#001A33] border-cyan-500/30 rounded-2xl p-6 m-4">
                <h3 className="text-xl font-bold text-red-400 mb-2">Number Blocked!</h3>
                <p className="text-sm text-cyan-300 mb-4">+91 98765 43210 has been added to your block list</p>
                <button
                  onClick={() => setShowBlockPopup(false)}
                  className="w-full bg-red-600/80 py-2 rounded-xl font-bold"
                >
                  OK
                </button>
              </div>
            </div>
          )}

          {/* REPORT POPUP */}
          {showReportPopup && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50">
              <div className="bg-[#001A33] border-cyan-500/30 rounded-2xl p-6 m-4">
                <h3 className="text-xl font-bold text-green-400 mb-2">Report Submitted!</h3>
                <p className="text-sm text-cyan-300 mb-4">Report has been prepared for Cyber Crime Helpline (1930).

Complaint ID: ET-2026-001

Status: Demo Successfully Submitted</p>
                <button
                  onClick={() => setShowReportPopup(false)}
                  className="w-full bg-green-600/80 py-2 rounded-xl font-bold"
                >
                  OK
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}