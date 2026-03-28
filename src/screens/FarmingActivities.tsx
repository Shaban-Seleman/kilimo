import React from 'react';
import { 
  Plus, 
  Calendar, 
  MapPin, 
  Sprout, 
  ChevronRight,
  Droplets,
  Sun,
  Wind,
  Thermometer,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export const FarmingActivities: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">Operational Overview</h1>
        <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
          <Plus size={24} />
        </button>
      </div>

      {/* Active Season Card */}
      <Link to="/crop-detail/maize-2024" className="block">
        <div className="card bg-primary text-white p-6 space-y-4 relative overflow-hidden active:scale-[0.98] transition-transform">
          <div className="relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Current Focus</span>
                <h2 className="text-2xl font-medium">Maize - 2024</h2>
                <p className="text-sm opacity-60 italic">Long Rains Season</p>
              </div>
              <div className="bg-accent text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                Ongoing
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase opacity-50">Land Area</span>
                <p className="font-medium">4.5 Hectares</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase opacity-50">Expected Yield</span>
                <p className="font-medium">18 Tons</p>
              </div>
            </div>

            <div className="pt-4">
              <div className="flex justify-between text-[10px] font-bold uppercase mb-2">
                <span>Progress</span>
                <span>65%</span>
              </div>
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-accent w-[65%]"></div>
              </div>
            </div>
          </div>
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-accent opacity-10 rounded-full blur-3xl"></div>
        </div>
      </Link>

      {/* Growth Stage Tracker */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold">Growth Stages</h3>
          <span className="text-[10px] font-bold uppercase text-primary bg-accent/20 px-2 py-1 rounded">Maize</span>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6">
          {[
            { stage: 'Germination', status: 'completed', week: 'W1-2' },
            { stage: 'Vegetative', status: 'completed', week: 'W3-8' },
            { stage: 'Tasseling', status: 'current', week: 'W9-10' },
            { stage: 'Grain Filling', status: 'upcoming', week: 'W11-14' },
            { stage: 'Maturity', status: 'upcoming', week: 'W15-18' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 min-w-[80px]">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                item.status === 'completed' ? 'bg-primary border-primary text-white' :
                item.status === 'current' ? 'bg-accent border-accent text-primary scale-110 shadow-lg' :
                'bg-white border-border text-gray-300'
              }`}>
                {item.status === 'completed' ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <span className="text-xs font-bold">{i + 1}</span>
                )}
              </div>
              <div className="text-center">
                <p className={`text-[10px] font-bold uppercase truncate w-20 ${
                  item.status === 'current' ? 'text-primary' : 'text-gray-400'
                }`}>{item.stage}</p>
                <p className="text-[8px] text-gray-400 font-medium">{item.week}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tailored Advice for Current Stage */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-accent/10 border-accent/30 p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-primary">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Sprout size={18} />
            </div>
            <h4 className="font-bold text-sm uppercase tracking-wider">Stage Advice: Tasseling</h4>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            Your maize is now in the critical <span className="font-bold">Tasseling & Silking</span> stage. This is the most sensitive period for water. Ensure consistent irrigation if rains are sparse to avoid yield loss.
          </p>
          <div className="flex gap-2 pt-2">
            <button className="text-[10px] font-bold uppercase bg-primary text-white px-3 py-1.5 rounded-lg">Log Irrigation</button>
            <Link to="/crop-detail/maize-2024" className="text-[10px] font-bold uppercase border border-primary text-primary px-3 py-1.5 rounded-lg">View Details</Link>
          </div>
        </motion.div>
      </div>

      {/* Activity List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Your Plots</h3>
        <div className="space-y-4">
          {[
            {
              id: 'sorghum-2023',
              crop: 'Sorghum',
              season: '2023 Short Rains',
              status: 'Completed',
              yield: '8.2 Tons',
              location: 'Dodoma Central',
              color: 'bg-amber-50'
            },
            {
              id: 'sorghum-2024',
              crop: 'Sorghum',
              season: '2024 Long Rains',
              status: 'Planning',
              yield: 'TBD',
              location: 'Dodoma North',
              color: 'bg-blue-50'
            }
          ].map((plot, i) => (
            <Link key={i} to={`/crop-detail/${plot.id}`} className="block">
              <div className={plot.color + " card border-none flex justify-between items-center active:scale-[0.98] transition-transform"}>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary">
                    <Sprout size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">{plot.crop}</h4>
                    <p className="text-xs text-gray-500">{plot.season} • {plot.location}</p>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end gap-1">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white text-gray-600">
                    {plot.status}
                  </span>
                  <ChevronRight size={18} className="text-gray-400" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Weather/Utility Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Link to="/weather" className="card flex items-center gap-3 hover:border-primary transition-colors">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Droplets size={20} />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase text-gray-400">Irrigation</span>
            <p className="font-bold text-sm">Optimal</p>
          </div>
        </Link>
        <Link to="/weather" className="card flex items-center gap-3 hover:border-primary transition-colors">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Sun size={20} />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase text-gray-400">Sun Hours</span>
            <p className="font-bold text-sm">8.5h/day</p>
          </div>
        </Link>
        <Link to="/weather" className="card flex items-center gap-3 hover:border-primary transition-colors">
          <div className="w-10 h-10 rounded-xl bg-gray-50 text-gray-600 flex items-center justify-center">
            <Wind size={20} />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase text-gray-400">Wind</span>
            <p className="font-bold text-sm">12 km/h</p>
          </div>
        </Link>
        <Link to="/weather" className="card flex items-center gap-3 hover:border-primary transition-colors">
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
            <Thermometer size={20} />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase text-gray-400">Temp</span>
            <p className="font-bold text-sm">28°C</p>
          </div>
        </Link>
      </div>

      {/* Experimental Plot CTA */}
      <div className="card border-dashed border-2 border-primary/30 bg-primary/5 p-6 flex flex-col items-center text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center">
          <Plus size={24} />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold">Experimental Plot</h4>
          <p className="text-xs text-gray-500">Try new seeds or methods in a small controlled area.</p>
        </div>
        <button className="text-primary font-bold text-sm uppercase tracking-wider">Start Experiment</button>
      </div>
    </div>
  );
};
