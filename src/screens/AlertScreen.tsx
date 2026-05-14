import { useState, type FormEvent } from "react";
import { AlertTriangle, MapPin, Camera, CheckCircle2 } from "lucide-react";

const mockFeed = [
  { id: 1, grove: "Pilivala Kaavu", issue: "Plastic Dumping", time: "2 hours ago", status: "Reported" },
  { id: 2, grove: "Nagarabana Udupi", issue: "Encroachment", time: "1 day ago", status: "Investigating" },
];

export function AlertScreen() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="flex flex-col min-h-full bg-cream">
      <div className="bg-red-700 p-4 text-cream sticky top-0 z-10 shadow-sm flex items-center gap-3">
        <AlertTriangle />
        <h1 className="font-serif font-bold text-xl">Conservation Alert</h1>
      </div>

      <div className="p-4 space-y-6">
        
        {/* Form Section */}
        <section className="bg-white p-5 rounded-2xl shadow-sm border border-red-100">
          <h2 className="font-bold text-red-900 mb-4">Report an Issue</h2>
          
          {submitted ? (
            <div className="bg-green-50 text-green-700 p-6 rounded-xl flex flex-col items-center justify-center text-center border border-green-200">
              <CheckCircle2 size={48} className="mb-2" />
              <h3 className="font-bold text-lg">Alert Sent</h3>
              <p className="text-sm">Authorities and community guardians have been notified.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-earth-500 uppercase mb-1">Grove Name</label>
                <input required type="text" placeholder="E.g., Dev Van, Shimoga" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-earth-500 uppercase mb-1">Issue Type</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500">
                  <option>Waste Dumping</option>
                  <option>Tree Cutting/Logging</option>
                  <option>Encroachment</option>
                  <option>Poaching</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-earth-500 uppercase mb-1">Description</label>
                <textarea required rows={3} placeholder="Please provide details..." className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 resize-none"></textarea>
              </div>

              <div className="flex gap-2">
                <button type="button" className="flex-1 bg-gray-100 text-gray-600 rounded-lg py-2 text-sm font-semibold flex items-center justify-center gap-2">
                  <Camera size={16} /> Photo
                </button>
                <button type="button" className="flex-1 bg-gray-100 text-gray-600 rounded-lg py-2 text-sm font-semibold flex items-center justify-center gap-2">
                  <MapPin size={16} /> Use GPS
                </button>
              </div>

              <button type="submit" className="w-full bg-red-600 text-white font-bold rounded-xl py-3 mt-2 shadow-md hover:bg-red-700 transition">
                Submit Alert
              </button>
            </form>
          )}
        </section>

        {/* Live Feed Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
             <h2 className="font-bold text-earth-900">Community Feed</h2>
             <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          </div>
          
          <div className="space-y-3">
            {mockFeed.map((alert) => (
              <div key={alert.id} className="bg-white p-3 rounded-xl border border-earth-100 flex justify-between items-center shadow-sm">
                 <div>
                   <h3 className="font-bold text-sm text-earth-800">{alert.issue}</h3>
                   <p className="text-xs text-earth-500 flex items-center mt-0.5">
                     <MapPin size={10} className="mr-1" /> {alert.grove}
                   </p>
                 </div>
                 <div className="text-right">
                   <div className="text-[10px] text-gray-400 mb-1">{alert.time}</div>
                   <div className={`text-[10px] font-bold uppercase px-2 py-1 rounded inline-block
                     ${alert.status === 'Reported' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}
                     `}>
                     {alert.status}
                   </div>
                 </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
