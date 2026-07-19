import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function Analytics() {
  const [time, setTime] = useState("9:41");
  const [activeTab, setActiveTab] = useState("Keywords");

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

  // Data
  const fraudData = [
    { name: 'OTP', count: 5, color: '#EF4444', label: '5x', risk: 'Critical Risk' },
    { name: 'Police', count: 4, color: '#F97316', label: '4x', risk: 'High Risk' },
    { name: 'Bank', count: 3, color: '#EAB308', label: '3x', risk: 'High Risk' },
    { name: 'Link', count: 2, color: '#06B6D4', label: '2x', risk: 'Medium Risk' },
  ];

  const keywords = [
    { name: 'OTP', icon: '🔐', risk: 'Critical Risk', detections: 5, percent: 36, color: 'bg-red-500', text: 'text-red-400' },
    { name: 'Police', icon: '🚨', risk: 'High Risk', detections: 4, percent: 29, color: 'bg-orange-500', text: 'text-orange-400' },
    { name: 'Bank', icon: '🏦', risk: 'High Risk', detections: 3, percent: 21, color: 'bg-yellow-500', text: 'text-yellow-400' },
    { name: 'Link', icon: '🔗', risk: 'Medium Risk', detections: 2, percent: 14, color: 'bg-cyan-500', text: 'text-cyan-400' },
  ];

  const weeklyData = [
    { day: 'Mon', calls: 2, msgs: 1 },
    { day: 'Tue', calls: 4, msgs: 2 },
    { day: 'Wed', calls: 1, msgs: 1 },
    { day: 'Thu', calls: 5, msgs: 3 },
    { day: 'Fri', calls: 3, msgs: 2 },
    { day: 'Sat', calls: 6, msgs: 4 },
    { day: 'Sun', calls: 2, msgs: 1 },
  ];

  const peakDays = [
    { day: 'Saturday', level: 85, color: 'bg-red-500', num: 1 },
    { day: 'Thursday', level: 70, color: 'bg-orange-500', num: 2 },
    { day: 'Friday', level: 55, color: 'bg-yellow-500', num: 3 },
  ];

  const sources = [
    { name: 'Phone Calls', icon: '📞', count: 24, percent: 47, color: 'bg-red-500' },
    { name: 'SMS', icon: '💬', count: 12, percent: 24, color: 'bg-orange-500' },
    { name: 'WhatsApp', icon: '💚', count: 10, percent: 20, color: 'bg-yellow-500' },
    { name: 'Email', icon: '📧', count: 5, percent: 10, color: 'bg-cyan-500' },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0A1629]/90 backdrop-blur-md border-cyan-400/40 p-3 rounded-xl shadow-[0_0_20px_rgba(0,200,255,0.4)]">
          <p className="text-xs text-cyan-300 flex items-center gap-1">
            {data.name === 'OTP' && '🔐'}{data.name === 'Police' && '🚨'}{data.name === 'Bank' && '🏦'}{data.name === 'Link' && '🔗'}
            {data.name}
          </p>
          <p className="text-lg font-bold text-yellow-400">{data.count}x</p>
          <p className="text-xs text-red-400">{data.risk}</p>
        </div>
      );
    }
    return null;
  };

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
            {/* ANALYTICS BADGE */}
            <div className="flex justify-center mb-3 mt-2">
              <div className="bg-cyan-500/20 backdrop-blur-md border-cyan-400/40 px-5 py-2 rounded-full flex items-center gap-2 text-xs font-bold shadow-[0_0_15px_rgba(0,200,255,0.4)]">
                ⚡ ANALYTICS
              </div>
            </div>

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,200,255,0.6)]">
                  <span className="text-xl">📈</span>
                </div>
                <div>
                  <p className="font-bold text-lg">Analytics</p>
                  <p className="text-xs text-cyan-300">ET Shield AI - Threat Intelligence</p>
                </div>
              </div>
              <div className="bg-cyan-500/10 backdrop-blur-md border-cyan-400/20 px-3 py-1 rounded-full text-xs">
                🕒 Last 30 days
              </div>
            </div>

            {/* 2 STAT CARDS - Changes with tab */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {activeTab === 'Keywords' && (
                <>
                  <div className="bg-red-500/10 backdrop-blur-md border-red-500/30 rounded-2xl p-3">
                    <p className="text-2xl font-bold text-red-400">24</p>
                    <p className="text-xs text-red-300 font-bold">Scam Calls</p>
                  </div>
                  <div className="bg-orange-500/10 backdrop-blur-md border-orange-500/30 rounded-2xl p-3">
                    <p className="text-2xl font-bold text-orange-400">18</p>
                    <p className="text-xs text-orange-300 font-bold">Fake Messages</p>
                  </div>
                </>
              )}
              <div className="bg-yellow-500/10 backdrop-blur-md border-yellow-500/30 rounded-2xl p-3">
                <p className="text-2xl font-bold text-yellow-400">9</p>
                <p className="text-xs text-yellow-300 font-bold">Fraud Links</p>
              </div>
              <div className="bg-green-500/10 backdrop-blur-md border-green-500/30 rounded-2xl p-3">
                <p className="text-2xl font-bold text-green-400">98%</p>
                <p className="text-xs text-green-300 font-bold">Safety Score</p>
              </div>
            </div>

            {/* TABS */}
            <div className="flex gap-2 mb-4 sticky top-14 bg-[#0A1A3A]/80 backdrop-blur-md z-10 py-2">
              {['Keywords', 'Weekly', 'Sources'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                    activeTab === tab
                ? 'bg-cyan-600 text-white shadow-[0_0_15px_rgba(0,200,255,0.5)]'
                    : 'bg-cyan-500/10 backdrop-blur-md border-cyan-400/20 text-cyan-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* KEYWORDS TAB */}
            {activeTab === 'Keywords' && (
              <>
                <div className="bg-cyan-500/5 backdrop-blur-md border-cyan-400/20 rounded-2xl p-4 mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-xs text-cyan-400 font-bold">FRAUD KEYWORDS</p>
                    <div className="bg-red-600/30 px-2 py-1 rounded-full text-xs">⚠️ 14 total</div>
                  </div>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={fraudData}>
                        <XAxis dataKey="name" stroke="#06B6D4" fontSize={12} />
                        <YAxis stroke="#06B6D4" fontSize={10} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                          {fraudData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                    <div className="flex justify-around mt-1">
                      {fraudData.map((item) => (<p key={item.name} className={`text-xs font-bold ${item.color.replace('bg-', 'text-')}`}>{item.label}</p>))}
                    </div>
                  </div>
                </div>

                <div className="bg-cyan-500/5 backdrop-blur-md border-cyan-400/20 rounded-2xl p-4 mb-4">
                  <p className="text-xs text-cyan-400 font-bold mb-3">KEYWORD BREAKDOWN</p>
                  {keywords.map((item) => (
                    <div key={item.name} className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <p className="font-bold text-sm flex items-center gap-2">{item.icon} {item.name}</p>
                        <p className={`font-bold text-sm ${item.text}`}>{item.percent}%</p>
                      </div>
                      <p className="text-xs text-gray-400 mb-1">{item.risk} · {item.detections} detections</p>
                      <div className="w-full bg-black/40 rounded-full h-1.5">
                        <div className={`${item.color} h-1.5 rounded-full`} style={{width: `${item.percent}%`}}></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-red-500/10 backdrop-blur-md border-red-500/30 rounded-2xl p-3 mb-4">
                  <p className="text-xs font-bold text-red-400 mb-1">⚠️ AI Insight</p>
                  <p className="text-xs text-red-300">"OTP" is the most frequently used scam keyword this month.</p>
                </div>
              </>
            )}

            {/* WEEKLY TAB */}
            {activeTab === 'Weekly' && (
              <>
                <div className="bg-cyan-500/5 backdrop-blur-md border-cyan-400/20 rounded-2xl p-4 mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <p className="text-xs text-cyan-400 font-bold">SCAM ACTIVITY</p>
                      <p className="text-sm font-bold">This Week</p>
                    </div>
                    <div className="flex gap-3 text-xs">
                      <span className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded-full"></div>Calls</span>
                      <span className="flex items-center gap-1"><div className="w-2 h-2 bg-cyan-500 rounded-full"></div>Msgs</span>
                    </div>
                  </div>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyData}>
                        <XAxis dataKey="day" stroke="#06B6D4" fontSize={12} />
                        <YAxis stroke="#06B6D4" fontSize={10} />
                        <Tooltip />
                        <Bar dataKey="calls" fill="#EF4444" radius={[4,4,0,0]} />
                        <Bar dataKey="msgs" fill="#06B6D4" radius={[4,4,0,0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-cyan-500/5 backdrop-blur-md border-cyan-400/20 rounded-2xl p-4 mb-4">
                  <p className="text-xs text-cyan-400 font-bold mb-3">PEAK THREAT DAYS</p>
                  {peakDays.map((item) => (
                    <div key={item.day} className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full ${item.color} flex items-center justify-center text-xs font-bold`}>{item.num}</div>
                        <p className="font-bold text-sm">{item.day}</p>
                      </div>
                      <div className="w-24 bg-black/40 rounded-full h-1.5">
                        <div className={`${item.color} h-1.5 rounded-full`} style={{width: `${item.level}%`}}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* SOURCES TAB */}
            {activeTab === 'Sources' && (
              <>
                <div className="bg-cyan-500/5 backdrop-blur-md border-cyan-400/20 rounded-2xl p-4 mb-4">
                  <p className="text-xs text-cyan-400 font-bold mb-3">SCAM SOURCES</p>
                  {sources.map((item) => (
                    <div key={item.name} className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <p className="font-bold text-sm flex items-center gap-2">{item.icon} {item.name}</p>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-sm">{item.count}</p>
                          <div className="bg-red-600/30 px-2 py-0.5 rounded-full text-xs">{item.percent}%</div>
                        </div>
                      </div>
                      <div className="w-full bg-black/40 rounded-full h-1.5">
                        <div className={`${item.color} h-1.5 rounded-full`} style={{width: `${item.percent}%`}}></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-cyan-500/5 backdrop-blur-md border-cyan-400/20 rounded-2xl p-4 mb-4">
                  <p className="text-xs text-cyan-400 font-bold mb-3">MONTHLY SUMMARY</p>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-red-500/10 rounded-xl p-2 text-center">
                      <p className="text-lg font-bold text-red-400">51</p>
                      <p className="text-xs text-gray-400">Total Threats</p>
                    </div>
                    <div className="bg-green-500/10 rounded-xl p-2 text-center">
                      <p className="text-lg font-bold text-green-400">49</p>
                      <p className="text-xs text-gray-400">Blocked</p>
                    </div>
                    <div className="bg-yellow-500/10 rounded-xl p-2 text-center">
                      <p className="text-lg font-bold text-yellow-400">2</p>
                      <p className="text-xs text-gray-400">Missed</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ET SHIELD - LAST */}
            <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 backdrop-blur-md border-cyan-400/30 rounded-2xl p-3 flex justify-between items-center mb-4">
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