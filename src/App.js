import React from 'react';
import { 
  Navigation, 
  Camera, 
  Utensils, 
  Waves, 
  Church, 
  Music, 
  Sun,
  ExternalLink,
  Car,
  Coffee,
  Heart,
  Clock
} from 'lucide-react';

const ITINERARY_DATA = [
  { 
    time: "5:30 – 6:00 AM", 
    location: "Ganpatipule (Arrival)", 
    activity: "Freshen up, tea, relax after travel", 
    category: "rest", 
    icon: <Coffee className="w-4 h-4" />,
    distance: "—",
    image: "https://images.unsplash.com/photo-1544787210-2827ad519803?auto=format&fit=crop&q=80&w=400"
  },
  { 
    time: "6:00 – 7:15 AM", 
    location: "Ganpatipule Beach", 
    activity: "Short walk, photos, light games", 
    category: "beach", 
    icon: <Waves className="w-4 h-4" />,
    distance: "0 km",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400"
  },
  { 
    time: "7:15 – 7:45 AM", 
    location: "Ganpatipule Temple", 
    activity: "Quick darshan only", 
    category: "temple", 
    icon: <Church className="w-4 h-4" />,
    distance: "0 km",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=400"
  },
  { 
    time: "8:15 – 9:00 AM", 
    location: "Jay Vinayak Temple", 
    activity: "Calm visit, peaceful sea views", 
    category: "temple", 
    icon: <Church className="w-4 h-4" />,
    distance: "—",
    image: "https://images.unsplash.com/photo-1624458315570-802c6110f001?auto=format&fit=crop&q=80&w=400"
  },
  { 
    time: "9:30 AM – 12:30 PM", 
    location: "Aare Ware Beach", 
    activity: "MAIN FUN ZONE: Games, dance, music, photos", 
    category: "highlight", 
    icon: <Music className="w-4 h-4" />,
    distance: "—",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=600"
  },
  { 
    time: "1:15 – 2:00 PM", 
    location: "Ratnagiri (Lunch)", 
    activity: "Authentic Konkan seafood/veg thali", 
    category: "food", 
    icon: <Utensils className="w-4 h-4" />,
    distance: "—",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=400"
  },
  { 
    time: "2:00 – 2:40 PM", 
    location: "Ratnadurg Fort", 
    activity: "Explore fort & majestic sea views", 
    category: "sightseeing", 
    icon: <Camera className="w-4 h-4" />,
    distance: "—",
    image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&q=80&w=400"
  },
  { 
    time: "3:05 – 4:20 PM", 
    location: "Bhatye Beach", 
    activity: "Relax, evening snacks, sand fun", 
    category: "beach", 
    icon: <Waves className="w-4 h-4" />,
    distance: "~6 km",
    image: "https://images.unsplash.com/photo-1510172951991-856a654063f9?auto=format&fit=crop&q=80&w=400"
  },
  { 
    time: "5:30 – 7:30 PM", 
    location: "Kasheli Beach", 
    activity: "🌅 SUNSET HIGHLIGHT: Dance, games, night vibe", 
    category: "highlight", 
    icon: <Sun className="w-4 h-4" />,
    distance: "~43 km",
    image: "https://images.unsplash.com/photo-1502481851512-e9e2529bbbf9?auto=format&fit=crop&q=80&w=600"
  },
  { 
    time: "10:30 PM", 
    location: "Kolhapur (Dinner)", 
    activity: "Late night Tambda-Pandhra Rassa thali", 
    category: "food", 
    icon: <Utensils className="w-4 h-4" />,
    distance: "On route",
    image: "https://images.unsplash.com/photo-1601050638917-3d873bc7013f?auto=format&fit=crop&q=80&w=400"
  },
  { 
    time: "Late Night", 
    location: "Return Home", 
    activity: "Final drive to Jaysingpur", 
    category: "travel", 
    icon: <Car className="w-4 h-4" />,
    distance: "~200 km total",
    image: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=400"
  }
];

