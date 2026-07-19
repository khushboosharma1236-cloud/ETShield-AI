import { useState, useRef, useEffect } from "react"; // useEffect add kar
import { ScanLine, Camera, Upload, X, CheckCircle, AlertTriangle } from "lucide-react";

export default function CurrencyScanner() {
  useEffect(() => {
  const updateTime = () => {
    const now = new Date();
    setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
  };
  updateTime();
  const interval = setInterval(updateTime, 60000);
  return () => clearInterval(interval);
}, []);
  const [time, setTime] = useState("9:41");
  const [image, setImage] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [scanCount, setScanCount] = useState(0);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const [cameraOn, setCameraOn] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      videoRef.current.srcObject = stream;
      setCameraOn(true);
    } catch (err) {
      alert("Camera access nahi mila. Permission allow karo");
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    stream?.getTracks().forEach(track => track.stop());
    setCameraOn(false);
  };

  const capturePhoto = () => {
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
    const dataUrl = canvas.toDataURL('image/png');
    setImage(dataUrl);
    stopCamera();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const scanCurrency = () => {
    if (!image) return;
    setScanning(true);
    setResult(null);

    const newCount = scanCount + 1;
    setScanCount(newCount);

    setTimeout(() => {
      setScanning(false);
      if (newCount % 2 === 1) {
        setResult("FAKE"); // 1st, 3rd = FAKE
      } else {
        setResult("REAL"); // 2nd, 4th = REAL
      }
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#000B1A] text-white pb-24 overflow-y-auto">

      {/* Status Bar */}
      <div className="flex justify-between items-center px-5 pt-2 text-xs">
        <span>{time}</span>
        <div className="flex gap-1"><span>📶</span><span>📡</span><span>🔋</span></div>
      </div>

      {/* Header Pill */}
      <div className="flex justify-center mt-2">
        <div className="bg-[#001F3A] px-4 py-1 rounded-full flex items-center gap-2 border border-cyan-500/30">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          <span className="text-xs font-semibold tracking-widest">CURRENCY SCANNER</span>
        </div>
      </div>

      {/* Scan Count */}
      <p className="text-center mt-1 text-sm text-cyan-400 font-medium">Scan #{scanCount || 1}</p>

      {/* Scanner Box - PURA NOTE DIKHEGA */}
      <div className="mx-4 mt-4">
        <div className="aspect-[2/1] bg-gradient-to-br from-cyan-500/20 to-blue-900/20 backdrop-blur-md rounded-2xl border-2 border-cyan-500/50 overflow-hidden relative shadow-2xl shadow-cyan-500/10">
          
          {!image &&!cameraOn && (
            <div className="flex flex-col items-center justify-center h-full">
              <ScanLine size={64} className="text-cyan-400 mb-4 animate-pulse" />
              <p className="text-lg font-semibold">Place Currency Note</p>
              <p className="text-sm text-gray-400 mt-2">Full note should be visible</p>
            </div>
          )}

          {cameraOn && (
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-contain bg-black" />
          )}

          {image && (
            <img src={image} alt="currency" className="w-full h-full object-contain bg-black" /> // 👈 object-contain se pura note dikhega
          )}

          {/* Scanning Line */}
          {scanning && (
            <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400 shadow-lg shadow-cyan-400/50 animate-[scan_2s_linear_infinite]"></div>
          )}
        </div>

        {/* Buttons - Tumhari image jaisa */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          {!cameraOn? (
            <button onClick={startCamera} className="bg-[#0A1A2F] border-cyan-500/30 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold hover:bg-cyan-500/20">
              <Camera size={18} /> Camera
            </button>
          ) : (
            <button onClick={capturePhoto} className="bg-red-500/20 border border-red-500/50 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold">
              <Camera size={18} /> Capture
            </button>
          )}
          
          <button onClick={() => fileInputRef.current.click()} className="bg-[#0A1A2F] border-cyan-500/30 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold hover:bg-cyan-500/20">
            <Upload size={18} /> Upload
          </button>
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
        </div>

        {image && (
          <div className="flex gap-3 mt-3">
            <button onClick={() => {setImage(null); setResult(null)}} className="flex-1 bg-gray-700/50 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold">
              <X size={18} /> Retake
            </button>
            <button onClick={scanCurrency} disabled={scanning} className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-3 rounded-xl shadow-lg shadow-cyan-500/50 disabled:opacity-50">
              {scanning? "Scanning..." : "Scan Now"}
            </button>
          </div>
        )}

        {/* Result Card */}
        {result && (
          <div className={`mt-4 p-4 rounded-2xl border backdrop-blur-md ${
            result === "REAL"? 'bg-green-500/20 border-green-500/50' : 'bg-red-500/20 border-red-500/50'
          }`}>
            <div className="flex items-center gap-3">
              {result === "REAL"? <CheckCircle size={28} className="text-green-400" /> : <AlertTriangle size={28} className="text-red-400" />}
              <div>
                <p className="font-bold text-lg">{result === "REAL"? "Original Note" : "Fake Note Detected!"}</p>
                <p className="text-xs text-gray-300">Confidence: {result === "REAL"? "98%" : "95%"}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}