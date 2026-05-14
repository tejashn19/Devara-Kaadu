import { Link, useLocation } from "react-router-dom";
import { Home, Compass, Scan, BookOpen, AlertTriangle } from "lucide-react";

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Groves", path: "/directory", icon: Compass },
    { name: "Scan", path: "/scan", icon: Scan },
    { name: "Legends", path: "/legends", icon: BookOpen },
    { name: "Alert", path: "/alert", icon: AlertTriangle },
  ];

  return (
    <div className="absolute bottom-0 w-full bg-cream shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] border-t border-earth-500/20 z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                isActive ? "text-forest-700" : "text-earth-500"
              }`}
            >
              <div
                className={`p-1 rounded-full ${
                  isActive ? "bg-forest-100" : "bg-transparent"
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
