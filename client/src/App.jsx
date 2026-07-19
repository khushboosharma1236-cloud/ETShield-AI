import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import Login from "./pages/Login";
import Otp from "./pages/Otp";
import Home from "./pages/Home";
import Analytics from "./pages/Analytics";
import History from "./pages/History";
import Settings from "./pages/Settings";
import AIAnalysis from "./pages/AIAnalysis";
import ThreatAlert from "./pages/ThreatAlert";
import IncomingCall from "./pages/IncomingCall";
import CurrencyScanner from "./pages/CurrencyScanner";
import BottomNav from "./components/BottomNav";
import Report from"./pages/Report";

function App() {
  return (
    <Router>
      {/* YE WALA DIV ADD KIYA - Phone frame */}
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-[390px] h-[844px] bg-[#000B1A] overflow-hidden relative border-8 border-gray-900 rounded-[3rem] shadow-2xl shadow-cyan-500/20">
          
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/login" element={<Login />} />
            <Route path="/otp" element={<Otp />} />
            
            <Route path="/home" element={<><Home /><BottomNav /></>} />
            <Route path="/analytics" element={<><Analytics /><BottomNav /></>} />
            <Route path="/history" element={<><History /><BottomNav /></>} />
            <Route path="/settings" element={<><Settings /><BottomNav /></>} />
            <Route path="/ai-analysis" element={<><AIAnalysis /><BottomNav /></>} />
            <Route path="/threat-alert" element={<><ThreatAlert /><BottomNav /></>} />
            <Route path="/incoming-call" element={<><IncomingCall /><BottomNav /></>} />
            <Route path="/currency-scanner" element={<><CurrencyScanner /><BottomNav /></>} />
            <Route path="/report" element={<Report />} />
          </Routes>

        </div>
      </div>
    </Router>
  );
}

export default App;