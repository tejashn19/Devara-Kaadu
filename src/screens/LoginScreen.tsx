import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import { Logo } from "../components/Logo";
import { useAuth } from "../components/AuthContext";

export function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login();
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-cream justify-center p-6">
      <div className="flex flex-col items-center mb-10 text-forest-700">
        <Logo size={64} className="mb-4" />
        <h1 className="text-3xl font-serif font-bold text-center">Devara-Kaadu</h1>
        <p className="text-forest-900 mt-2 font-medium italic text-center">Where Faith Meets Forest</p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-earth-500/10">
        <h2 className="text-xl font-bold text-earth-900 mb-6 text-center">Welcome Back</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-earth-500 uppercase mb-1">Email</label>
            <div className="relative">
              <input 
                required 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email" 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-forest-500 focus:ring-1 focus:ring-forest-500" 
              />
              <Mail className="absolute left-3 top-3.5 text-earth-400" size={16} />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-earth-500 uppercase mb-1">Password</label>
            <div className="relative">
              <input 
                required 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password" 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-forest-500 focus:ring-1 focus:ring-forest-500" 
              />
              <Lock className="absolute left-3 top-3.5 text-earth-400" size={16} />
            </div>
            <div className="text-right mt-2">
              <Link to="/forgot-password" className="text-xs font-semibold text-forest-700">Forgot Password?</Link>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-forest-700 text-cream font-bold rounded-xl py-3 mt-4 shadow-md hover:bg-forest-800 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-earth-500 mt-6 md:mt-8">
          Don't have an account? <Link to="/signup" className="font-bold text-forest-700">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
