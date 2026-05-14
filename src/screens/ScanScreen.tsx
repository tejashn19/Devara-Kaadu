import { useState, useRef, type ChangeEvent } from "react";
import { identifySpecies } from "../lib/gemini";
import { Camera, Upload, Loader2, Info, Leaf, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ScanResult {
  name: string;
  traditionalBelief: string;
  botanicalName: string;
  ecologicalRole: string;
  rarityStatus: string;
  isRareOrEndemic: boolean;
}

export function ScanScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setImage(url);
    setIsScanning(true);
    setResult(null);
    setError(null);

    try {
      const data = await identifySpecies(file, file.type);
      setResult(data);
    } catch (err) {
      setError("Failed to identify the species. Ensure you have the GEMINI_API_KEY environment variable set.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleRetake = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="flex flex-col min-h-full bg-cream">
      <div className="bg-forest-700 p-4 text-cream sticky top-0 z-10 shadow-md">
        <h1 className="font-serif font-bold text-xl text-center">Species Scan</h1>
        <p className="text-center text-xs text-forest-100 opacity-80">AI Powered Identification</p>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        {!image ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-6">
            <div className="w-64 h-64 border-2 border-dashed border-forest-500/50 rounded-3xl flex flex-col items-center justify-center bg-forest-50/50 p-6 text-center shadow-inner">
              <Camera size={48} className="text-forest-700 mb-4 opacity-50" />
              <p className="text-earth-700 font-medium font-serif leading-tight">
                Capture a leaf, flower, or bark found in the sacred grove.
              </p>
            </div>
            
            <input 
              type="file" 
              accept="image/*" 
              capture="environment" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-forest-700 text-cream w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-forest-900 transition-colors"
            >
              <Upload size={20} />
              Open Camera / Gallery
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="relative w-full h-56 rounded-2xl overflow-hidden shadow-md">
              <img src={image} alt="Scanned plant" className="w-full h-full object-cover" />
              <button 
                onClick={handleRetake}
                className="absolute top-2 right-2 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold"
              >
                Retake
              </button>

              {isScanning && (
                <div className="absolute inset-0 bg-forest-900/60 backdrop-blur-sm flex flex-col items-center justify-center text-cream">
                  <Loader2 className="animate-spin mb-2" size={32} />
                  <p className="font-serif italic font-medium animate-pulse">Consulting the forest...</p>
                </div>
              )}
            </div>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 p-4 rounded-xl border border-red-200 text-red-700 text-sm flex gap-3"
                >
                  <AlertCircle className="shrink-0" />
                  <p>{error}</p>
                </motion.div>
              )}

              {result && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 pb-4"
                >
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-earth-500/10 text-center">
                    <h2 className="text-2xl font-serif font-bold text-forest-700 mb-1">{result.name || "Unknown Species"}</h2>
                    
                    {result.isRareOrEndemic && (
                      <span className="inline-block bg-earth-700 text-cream text-[10px] uppercase font-bold px-2 py-1 rounded-full mb-2">
                        ⭐ {result.rarityStatus}
                      </span>
                    )}
                  </div>

                  {/* Scientific Fact Section */}
                  <div className="bg-[#E8F3EB] p-4 rounded-2xl border border-forest-200 relative overflow-hidden">
                    <Leaf className="absolute -bottom-2 -right-2 text-forest-200 opacity-50" size={64} />
                    <h3 className="flex items-center gap-2 text-sm font-bold text-forest-900 uppercase mb-3">
                      <Info size={16} />
                      Scientific Fact
                    </h3>
                    <div className="space-y-3 relative z-10">
                      <div>
                        <span className="text-xs text-forest-700/80 font-semibold uppercase">Botanical Name</span>
                        <p className="font-bold text-forest-900 italic">{result.botanicalName}</p>
                      </div>
                      <div>
                        <span className="text-xs text-forest-700/80 font-semibold uppercase">Ecological Role</span>
                        <p className="text-sm text-forest-900 leading-relaxed">{result.ecologicalRole}</p>
                      </div>
                    </div>
                  </div>

                  {/* Traditional Belief Section */}
                  <div className="bg-[#F6F0E6] p-4 rounded-2xl border border-earth-300 relative overflow-hidden">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-earth-900 uppercase mb-3 font-serif">
                       ✨ Traditional Belief
                    </h3>
                    <p className="text-earth-900/90 leading-relaxed font-serif italic text-sm">
                      "{result.traditionalBelief}"
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
