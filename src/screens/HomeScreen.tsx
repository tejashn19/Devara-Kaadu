import { Link } from "react-router-dom";
import { MapPin, Camera, Info, ShieldAlert, Sparkles, BookOpen } from "lucide-react";
import { Logo } from "../components/Logo";
import { useAuth } from "../components/AuthContext";

export function HomeScreen() {
  const { logout } = useAuth();
  
  return (
    <div className="flex flex-col min-h-full">
      {/* Header / Hero */}
      <div className="bg-forest-700 text-cream p-6 rounded-b-3xl shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-4 -translate-y-4">
          <Logo size={120} />
        </div>
        
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-serif font-bold mt-4 relative z-10">Devara-Kaadu</h1>
            <p className="text-forest-100 mt-1 font-medium italic relative z-10">Where Faith Meets Forest</p>
          </div>
          <button 
            onClick={logout}
            className="text-forest-100 hover:text-white bg-forest-900/30 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm relative z-10 mt-4"
          >
            Logout
          </button>
        </div>
        
        <div className="mt-8 bg-forest-900/40 p-4 rounded-xl border border-forest-500/30 backdrop-blur-sm">
          <div className="flex items-center space-x-2 text-forest-100 mb-2">
            <Sparkles size={16} />
            <span className="text-sm font-semibold uppercase tracking-wider">Today's Wisdom</span>
          </div>
          <p className="text-sm font-serif text-cream leading-relaxed">
            "A single tree in the sacred grove is worth more than a thousand planted elsewhere. It holds the prayers of generations."
          </p>
        </div>
      </div>

      {/* Main Actions */}
      <div className="p-6 grid grid-cols-2 gap-4">
        <Link to="/scan" className="col-span-2 bg-gradient-to-br from-forest-500 to-forest-700 p-5 rounded-2xl shadow-sm text-cream flex items-center justify-between group">
          <div>
            <h2 className="text-xl font-bold font-serif mb-1">Identify Species</h2>
            <p className="text-forest-100 text-sm">Scan with AI to map flora</p>
          </div>
          <div className="bg-white/20 p-3 rounded-full group-hover:bg-white/30 transition-colors">
            <Camera size={28} className="text-cream" />
          </div>
        </Link>
        
        <Link to="/directory" className="bg-white p-4 rounded-2xl shadow-sm border border-earth-500/10 flex flex-col items-start gap-3">
          <div className="bg-forest-50 p-2.5 rounded-lg text-forest-700">
            <MapPin size={24} />
          </div>
          <div>
            <h3 className="font-bold text-earth-700">Explore Groves</h3>
            <p className="text-xs text-earth-500 mt-0.5">Find nearby sacred sites</p>
          </div>
        </Link>

        <Link to="/legends" className="bg-white p-4 rounded-2xl shadow-sm border border-earth-500/10 flex flex-col items-start gap-3">
          <div className="bg-earth-50 p-2.5 rounded-lg text-earth-700">
             <BookOpen size={24} />
          </div>
          <div>
            <h3 className="font-bold text-earth-700">Myths & Legends</h3>
            <p className="text-xs text-earth-500 mt-0.5">Stories of the forest</p>
          </div>
        </Link>
        
        <Link to="/database" className="col-span-2 bg-cream p-4 rounded-2xl shadow-sm border border-earth-500/20 flex flex-col items-start gap-2">
          <div className="flex items-center gap-3 w-full">
            <div className="bg-forest-100 p-2.5 rounded-lg text-forest-700">
               <Info size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-earth-700">Species Database</h3>
              <p className="text-xs text-earth-500">Search native Karnataka flora</p>
            </div>
          </div>
        </Link>
      </div>

      <div className="px-6 pb-6">
        <Link to="/alert" className="w-full bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <ShieldAlert size={20} />
            <span className="font-semibold text-sm">Report Conservation Threat</span>
          </div>
        </Link>
      </div>
      
    </div>
  );
}
