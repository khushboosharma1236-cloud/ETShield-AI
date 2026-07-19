import { NavLink } from "react-router-dom";
import { Home, BarChart3, History, Settings, ScanLine } from "lucide-react"; // 👈 ScanLine add karo

export default function BottomNav() {
  const navItems = [
    { path: "/home", icon: Home, label: "Home" },
    { path: "/analytics", icon: BarChart3, label: "Analytics" },
    { path: "/currency-scanner", icon: ScanLine, label: "Scanner" }, // 👈 YE LINE ADD KARO
    { path: "/history", icon: History, label: "History" },
    { path: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[390px] bg-[#0A1A2F]/80 backdrop-blur-xl border-t border-cyan-500/20">
      <div className="flex justify-around items-center h-16">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink 
            key={path} 
            to={path}
            className={({ isActive }) => 
              `flex flex-col items-center gap-1 text-xs ${
                isActive? 'text-cyan-400' : 'text-gray-500'
              }`
            }
          >
            <Icon size={22} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}