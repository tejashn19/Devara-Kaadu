import { useState } from "react";
import { legends } from "../data/mockData";
import { Play, Square, BookHeart } from "lucide-react";
import { motion } from "motion/react";

export function LegendsScreen() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleSpeak = (text: string, id: string) => {
    if (playingId === id) {
      window.speechSynthesis.cancel();
      setPlayingId(null);
      return;
    }

    window.speechSynthesis.cancel(); // Stop anything else playing
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = 'en-IN'; // Indian English accent fits well
    msg.rate = 0.9; // Slightly slower for storytelling
    msg.pitch = 0.9;
    
    msg.onend = () => setPlayingId(null);
    msg.onerror = () => setPlayingId(null);

    setPlayingId(id);
    window.speechSynthesis.speak(msg);
  };

  return (
    <div className="flex flex-col min-h-full bg-cream">
      <div className="bg-earth-700 p-6 text-cream rounded-b-3xl shadow-md relative overflow-hidden">
         <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
          <BookHeart size={140} />
         </div>
        <h1 className="font-serif font-bold text-2xl relative z-10">Myths & Legends</h1>
        <p className="text-sm text-earth-200 mt-1 relative z-10 italic">
          Wisdom passed down through generations.
        </p>
      </div>

      <div className="p-4 space-y-6 mt-2">
        {legends.map((legend) => {
          const isPlaying = playingId === legend.id;

          return (
            <motion.div 
              key={legend.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-sm border border-earth-500/10 overflow-hidden"
            >
              {/* Card Header */}
              <div className="bg-earth-50 p-4 border-b border-earth-100 flex justify-between items-center">
                <div>
                  <h2 className="font-bold text-earth-900 font-serif">{legend.deity}</h2>
                  <p className="text-xs text-earth-500 uppercase tracking-widest mt-0.5">{legend.groveName}</p>
                </div>
                
                <button
                  onClick={() => handleSpeak(legend.story, legend.id)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-sm
                    ${isPlaying ? 'bg-red-100 text-red-600' : 'bg-forest-100 text-forest-700 hover:bg-forest-200'}`}
                >
                  {isPlaying ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-1" />}
                </button>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4">
                <div>
                   <h3 className="text-xs font-bold text-earth-400 uppercase mb-2">Traditional Story</h3>
                   <p className="font-serif italic text-earth-800 leading-relaxed">
                     "{legend.story}"
                   </p>
                </div>

                <div className="h-px bg-earth-100 w-full" />

                <div className="bg-forest-50 p-3 rounded-xl border border-forest-100">
                  <h3 className="text-[10px] font-bold text-forest-600 uppercase mb-1">Ecological Wisdom</h3>
                  <p className="text-xs text-forest-900 leading-normal font-medium">
                    {legend.ecologicalWisdom}
                  </p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  );
}
