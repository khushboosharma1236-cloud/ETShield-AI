import jsPDF from "jspdf";
import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function IncomingCall() {
  const [isConnected, setIsConnected] = useState(false);
  const [timer, setTimer] = useState(0);
  const [callData, setCallData] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [waveHeights, setWaveHeights] = useState(Array(20).fill(10));
  const [time, setTime] = useState("");
  const navigate = useNavigate();
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const streamRef = useRef(null);
  const [isRecording, setIsRecording] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [liveThreat, setLiveThreat] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [detectedKeywords, setDetectedKeywords] = useState([]);

  const SCAM_WORDS = ["loan", "kyc", "otp", "bank", "aadhar", "pan", "upi", "reward", "prize", "account", "block", "verify","money"];

  const getThreatLevel = () => {
    if(liveThreat >= 70) return { level: 'HIGH', color: 'red', text: 'SCAM DETECTED', subText: 'HIGH RISK' };
    if(liveThreat >= 30) return { level: 'MEDIUM', color: 'yellow', text: 'SUSPICIOUS', subText: 'MEDIUM RISK' };
    return { level: 'SAFE', color: 'green', text: 'SAFE CALL', subText: 'SAFE RISK' };
  };
  const threat = getThreatLevel();

  useEffect(() => {
    axios.get("http://localhost:5000/api/call/incoming")
  .then((res) => { if (res.data.success) setCallData(res.data.call); })
  .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12? 'PM' : 'AM';
      hours = hours % 12 || 12;
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isConnected) return;
    const interval = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, [isConnected]);

  useEffect(() => {
    if (!isConnected || isMuted) return;
    const waveInterval = setInterval(() => {
      setWaveHeights(Array(20).fill(0).map(() => Math.random() * 24 + 8));
    }, 150);
    return () => clearInterval(waveInterval);
  }, [isConnected, isMuted]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("ET SHIELD - 1930 CYBER CRIME REPORT", 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleString('en-IN')}`, 20, 35);
    doc.text(`Scammer Number: ${callData?.number}`, 20, 45);
    doc.text(`Threat Score: ${liveThreat}%`, 20, 55);
    doc.text(`Risk Level: ${threat.level}`, 20, 65);
    doc.text(`Keywords Found: ${detectedKeywords.join(", ")}`, 20, 75);
    doc.text(`Transcript: ${liveTranscript}`, 20, 85);
    doc.save(`1930_Report_${callData?.number}.pdf`);
  };

  const analyzeTranscript = (text) => {
    const lowerText = text.toLowerCase();
    const found = SCAM_WORDS.filter(word => lowerText.includes(word));
    const threat = found.length * 10; // 1 word = 20% taaki 100 jaldi aaye
    return { threat: threat > 100? 100 : threat, keywords: found };
  };

  const startRecording = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    streamRef.current = stream;
    
    let mimeType = 'audio/webm;codecs=opus';
    if(!MediaRecorder.isTypeSupported(mimeType)){ mimeType = 'audio/webm'; }
    
    console.log("Using mimeType:", mimeType);

    mediaRecorderRef.current = new MediaRecorder(stream, { mimeType });
    audioChunksRef.current = [];
    mediaRecorderRef.current.start(5000); // 3 se 5 sec kiya
    setIsRecording(true);

    mediaRecorderRef.current.ondataavailable = async (event) => {
      audioChunksRef.current.push(event.data); // CHUNKS SAVE KARO
      if(event.data.size > 1000) {
        const audioFile = new File([event.data], "live.webm", { type: mimeType });
        const formData = new FormData();
        formData.append("audio", audioFile);

        try {
          // FIX 1: /audio JOD DIYA
          const res = await axios.post("http://localhost:5000/api/analyze/audio", formData);
          if(res.data.transcript){
            setLiveTranscript(res.data.transcript);
            setLiveThreat(res.data.threat); // BACKEND SE HI LE LO
            setDetectedKeywords(res.data.keywords);
          }
        } catch(err) { console.log("API Error:", err) }
      }
    };

    mediaRecorderRef.current.onstop = async () => {
      const blob = new Blob(audioChunksRef.current, { type: mimeType });
      const audioFile = new File( [blob],"call.webm", { type: mimeType });
      const formData = new FormData();
      formData.append("audio", audioFile);
      try {
        // FIX 2: /audio YAHAN BHI SAME
        const res = await axios.post("http://localhost:5000/api/analyze/audio", formData);
        setLiveThreat(res.data.threat);
        setLiveTranscript(res.data.transcript);
        setDetectedKeywords(res.data.keywords);
      } catch (err) { console.log(err); }
      streamRef.current?.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    };
  } catch(err) {
    alert("Mic permission error");
    console.log(err)
  }
};

  const stopRecording = async () => {
    setIsAnalyzing(true);
    if(mediaRecorderRef.current && mediaRecorderRef.current.state!== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowPopup(true);
    }, 2000);
  };

  return (
    <>
     {showPopup && (
  <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 p-2">
    <div className={`bg-gradient-to-b ${threat.color === 'red'? 'from-[#1a0000] to-[#330000]' : threat.color === 'yellow'? 'from-[#1a1a00] to-[#332900]' : 'from-[#001a00] to-[#002900]'} border-2 ${threat.color === 'red'? 'border-red-500/50' : threat.color === 'yellow'? 'border-yellow-500/50' : 'border-green-500/50'} rounded-3xl w-[320px] max-w-[90vw] shadow-[0_0_40px_rgba(0,0,0,0.4)] overflow-hidden`}>
      <div className="bg-black/30 p-3 text-center border-b border-white/10">
        <p className="text-cyan-300 text-[10px] mb-1">Real-time scan active</p>
        <h2 className="text-xl font-bold text-white">{callData?.number}</h2>
        <p className="text-gray-300 text-[10px]">India</p>
      </div>

      {isAnalyzing? (
        <div className="p-6 text-center">
          <h2 className="text-lg font-bold text-white mb-3">🔍 Analyzing Call...</h2>
          <div className="animate-spin w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto"></div>
        </div>
      ) : (
        <>
          <div className="text-center pt-3">
            <p className={`text-2xl font-bold ${threat.color === 'red'? 'text-red-400' : threat.color === 'yellow'? 'text-yellow-400' : 'text-green-400'}`}>
              {threat.level === 'HIGH'? '⚠️' : threat.level === 'MEDIUM'? '⚠️' : '✅'} {threat.text} {threat.level === 'HIGH'? '⚠️' : ''}
            </p>
            <div className={`rounded-full py-1.5 px-3 mx-4 mt-2 flex items-center justify-center gap-2 text-xs ${threat.color === 'red'? 'bg-red-600' : threat.color === 'yellow'? 'bg-yellow-600' : 'bg-green-600'}`}>
              {threat.level!== 'SAFE' && <span>⚠️</span>}
              <span className="font-bold text-white text-xs">{threat.level} PATTERN DETECTED</span>
              {threat.level!== 'SAFE' && <span>⚠️</span>}
            </div>
          </div>

          <div className="flex justify-center my-4">
            <div className={`w-32 h-32 rounded-full flex flex-col items-center justify-center border-4 ${threat.color === 'red'? 'border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.6)]' : threat.color === 'yellow'? 'border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.6)]' : 'border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.6)]'}`}>
              <h1 className="text-4xl font-bold text-white">{liveThreat}%</h1>
              <p className="text-gray-300 text-[10px]">THREAT SCORE</p>
              <div className={`rounded-full py-1 px-3 mt-1.5 text-[10px] font-bold ${threat.color === 'red'? 'bg-red-600' : threat.color === 'yellow'? 'bg-yellow-600' : 'bg-green-600'} text-white`}>
                {threat.subText}
              </div>
            </div>
          </div>

          <div className="bg-black/40 border-white/10 rounded-2xl mx-3 p-3 mb-3">
            <div className="flex items-center gap-2 mb-2">
              <span>👑</span>
              <p className="text-gray-300 text-[10px]">SCAN RESULT</p>
            </div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-white font-bold text-base">
                {detectedKeywords.includes('otp') || detectedKeywords.includes('bank')? 'Bank/OTP Fraud' : 'Spam Call'}
              </h3>
              <span className={`text-white text-[10px] font-bold px-2 py-0.5 rounded-full ${threat.color === 'red'? 'bg-red-600' : threat.color === 'yellow'? 'bg-yellow-600' : 'bg-green-600'}`}>
                {threat.level}
              </span>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Keywords Found</span>
                <span className="text-white font-semibold">{detectedKeywords.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Words</span>
                <span className="text-white font-semibold text-[10px]">{detectedKeywords.join(", ") || "None"}</span>
              </div>
            </div>
          </div>

          <div className="bg-black/40 border-white/10 rounded-2xl mx-3 p-2 mb-3">
            <p className="text-gray-300 text-[10px] mb-1">📄 AI DETECTED TRANSCRIPT</p>
            <p className="text-white text-[10px] max-h-14 overflow-y-auto">{liveTranscript || "No transcript available"}</p>
          </div>

          <div className="p-3">
            {threat.level === 'HIGH'? (
              <>
                <button onClick={() => { downloadPDF(); alert("Report Submitted to 1930 ✅"); setShowPopup(false); navigate('/home'); }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl font-bold mb-2 text-sm">📄 Report to 1930 + Download PDF</button>
                <button onClick={() => { alert(`Number Blocked 🚫`); setShowPopup(false); navigate('/home'); }}
                  className="w-full bg-black border border-red-500 text-white py-2.5 rounded-xl font-bold mb-2 text-sm">🚫 Block Caller</button>
              </>
            ) : threat.level === 'MEDIUM'? (
              <>
                <button onClick={() => { alert("Marked as Suspicious"); setShowPopup(false); navigate('/home'); }}
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2.5 rounded-xl font-bold mb-2 text-sm">⚠️ Report as Suspicious</button>
                <button onClick={() => { alert(`Number Blocked 🚫`); setShowPopup(false); navigate('/home'); }}
                  className="w-full bg-black border-yellow-500 text-white py-2.5 rounded-xl font-bold mb-2 text-sm">🚫 Block Caller</button>
              </>
            ) : (
              <button onClick={() => { alert("Safe Call ✅"); setShowPopup(false); navigate('/home'); }}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl font-bold mb-2 text-sm">✅ Mark as Safe</button>
            )}
            <button className="w-full bg-gray-800 text-gray-300 py-2.5 rounded-xl text-sm" onClick={() => {setShowPopup(false); navigate('/home');}}>Close</button>
          </div>
        </>
      )}
    </div>
  </div>
)}

      <div className="min-h-screen bg-[#000B1A] flex items-center justify-center p-4">
        <div className="relative w-[393px] h-[852px] bg-[#000B1A] rounded-[3.5rem] p-1 shadow-[0_0_60px_rgba(0,195,255,0.3)] border-2 border-cyan-500/20">
          <div className="w-full h-full bg-[#000B1A] rounded-[2.8rem] flex-col relative text-white overflow-hidden"
            style={{ backgroundImage: `linear-gradient(rgba(0,195,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,195,255,0.05) 1px, transparent 1px)`, backgroundSize: '40px 40px' }}>

            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150px] h-12 bg-black rounded-b-3xl z-50 flex items-center justify-center">
              <div className="bg-[#001A33] border-cyan-500/30 px-4 py-1 rounded-full flex items-center gap-2 text-xs shadow-[0_0_15px_rgba(0,195,255,0.3)] mt-2">
                <div className={`w-2 h-2 rounded-full ${isConnected? 'bg-green-400 animate-pulse' : 'bg-cyan-400'}`}></div>
                <span className={isConnected? 'text-green-400' : 'text-cyan-400'}>{isConnected? 'On Call' : 'ET Shield'}</span>
              </div>
            </div>

            <div className="flex-1 flex-col items-center pt-16 p-5">
              <div className="flex justify-between text-xs mb-4 px-2 w-full">
                <span className="text-cyan-300">{time}</span>
                <div className="flex gap-1 text-cyan-300">📶 🔋</div>
              </div>

              {!isConnected? (
                <>
                  <div className="bg-red-500/10 border-red-500/40 px-4 py-2 rounded-full flex items-center gap-2 text-xs mb-8">⚠️ Unknown - Possible Scam</div>
                  <div className="w-40 h-40 rounded-full bg-cyan-500/10 border-2 border-cyan-500/40 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(0,195,255,0.4)] animate-pulse mx-auto"><div className="text-6xl">👤</div></div>
                  <h2 className="text-3xl font-bold text-center">{callData? callData.number : "Loading..."}</h2>
                  <p className="text-cyan-300 text-center">{callData? callData.name : "Loading..."}</p>
                  <p className="text-xs text-cyan-400 mb-8 text-center">India • Not in contacts</p>
                  <div className="flex gap-16 justify-center">
                    <button onClick={() => { navigate('/home'); fetch("http://localhost:5000/api/call/action", { method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({action: "block"}) }) }} className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-red-600/80 rounded-full flex items-center justify-center text-3xl">⛔</div>
                      <span className="text-xs mt-2 text-red-400">Decline</span>
                    </button>
                    <button onClick={() => { setIsConnected(true); startRecording(); fetch("http://localhost:5000/api/call/action", { method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({action: "answer"}) }) }} className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-green-500/80 rounded-full flex items-center justify-center text-3xl">📞</div>
                      <span className="text-xs mt-2 text-green-400">Accept</span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-green-400 text-sm mb-2">Connected</p>
                  <h2 className="text-4xl font-bold mb-2">{formatTime(timer)}</h2>
                  <div className="bg-[#001A33] border-cyan-500/30 rounded-xl p-3 mb-4 w-full h-20 overflow-y-auto">
                    <p className="text-xs text-cyan-300">Live Transcript:</p>
                    <p className="text-xs text-white">{liveTranscript || "Listening..."}</p>
                  </div>
                  <div className="w-40 h-40 rounded-full bg-green-500/10 border-2 border-green-500/40 flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(34,197,94,0.4)] mx-auto"><div className="text-6xl">👤</div></div>
                  <h2 className="text-3xl font-bold text-center">{callData?.number || "+91 98765 43210"}</h2>
                  <p className="text-green-400 mb-2 text-center">Threat: {liveThreat}%</p>
                  <div className="flex gap-1 items-center justify-center mb-8 h-8">
                    {!isMuted? waveHeights.map((h, i) => (<div key={i} className="w-1 bg-green-400/80 rounded-full transition-all duration-150 ease-in-out" style={{ height: `${h}px` }}></div>)) : (<p className="text-red-400 text-sm">🔇 Microphone Muted</p>)}
                  </div>
                  <div className="flex gap-4 mb-8 justify-center">
                    <button onClick={() => setIsMuted(!isMuted)} className={`rounded-xl p-3 flex-col items-center text-xs border w-20 ${isMuted? 'bg-red-500/20 border-red-500/40 text-red-400' : 'bg-[#001A33] border-cyan-500/30 text-cyan-300'}`}><span className="text-xl">{isMuted? '🔇' : '🎤'}</span><span>{isMuted? 'Unmute' : 'Mute'}</span></button>
                    <button onClick={() => setIsSpeaker(!isSpeaker)} className={`rounded-xl p-3 flex flex-col items-center text-xs border w-20 ${isSpeaker? 'bg-green-500/20 border-green-500/40 text-green-400' : 'bg-[#001A33] border-cyan-500/30 text-cyan-300'}`}><span className="text-xl">{isSpeaker? '📢' : '🔊'}</span><span>{isSpeaker? 'Speaker On' : 'Speaker'}</span></button>
                    <button onClick={() => setShowMessage(!showMessage)} className={`rounded-xl p-3 flex flex-col items-center text-xs border w-20 ${showMessage? 'bg-blue-500/20 border-blue-500/40 text-blue-400' : 'bg-[#001A33] border-cyan-500/30 text-cyan-300'}`}><span className="text-xl">💬</span><span>Message</span></button>
                  </div>
                  <div className="flex justify-center mt-4">
                   <button onClick={async () => {
                      setIsConnected(false); setTimer(0);
                      if(isRecording) await stopRecording();
                      await fetch("http://localhost:5000/api/call/action", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "end" }) });
                    }} className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-red-600/80 rounded-full flex items-center justify-center text-3xl">⛔</div>
                      <span className="text-xs mt-2 text-red-400">End Call</span>
                   </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}