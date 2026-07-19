import axios from "axios";
import { useState, useEffect } from "react";

export default function History() {
  const [time, setTime] = useState("9:41");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [calls, setCalls] = useState([]);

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

  useEffect(() => {
  axios
    .get("http://localhost:5000/api/history")
    .then((res) => {
      setCalls(res.data.history);
    })
    .catch((err) => {
      console.error(err);
    });
}, []);

  

  const filteredCalls = calls.filter(call => {
    const matchesSearch = call.number.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || call.type === filter;
    return matchesSearch && matchesFilter;
  });

  const groupedCalls = filteredCalls.reduce((acc, call) => {
    if (!acc[call.date]) acc[call.date] = [];
    acc[call.date].push(call);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#050A1A] flex items-center justify-center p-4">
      <div className="relative w-[393px] h-[847px] bg-[#050A1A] rounded-[3.5rem] p- shadow-[0_0_80px_rgba(0,200,255,0.5)] border-2 border-cyan-400/40">
        <div className="w-full h-full bg-gradient-to-b from-[#0A1A3A] via-[#0A1629] to-[#050A1A] rounded-[2.8rem] flex-col relative text-white overflow-y-auto">

          {/* STATUS BAR */}
          <div className="flex justify-between items-center px-6 pt-4 pb-2 sticky top-0 bg-[#0A1A3A]/80 backdrop-blur-md z-10">
            <p className="text-sm font-bold">{time}</p>
            <div className="flex items-center gap-1 text-xs"><span>📶</span><span>📶</span><span>🔋</span></div>
          </div>

          <div className="px-4 pb-4">
            {/* CALL HISTORY BADGE */}
            <div className="flex justify-center mb-3 mt-2">
              <div className="bg-cyan-500/20 backdrop-blur-md border-cyan-400/40 px-5 py-2 rounded-full flex items-center gap-2 text-xs font-bold shadow-[0_0_15px_rgba(0,200,255,0.4)]">
                📞 CALL HISTORY
              </div>
            </div>

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,200,255,0.6)]">
                  <span className="text-xl">📞</span>
                </div>
                <div>
                  <p className="font-bold text-lg">Call History</p>
                  <p className="text-xs text-cyan-300">ET Shield AI - 12 records</p>
                </div>
              </div>
              <button className="w-9 h-9 bg-cyan-500/10 backdrop-blur-md border-cyan-400/20 rounded-xl flex items-center justify-center">
                <span>🔍</span>
              </button>
            </div>

            {/* 3 STAT CARDS */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-cyan-500/10 backdrop-blur-md border-cyan-400/30 rounded-2xl p-3 text-center">
                <p className="text-2xl font-bold text-cyan-400">12</p>
                <p className="text-xs text-cyan-300">Total</p>
              </div>
              <div className="bg-red-500/10 backdrop-blur-md border-red-400/30 rounded-2xl p-3 text-center">
                <p className="text-2xl font-bold text-red-400">7</p>
                <p className="text-xs text-red-300">Scam</p>
              </div>
              <div className="bg-green-500/10 backdrop-blur-md border-green-400/30 rounded-2xl p-3 text-center">
                <p className="text-2xl font-bold text-green-400">5</p>
                <p className="text-xs text-green-300">Safe</p>
              </div>
            </div>

            {/* SEARCH */}
            <div className="bg-cyan-500/5 backdrop-blur-md border-cyan-400/20 rounded-2xl p-3 mb-3 flex items-center gap-2">
              <span className="text-cyan-400">🔍</span>
              <input
                type="text"
                placeholder="Search number, category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none flex-1 text-sm placeholder-gray-500"
              />
            </div>

            {/* FILTER TABS */}
            <div className="flex gap-2 mb-4">
              {['All', 'Scam', 'Safe'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 ${
                    filter === tab
              ? 'bg-cyan-600 text-white shadow-[0_0_15px_rgba(0,200,255,0.5)]'
                    : 'bg-cyan-500/10 backdrop-blur-md border-cyan-400/20 text-cyan-300'
                  }`}
                >
                  {tab === 'Scam' && '🚨'}{tab === 'Safe' && '✅'}{tab}
                </button>
              ))}
            </div>

            {/* CALL LIST */}
            {Object.entries(groupedCalls).map(([date, dateCalls]) => (
              <div key={date} className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs text-cyan-400 font-bold">{date.toUpperCase()}</p>
                  <p className="text-xs text-gray-400">{dateCalls.length} calls</p>
                </div>

                {dateCalls.map(call => (
                  <div key={call.id} className={`bg-cyan-500/5 backdrop-blur-md border rounded-2xl p-3 mb-2 flex items-center justify-between hover:border-cyan-400/40 transition-all ${
                    call.type === 'Scam'? 'border-red-500/30' : 'border-green-500/30'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        call.type === 'Scam'? 'bg-red-500/20' : 'bg-green-500/20'
                      }`}>
                        <span className="text-lg">{call.type === 'Scam'? '📵' : '📞'}</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm">{call.number}</p>
                        <p className="text-xs text-gray-400">{call.date} · {call.time} · {call.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                        call.type === 'Scam'
                         ? 'bg-red-600/30 text-red-400 border-red-500/40'
                          : 'bg-green-600/30 text-green-400 border-green-500/40'
                      }`}>
                        {call.type}
                      </div>
                      <span className="text-gray-500">›</span>
                    </div>
                  </div>
                ))}
              </div>
            ))}

            {/* ET SHIELD BAR */}
            <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 backdrop-blur-md border-cyan-400/30 rounded-2xl p-3 flex justify-between items-center mt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">🛡️</div>
                <div>
                  <p className="font-bold text-sm">ET Shield AI Protection ON</p>
                  <p className="text-xs text-cyan-300">Real-time scan active</p>
                </div>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}