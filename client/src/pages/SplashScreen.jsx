import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => navigate("/login"), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 50); // 5 second total
    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#000B1A] flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIHN0cm9rZT0iIzAwMzNGRiIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

      {/* Phone Frame */}
      <div className="relative w-[350px] h-[750px] bg-gradient-to-b from-[#0055FF] via-[#0033CC] to-[#001A33] rounded-[3rem] p-1 shadow-[0_0_50px_rgba(0,85,255,0.5)]">
        <div className="w-full h-full bg-[#001A33] rounded-[2.8rem] flex-col items-center justify-center text-white p-6 relative">
          
          {/* Notch */}
          <div className="absolute top-2 w-32 h-7 bg-black rounded-b-3xl"></div>

          {/* Glow Logo */}
          <div className="w-28 h-28 bg-gradient-to-br from-[#0055FF] to-[#00CCFF] rounded-3xl flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(0,204,255,0.6)]">
            <div className="w-16 h-16 border-2 border-white/80 rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold mb-1">ET Shield</h1>
          <div className="bg-cyan-400 text-black text-xs font-bold px-4 py-1 rounded-full mb-3">
            AI POWERED
          </div>
          <p className="text-sm text-blue-200 mb-6">AI Powered Anti-Scam Shield</p>

          {/* 3 Tags */}
          <div className="flex gap-2 mb-2">
            <span className="bg-blue-600/30 border-blue-400/30 px-3 py-1 rounded-full text-xs">Real-Time Detection</span>
            <span className="bg-blue-600/30 border-blue-400/30 px-3 py-1 rounded-full text-xs">Call Guard</span>
          </div>
          <span className="bg-blue-600/30 border-blue-400/30 px-3 py-1 rounded-full text-xs mb-8">Smart Scan</span>

          {/* Loading Box */}
          <div className="w-full bg-[#0A1E40]/60 backdrop-blur-md rounded-xl p-4 border-blue-500/30">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-blue-200">Initializing AI Engine...</span>
              <span className="text-cyan-400">{progress}%</span>
            </div>
            <div className="w-full bg-[#000B1A] rounded-full h-1.5 mb-3">
              <div 
                className="bg-gradient-to-r from-cyan-400 to-blue-400 h-1.5 rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: `${i*0.2}s`}}></div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p className="text-[10px] text-blue-400 mt-6">VERSION 1.0.0 - HACKATHON EDITION</p>
        </div>
      </div>
    </div>
  );
}