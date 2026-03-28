import React from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  CheckCircle2, 
  ChevronRight,
  Phone,
  ArrowLeft
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export const SMEDirectory: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="bg-primary text-white p-6 pb-12 relative overflow-hidden">
        <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-white/70">
          <ArrowLeft size={20} />
          <span className="text-xs font-bold uppercase tracking-widest">Back</span>
        </button>
        <h1 className="text-3xl font-bold mb-2">SME Directory</h1>
        <p className="text-white/70 text-sm max-w-[250px]">Find trusted partners, millers, and suppliers across the region.</p>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* Search & Filter */}
      <div className="px-6 -mt-8 relative z-20 space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative shadow-lg">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search companies..." 
              className="w-full bg-white border border-border rounded-xl py-4 pl-10 pr-4 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <button className="w-14 h-14 rounded-xl bg-white border border-border flex items-center justify-center text-gray-600 shadow-lg">
            <Filter size={20} />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['All', 'Millers', 'Suppliers', 'Logistics', 'Processors'].map((cat, i) => (
            <button 
              key={i} 
              className={i === 0 ? "bg-primary text-white px-4 py-2 rounded-full text-xs font-bold" : "bg-white text-gray-500 px-4 py-2 rounded-full text-xs font-bold border border-border"}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Directory List */}
      <div className="px-6 space-y-4 pb-6">
        {[
          {
            name: 'Kilimanjaro Milling',
            location: 'Moshi',
            rating: 4.9,
            reviews: 128,
            verified: true,
            specialty: 'Maize & Wheat',
            image: 'https://picsum.photos/seed/mill1/400/200'
          },
          {
            name: 'Safari Seed Supply',
            location: 'Arusha',
            rating: 4.7,
            reviews: 85,
            verified: true,
            specialty: 'Hybrid Seeds',
            image: 'https://picsum.photos/seed/seed1/400/200'
          },
          {
            name: 'Coastal Freight',
            location: 'Dar es Salaam',
            rating: 4.5,
            reviews: 210,
            verified: false,
            specialty: 'Bulk Transport',
            image: 'https://picsum.photos/seed/truck1/400/200'
          }
        ].map((sme, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card p-0 overflow-hidden"
          >
            <img 
              src={sme.image} 
              alt={sme.name} 
              className="w-full h-32 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="font-bold text-lg">{sme.name}</h3>
                    {sme.verified && <CheckCircle2 size={16} className="text-blue-500" />}
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-xs">
                    <MapPin size={12} />
                    <span>{sme.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold">
                  <Star size={12} className="text-amber-500 fill-amber-500" />
                  {sme.rating} ({sme.reviews})
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-2 border-t border-border">
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-400">Specialization</span>
                  <p className="text-sm font-medium text-primary">{sme.specialty}</p>
                </div>
                <button className="btn-primary py-2 px-4 text-xs">
                  View Profile
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
