import { useState, useEffect } from "react";
import axios from "axios";
import { User, ChevronRight, Mic, Shield, Users, Moon, Bell, Globe, Lock, Phone, Star, HelpCircle, FileText, Trash2, LogOut, X } from "lucide-react";

export default function Settings() {
  const [time, setTime] = useState("9:41");
  const [name, setName] = useState("Rahul Sharma");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [savedMsg, setSavedMsg] = useState("");
  const [showSOS, setShowSOS] = useState(false); // popup ke liye

  const [toggles, setToggles] = useState({
    autoRecord: true, liveGuard: true, notifyFamily: false,
    darkMode: true, notifications: true, vpn: false,
  });

  // Emergency numbers
  const emergencyNumbers = [
    { name: "Police", number: "100", icon: "🚓" },
    { name: "Ambulance", number: "108", icon: "🚑" },
    { name: "Fire Brigade", number: "101", icon: "🚒" }
  ];

  const handleEmergencyClick = (service) => {
    // Fake location for demo
    const fakeLocation = "Lat: 28.6139, Long: 77.2090 - New Delhi, India";
    alert(`✅ ${service.name} ko message bhej diya!\n\nMessage: "Help needed! My location: ${fakeLocation}"\n\nCalling: ${service.number}`);
    setShowSOS(false);
  };

  // time wala
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // profile wala
  useEffect(() => {
    fetch("http://localhost:5000/api/auth/profile")
  .then(res => res.json())
  .then(data => {
        if(data.success && data.user){
          setName(data.user.name || "User")
          setEmail(data.user.email || "")
          setPhone("+91 " + data.user.phone)
        }
      })
  .catch(err => console.log("Profile fetch error:", err));
  }, []);

  // settings wala
  useEffect(() => {
    fetch("http://localhost:5000/api/settings/get")
 .then(res => res.json())
 .then(data => {
        if(data.success && data.toggles){
          setToggles(data.toggles)
        }
      })
 .catch(err => console.log("Settings fetch error:", err));
  }, []);

  const handleToggle = async (key) => {
    const newToggles = {...toggles, [key]:!toggles[key] };
    setToggles(newToggles);
    try {
      await axios.post('http://localhost:5000/api/settings/toggles', {
        [key]: newToggles[key]
      });
      setSavedMsg("✓ Setting Saved");
      setTimeout(() => setSavedMsg(""), 2000);
    } catch(err) {
      setSavedMsg("❌ Error Saving");
      setTimeout(() => setSavedMsg(""), 2000);
    }
  };

  const ToggleSwitch = ({ isOn, onToggle, color = "bg-cyan-500" }) => (
    <button
      onClick={onToggle}
      className={`w-12 h-6 rounded-full flex items-center transition-all duration-300 ${isOn? color : 'bg-gray-600'} ${isOn? 'shadow-lg shadow-cyan-500/50' : ''}`}
    >
      <div className={`w-5 h-5 bg-white rounded-full transform transition-transform duration-300 ${isOn? 'translate-x-6' : 'translate-x-1'}`}></div>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#000B1A] text-white pb-24 overflow-y-auto">

      {/* SAVED POPUP */}
      {savedMsg &&
        <div className="fixed top-16 left-1/2 -translate-x-1/2 bg-green-500 text-black px-5 py-2 rounded-full text-xs font-bold z-50 animate-pulse">
          {savedMsg}
        </div>
      }

     {/* EMERGENCY SOS POPUP - THEME MATCH */}
      {showSOS && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gradient-to-br from-[#001F3A] to-[#000B1A] p-5 rounded-2xl w-[90%] max-w-sm border-cyan-500/30 shadow-lg shadow-cyan-500/20">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                🚨 Emergency Services
              </h3>
              <button onClick={() => setShowSOS(false)} className="text-gray-400 hover:text-cyan-400">
                <X size={20} />
              </button>
            </div>
            
            <p className="text-xs text-gray-400 mb-4 text-center">Select service to send location & alert</p>

            {emergencyNumbers.map((service) => (
              <button 
                key={service.name}
                onClick={() => handleEmergencyClick(service)}
                className="w-full p-3 my-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 hover:border-cyan-400 rounded-xl flex items-center gap-3 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <span className="text-2xl">{service.icon}</span>
                <div className="text-left">
                  <p className="font-bold text-white">{service.name}</p>
                  <p className="text-xs text-cyan-300">Call: {service.number}</p>
                </div>
              </button>
            ))}

            <button 
              onClick={() => setShowSOS(false)}
              className="w-full p-2 mt-3 bg-[#001F3A] border-cyan-500/20 rounded-lg text-sm text-gray-300 hover:text-cyan-400 hover:border-cyan-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Status Bar */}
      <div className="flex justify-between items-center px-5 pt-2 text-xs">
        <span>{time}</span>
        <div className="flex gap-1">
          <span>📶</span><span>📡</span><span>🔋</span>
        </div>
      </div>

      {/* Settings Pill */}
      <div className="flex justify-center mt-2">
        <div className="bg-[#001F3A] px-4 py-1 rounded-full flex items-center gap-2 border-cyan-500/30">
          <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
          <span className="text-xs font-semibold tracking-widest">SETTINGS</span>
        </div>
      </div>

      {/* Profile Card */}
      <div className="mx-4 mt-4 p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-900/20 backdrop-blur-md border-cyan-500/30 shadow-lg shadow-cyan-500/10">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
            <User size={28} className="text-black" />
          </div>
          <div>
            <h2 className="font-bold text-lg">{name}</h2>
            <p className="text-xs text-gray-400">{email}</p>
            <p className="text-xs text-gray-400">{phone}</p>
          </div>
        </div>
      </div>

      {/* PROTECTION SECTION */}
      <div className="mx-4 mt-4">
        <h3 className="text-xs font-bold text-gray-400 mb-2 px-2">PROTECTION</h3>
        <div className="rounded-2xl bg-[#001F3A] border-cyan-500/20">
          <SettingItem icon={<Mic size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="Auto Recording" desc="Record calls automatically" right={<ToggleSwitch isOn={toggles.autoRecord} onToggle={() => handleToggle('autoRecord')} />} />
          <SettingItem icon={<Shield size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="Live Call Guard" desc="Real-time threat detection" right={<ToggleSwitch isOn={toggles.liveGuard} onToggle={() => handleToggle('liveGuard')} />} />
          <SettingItem icon={<Users size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="Family Notification" desc="Alert emergency contacts" right={<ToggleSwitch isOn={toggles.notifyFamily} onToggle={() => handleToggle('notifyFamily')} />} />
        </div>
      </div>

      {/* PREFERENCES SECTION */}
      <div className="mx-4 mt-4">
        <h3 className="text-xs font-bold text-gray-400 mb-2 px-2">PREFERENCES</h3>
        <div className="rounded-2xl bg-[#001F3A] border-cyan-500/20">
          <SettingItem icon={<Moon size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="Dark Mode" desc="Eye protection theme" right={<ToggleSwitch isOn={toggles.darkMode} onToggle={() => handleToggle('darkMode')} />} />
          <SettingItem icon={<Bell size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="Notifications" desc="Push alerts" right={<ToggleSwitch isOn={toggles.notifications} onToggle={() => handleToggle('notifications')} />} />
          <SettingItem icon={<Globe size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="VPN Protection" desc="Secure browsing" right={<ToggleSwitch isOn={toggles.vpn} onToggle={() => handleToggle('vpn')} />} />
        </div>
      </div>

      {/* ACCOUNT SECTION */}
      <div className="mx-4 mt-4">
        <h3 className="text-xs font-bold text-gray-400 mb-2 px-2">ACCOUNT</h3>
        <div className="rounded-2xl bg-[#001F3A] border border-cyan-500/20">
          <ListItem icon={<Lock size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="Privacy Policy" desc="Data protection info" />
          
          {/* YAHAN CHANGE KIYA - ONCLICK ADD KIYA */}
          <div onClick={() => setShowSOS(true)}>
            <ListItem
              icon={<Phone size={20} className="text-red-400" />}
              iconBg="bg-red-500/10"
              title="Emergency Contact"
              desc="Send SOS"
            />
          </div>

          <ListItem icon={<Star size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="Rate Us" desc="Give feedback" />
          <ListItem icon={<HelpCircle size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="Help & Support" desc="Get assistance" />
          <ListItem icon={<FileText size={20} className="text-cyan-400" />} iconBg="bg-cyan-500/10" title="Terms of Service" desc="Read terms" />
          <ListItem icon={<Trash2 size={20} className="text-red-400" />} iconBg="bg-red-500/10" title="Clear History" desc="Delete all data" textColor="text-red-400" />
          <ListItem icon={<LogOut size={20} className="text-red-400" />} iconBg="bg-red-500/10" title="Sign Out" desc="Logout account" textColor="text-red-400" />
        </div>
      </div>

    </div>
  );
}

const SettingItem = ({ icon, iconBg, title, desc, right }) => (
  <div className="flex items-center justify-between p-3 border-b border-cyan-500/10 last:border-0">
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}>{icon}</div>
      <div>
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-xs text-gray-400">{desc}</p>
      </div>
    </div>
    {right}
  </div>
);

const ListItem = ({ icon, iconBg, title, desc, textColor = "text-white" }) => (
  <div className="flex items-center justify-between p-3 border-b border-cyan-500/10 last:border-0">
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}>{icon}</div>
      <div>
        <p className={`font-semibold text-sm ${textColor}`}>{title}</p>
        <p className="text-xs text-gray-400">{desc}</p>
      </div>
    </div>
    <ChevronRight size={18} className="text-gray-500" />
  </div>
);