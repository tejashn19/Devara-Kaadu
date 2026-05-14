import { useState } from "react";
import { standardSpeciesInfo } from "../data/mockData";
import { Search, Leaf } from "lucide-react";

export function DatabaseScreen() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSpecies = standardSpeciesInfo.filter(s => 
    s.commonName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-full bg-cream">
       <div className="bg-forest-700 pt-6 pb-4 px-4 text-cream sticky top-0 z-10 shadow-md">
        <h1 className="font-serif font-bold text-xl mb-3">Species Database</h1>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search by common or scientific name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-forest-900/40 border border-forest-500/50 rounded-xl py-2 pl-10 pr-4 text-sm text-cream placeholder-forest-200 focus:outline-none focus:ring-2 focus:ring-forest-400"
          />
          <Search className="absolute left-3 top-2.5 text-forest-200" size={16} />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {filteredSpecies.map(species => (
          <div key={species.id} className="bg-white rounded-2xl p-4 shadow-sm border border-earth-500/10">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h2 className="font-bold text-earth-900 text-lg">{species.commonName}</h2>
                <p className="text-xs text-forest-600 font-bold italic">{species.scientificName}</p>
                <p className="text-xs text-earth-500 mt-1">{species.kannadaName}</p>
              </div>
              <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md
                ${species.conservationStatus === 'Endemic' || species.conservationStatus === 'Vulnerable' 
                  ? 'bg-red-50 text-red-700' 
                  : 'bg-green-50 text-green-700'}`}>
                {species.conservationStatus}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex gap-2">
                <Leaf size={16} className="text-earth-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-earth-400 uppercase">Medicinal Use</h3>
                  <p className="text-sm text-earth-800">{species.medicinalUse}</p>
                </div>
              </div>
              
              <div className="bg-forest-50 p-3 rounded-xl border border-forest-100">
                <h3 className="text-[10px] font-bold text-forest-600 uppercase mb-1">Traditional Significance</h3>
                <p className="text-xs font-serif italic text-forest-900">"{species.traditionalSignificance}"</p>
              </div>
            </div>
          </div>
        ))}
        {filteredSpecies.length === 0 && (
          <p className="text-center text-earth-500 font-medium mt-8">No species found matching your search.</p>
        )}
      </div>
    </div>
  );
}
