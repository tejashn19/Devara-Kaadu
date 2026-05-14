import { useState } from "react";
import { groveTypes } from "../data/mockData";
import { MapPin, Navigation2, Lock, Unlock } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const lockedIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-grey.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const unlockedIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const userIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export function DirectoryScreen() {
  const [userLoc, setUserLoc] = useState<{lat: number, lng: number} | null>(null);
  const [unlockedGrove, setUnlockedGrove] = useState<number | null>(null);

  // Mock checking location to unlock secrets
  const checkLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLoc({ lat: latitude, lng: longitude });
          
          // Simulation: Automatically unlock the first grove if user "asks" to sync location
          // In a real app we'd use haversine formula to check proximity < 500m
          setUnlockedGrove(groveTypes[0].id);
        },
        (error) => {
          console.error("Error getting location", error);
          // Fallback simulation
          setUnlockedGrove(groveTypes[0].id);
        }
      );
    } else {
      // Fallback simulation if no geo support
      setUnlockedGrove(groveTypes[0].id);
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-cream">
      {/* Header */}
      <div className="bg-forest-700 p-4 text-cream flex items-center justify-between sticky top-0 z-10">
        <h1 className="font-serif font-bold text-xl">Grove Directory</h1>
        <button 
          onClick={checkLocation}
          className="flex items-center gap-2 bg-forest-900/50 px-3 py-1.5 rounded-full text-xs font-semibold"
        >
          <Navigation2 size={14} />
          {userLoc ? "Location Synced" : "Find Near Me"}
        </button>
      </div>

      {/* Map Interactive */}
      <div className="h-64 w-full relative z-0">
        <MapContainer 
          center={[14.0, 75.0]} // Center around Karnataka
          zoom={6} 
          scrollWheelZoom={false}
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {groveTypes.map(grove => (
            <Marker key={grove.id} position={[grove.lat, grove.lng]} icon={unlockedGrove === grove.id ? unlockedIcon : lockedIcon}>
              <Popup>
                <div className="font-sans min-w-[150px]">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-serif font-bold text-forest-700 m-0 leading-tight">{grove.name}</h3>
                    {unlockedGrove === grove.id ? (
                      <Unlock size={14} className="text-forest-500 flex-shrink-0 ml-2" />
                    ) : (
                      <Lock size={14} className="text-earth-400 flex-shrink-0 ml-2" />
                    )}
                  </div>
                  <p className="text-xs text-earth-500 m-0 mt-1">{grove.deity}</p>
                  {unlockedGrove === grove.id ? (
                    <div className="mt-2 text-xs font-medium text-forest-600 bg-forest-50 px-2 py-1 rounded inline-block">Protected by you</div>
                  ) : (
                    <div className="mt-2 text-[10px] text-earth-400">Visit to unlock</div>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
          {userLoc && (
            <Marker position={[userLoc.lat, userLoc.lng]} icon={userIcon}>
              <Popup>You are here</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>

      <div className="p-4">
        <h2 className="text-sm font-semibold text-earth-500 uppercase tracking-wider mb-4">Karnataka Sacred Groves</h2>
        
        <div className="space-y-4">
          {groveTypes.map((grove) => {
            const isUnlocked = unlockedGrove === grove.id;
            return (
              <div key={grove.id} className="bg-white rounded-2xl p-4 shadow-sm border border-earth-500/10">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-forest-700">{grove.name}</h3>
                    <div className="flex items-center text-xs text-earth-500 mt-1">
                      <MapPin size={12} className="mr-1" />
                      {grove.location}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase px-2 py-1 bg-forest-50 text-forest-700 rounded-md">
                    {grove.status}
                  </span>
                </div>
                
                <div className="text-sm text-earth-700 mt-3 font-medium">
                  Primary Deity: <span className="font-semibold">{grove.deity}</span>
                </div>

                {isUnlocked ? (
                  <div className="mt-4 bg-forest-50 p-3 rounded-xl border border-forest-100">
                    <div className="flex items-center gap-2 text-forest-700 mb-1">
                      <Unlock size={14} />
                      <span className="text-xs font-bold uppercase">Secret Unlocked</span>
                    </div>
                    <p className="text-sm text-forest-900 leading-relaxed italic">
                      {grove.description}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 bg-gray-50 p-3 rounded-xl border border-gray-200 flex items-center justify-between">
                    <p className="text-xs text-gray-500 flex-1">Visit this grove in person to unlock its ecological history.</p>
                    <Lock size={16} className="text-gray-400" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );
}
