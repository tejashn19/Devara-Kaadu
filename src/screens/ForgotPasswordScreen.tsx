import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";

export function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-cream p-6 pt-12">
      <Link to="/login" className="inline-flex items-center text-earth-500 mb-8 hover:text-earth-900 transition font-medium">
        <ArrowLeft size={16} className="mr-2" />
        Back to Login
      </Link>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-earth-500/10">
        <h2 className="text-2xl font-serif font-bold text-earth-900 mb-3">Reset Password</h2>
        
        {submitted ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="w-16 h-16 bg-forest-50 rounded-full flex items-center justify-center mb-4 text-forest-600">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-lg font-bold text-earth-900 mb-2">Check your email</h3>
            <p className="text-sm text-earth-600 mb-6">
              We've sent a password reset link to <br/>
              <span className="font-medium text-forest-700">{email}</span>
            </p>
            <Link to="/login" className="w-full bg-forest-700 text-cream font-bold rounded-xl py-3 shadow-md hover:bg-forest-800 transition block text-center">
              Return to Login
            </Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-earth-600 mb-6 leading-relaxed">
              Enter the email address associated with your account and we'll send you a link to reset your password.
            </p>
            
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

              <button 
                type="submit" 
                className="w-full bg-forest-700 text-cream font-bold rounded-xl py-3 mt-4 shadow-md hover:bg-forest-800 transition"
              >
                Send Reset Link
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