const CategoryTag = ({ type }) => {
  const styles = {
    highlight: "bg-orange-100 text-orange-700",
    beach: "bg-blue-100 text-blue-700",
    travel: "bg-gray-100 text-gray-600",
    temple: "bg-yellow-100 text-yellow-700",
    food: "bg-green-100 text-green-700",
    sightseeing: "bg-purple-100 text-purple-700",
    rest: "bg-pink-100 text-pink-700"
  };

  return (
    <span className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-tighter ${styles[type] || styles.travel}`}>
      {type}
    </span>
  );
};

export default function App() {
  const openInMaps = (location) => {
    const query = encodeURIComponent(location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-28">
      {/* Hero Header */}
      <div className="bg-indigo-700 text-white pt-10 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-10">
          <Waves size={200} />
        </div>

        {/* User Attribution Profile */}
        <div className="absolute top-6 right-6 z-20">
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md p-1 pr-3 rounded-full border border-white/10 shadow-lg">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/40 shadow-inner bg-indigo-900">
              <img 
                src="a.png" 
                alt="Creator" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://ui-avatars.com/api/?name=ME&background=4f46e5&color=fff&bold=true";
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] font-bold opacity-70 uppercase leading-none">Created By</span>
              <span className="text-[10px] font-bold">Dattatrya</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-2">
          <h1 className="text-4xl font-black tracking-tighter mb-1">Kokan Trip</h1>
          <p className="text-indigo-200 flex items-center gap-2 text-sm font-medium">
            <Navigation size={14} /> One Day Expedition
          </p>
        </div>
      </div>

      {/* Metro Timeline Container */}
      <div className="max-w-xl mx-auto -mt-10 px-4 relative z-20">
        <div className="bg-white rounded-[2rem] shadow-2xl p-6 relative">
          
          {/* Vertical Metro Line */}
          <div className="absolute left-[33px] top-12 bottom-12 w-1 bg-indigo-100 rounded-full"></div>

          <div className="space-y-12">
            {ITINERARY_DATA.map((item, index) => (
              <div key={index} className="relative flex gap-6">
                
                {/* Metro Station Node */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90 border-2 border-white ${
                    item.category === 'highlight' ? 'bg-orange-500 text-white scale-110' : 'bg-indigo-600 text-white'
                  }`}>
                    {item.icon}
                  </div>
                </div>

                {/* Content Side */}
                <div className="flex-1 pt-0.5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                      {item.time}
                    </span>
                    <CategoryTag type={item.category} />
                  </div>
                  
                  <h3 className="text-lg font-extrabold text-slate-800 leading-tight mb-1">
                    {item.location}
                  </h3>
                  
                  <p className="text-slate-500 text-sm leading-snug mb-3">
                    {item.activity}
                  </p>

                  {/* Nested Photo & Map Button */}
                  <div className="flex flex-col gap-3">
                    <div className="relative h-32 w-full rounded-2xl overflow-hidden shadow-sm group">
                      <img 
                        src={item.image} 
                        alt={item.location}
                        className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                        onError={(e) => e.target.src = "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400"}
                      />
                      <button 
                        onClick={() => openInMaps(item.location)}
                        className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-sm text-indigo-700 p-2 rounded-xl shadow-xl flex items-center gap-1.5 text-[10px] font-black uppercase active:scale-95"
                      >
                        <ExternalLink size={12} /> Map
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {item.distance !== "—" && (
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                          <Car size={12} className="text-slate-300" />
                          Next stop: {item.distance}
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-[10px] font-bold text-slate-300 ml-auto">
                        <Clock size={12} /> {item.time.split('–')[0]}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Bottom Tracker */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-sm bg-slate-900/95 backdrop-blur-md text-white rounded-3xl p-4 shadow-2xl flex items-center justify-between z-50 border border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
            <Navigation size={22} className="text-white" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Next Stop</p>
            <p className="text-sm font-bold truncate max-w-[140px]">Aare Ware Beach</p>
          </div>
        </div>
        <div className="flex flex-col items-end pr-2">
            <p className="text-[9px] text-slate-500 font-bold uppercase">Target</p>
            <p className="text-xs font-black text-orange-400">09:30 AM</p>
        </div>
      </div>

      <footer className="mt-16 mb-32 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-[1px] bg-slate-200"></div>
          <Heart size={14} className="text-red-300 fill-red-300" />
          <div className="w-8 h-[1px] bg-slate-200"></div>
        </div>
        <p className="text-slate-400 text-[10px] font-black tracking-widest uppercase">Safe Journey</p>
        <p className="text-slate-300 text-[9px] mt-1 italic tracking-tighter">Enjoy the Kokan Vibes</p>
      </footer>
    </div>
  );
}