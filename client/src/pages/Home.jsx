import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // LINE 3: YE ADD KIYA

export default function Home() {
  const [time, setTime] = useState("");
  const [homeData, setHomeData] = useState(null); // LINE 6: YE ADD KIYA
  const navigate = useNavigate();

  useEffect(() => {
    // 1. BACKEND SE DATA LANA - YE NAYA BLOCK ADD KIYA
    axios
     .get("http://localhost:5000/api/home")
     .then((res) => {
        setHomeData(res.data.data); // res.data kyunki backend me data ke andar hai
      })
     .catch((err) => {
        console.error(err);
      });

    // 2. TIME UPDATE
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

  return (
    <div className="min-h-screen bg-[#000B1A] flex items-center justify-center p-4">
      <div className="relative w-[393px] h-[852px] bg-[#000B1A] rounded- p-1 shadow-[0_0_60px_rgba(0,195,255,0.3)]">
        <div className="w-full h-full bg-[#000B1A] rounded-[2.8rem] flex flex-col relative text-white overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(0,195,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,195,255,0.05) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}>
          
          <div className="flex-1 overflow-y-auto p-5 pb-24">

            <div className="flex justify-between text-xs mb-2 px-1">
              <span>{time}</span>
              <div className="flex gap-1">📶 🔋</div>
            </div>

            <div className="flex justify-center mb-4">
              <div className="bg-[#001A33] border-cyan-500/30 px-4 py-1.5 rounded-full flex items-center gap-2 text-xs shadow-[0_0_15px_rgba(0,195,255,0.3)]">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_#4ade80]"></div>
                <span className="text-green-400">Shield On</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#001A33] border-cyan-500/30 rounded-2xl flex items-center justify-center shadow-[0_0_15px_rgba(0,195,255,0.2)]">
                  <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                  </svg>
                </div>
                <div>
                  <h2 className="font-bold text-lg flex items-center gap-1">ET Shield <span className="text-xs bg-cyan-500 text-black px-1.5 py-0.5 rounded">AI</span></h2>
                  <p className="text-xs text-cyan-300">Anti-Scam Protection</p>
                </div>
              </div>
              <div className="w-10 h-10 bg-[#001A33] border-cyan-500/30 rounded-xl flex items-center justify-center relative">
                🔔
                <div className="w-2 h-2 bg-red-500 rounded-full absolute top-2 right-2"></div>
              </div>
            </div>

            {/* CHANGE 3: YHA DYNAMIC DATA LAGAYA */}
            <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/30 rounded-2xl p-4 mb-6 flex justify-between items-center shadow-[0_0_20px_rgba(0,195,255,0.2)]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-5 h-5 bg-cyan-400 rounded-full flex items-center justify-center text-black">✓</div>
                  <h3 className="font-bold text-cyan-300">You Are Protected</h3>
                </div>
                <p className="text-xs text-cyan-200">Shield is actively monitoring</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-400">{homeData?.threatLevel || "Loading..."}</p>
                <p className="text-xs text-cyan-200">Threat Level</p>
              </div>
            </div>

           <div className="mt-6 flex flex-col gap-3 px-4">
            <button onClick={() => navigate("/incoming-call")} className="bg-cyan-600 p-3 rounded-xl text-white font-bold shadow-[0_0_15px_rgba(0,200,255,0.4)]">
              📞 Incoming Call
            </button>
            <button onClick={() => navigate("/threat-alert")} className="bg-red-600 p-3 rounded-xl text-white font-bold shadow-[0_0_15px_rgba(255,0,0,0.4)]">
              🚨 Threat Alert
            </button>
            <button onClick={() => navigate("/ai-analysis")} className="bg-purple-600 p-3 rounded-xl text-white font-bold shadow-[0_0_15px_rgba(150,0,255,0.4)]">
              🤖 AI Analysis
            </button>
          </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-[#001A33] border-cyan-500/30 rounded-2xl p-4">
                <div className="flex justify-between mb-3">
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">LIVE</span>
                  <span className="text-cyan-400">→</span>
                </div>
                <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-2">🎤</div>
                <h4 className="font-bold text-sm">Live Call Guard</h4>
                <p className="text-xs text-cyan-300">Real-time AI protection</p>
                <p className="text-xs mt-2 text-green-400">● Active</p>
              </div>

              <div className="bg-[#001A33] border-cyan-500/30 rounded-2xl p-4">
                <div className="flex justify-between mb-3">
                  <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full">AI</span>
                  <span className="text-cyan-400">→</span>
                </div>
                <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center mb-2">⬆️</div>
                <h4 className="font-bold text-sm">Upload & Scan</h4>
                <p className="text-xs text-cyan-300">Analyze any content</p>
                <p className="text-xs mt-2 text-blue-400">Ready</p>
              </div>

              <div className="bg-[#001A33] border border-cyan-500/30 rounded-2xl p-4">
                <div className="flex justify-between mb-3">
                  <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">AI</span>
                  <span className="text-cyan-400">→</span>
                </div>
                <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center mb-2">🕒</div>
                <h4 className="font-bold text-sm">History</h4>
                <p className="text-xs text-cyan-300">Past threat reports</p>
                <p className="text-xs mt-2 text-purple-400">Logs</p>
              </div>

              <div className="bg-[#001A33] border-cyan-500/30 rounded-2xl p-4">
                <div className="flex justify-between mb-3">
                  <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full">PRO</span>
                  <span className="text-cyan-400">→</span>
                </div>
                <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center mb-2">⚙️</div>
                <h4 className="font-bold text-sm">Settings</h4>
                <p className="text-xs text-cyan-300">Configure shield</p>
                <p className="text-xs mt-2 text-green-400">All good</p>
              </div>
            </div>

            {/* CHANGE 4: YHA BHI DYNAMIC DATA */}
            <div className="bg-red-500/10 border border-red-500/40 rounded-2xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-500/20 rounded-xl flex items-center justify-center">⚠️</div>
                <div>
                  <p className="font-bold text-sm">Scam Call Blocked</p>
                  <p className="text-xs text-cyan-300">{homeData?.lastAlert || "Loading..."}</p>
                </div>
              </div>
              <span className="bg-red-500/20 text-red-400 text-xs px-3 py-1 rounded-full font-bold">{homeData?.blockedCalls || 0}</span>
            </div>

          </div>

          <div className="absolute bottom-5 left-5 right-5 bg-[#001A33] border-cyan-500/30 rounded-2xl p-2 flex justify-around items-center shadow-[0_0_30px_rgba(0,195,255,0.3)]">
            <button className="flex flex-col items-center gap-1 bg-cyan-500/20 px-4 py-2 rounded-xl">
              <span className="text-xl">🛡️</span>
              <span className="text-xs text-cyan-300">Home</span>
            </button>
            <button className="flex flex-col items-center gap-1 px-4 py-2">
              <span className="text-xl text-cyan-500/50">⬆️</span>
              <span className="text-xs text-cyan-500/50">Scan</span>
            </button>
            <button className="flex flex-col items-center gap-1 px-4 py-2">
              <span className="text-xl text-cyan-500/50">🕒</span>
              <span className="text-xs text-cyan-500/50">History</span>
            </button>
            <button className="flex flex-col items-center gap-1 px-4 py-2">
              <span className="text-xl text-cyan-500/50">⚙️</span>
              <span className="text-xs text-cyan-500/50">Settings</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}