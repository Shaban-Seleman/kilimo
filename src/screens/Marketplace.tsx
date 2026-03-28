import React from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpRight, 
  MapPin, 
  CheckCircle2,
  TrendingUp,
  ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export const Marketplace: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-64 bg-primary overflow-hidden">
        <img 
          src="https://picsum.photos/seed/market/800/600" 
          alt="Market" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-primary/90 to-transparent">
          <span className="badge bg-accent text-primary w-fit mb-2">Marketplace</span>
          <h1 className="text-3xl font-bold text-white mb-2">Harvest to Household</h1>
          <p className="text-white/70 text-sm max-w-[250px]">Connect directly with processors and bulk buyers across Tanzania.</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="px-6 flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search crops, buyers..." 
            className="w-full bg-surface border border-border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <button 
          onClick={() => navigate('/sell-crop')}
          className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
        >
          <ArrowUpRight size={20} />
        </button>
      </div>

      {/* Demand Feed */}
      <div className="px-6 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold">Active Demands</h3>
          <div className="flex gap-2">
            <span className="text-[10px] font-bold uppercase text-primary bg-accent/20 px-2 py-1 rounded">Crops</span>
            <span className="text-[10px] font-bold uppercase text-gray-400 px-2 py-1 rounded">Logistics</span>
          </div>
        </div>

        <div className="space-y-4">
          {[
            {
              company: 'Mwanza Milling Ltd',
              location: 'Mwanza',
              crop: 'White Sorghum',
              quantity: '20 Tons',
              price: '850 TZS/kg',
              verified: true,
              tags: ['Urgent', 'Bulk']
            },
            {
              company: 'Youth Agri-Hub',
              location: 'Dodoma',
              crop: 'Yellow Maize',
              quantity: '50 Tons',
              price: '620 TZS/kg',
              verified: true,
              tags: ['Contract']
            },
            {
              company: 'Coastal Freight',
              location: 'Dar es Salaam',
              crop: 'Transport Needed',
              quantity: '10 Tons',
              price: 'Negotiable',
              verified: false,
              tags: ['Logistics']
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card space-y-4 cursor-pointer"
              onClick={() => navigate(`/opportunity/${i}`)}
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center font-bold text-primary text-xl">
                    {item.company[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <h4 className="font-bold">{item.company}</h4>
                      {item.verified && <CheckCircle2 size={14} className="text-blue-500" />}
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 text-xs">
                      <MapPin size={12} />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>
                <button className="text-primary">
                  <ArrowUpRight size={20} />
                </button>
              </div>

              <div className="flex justify-between items-end pt-2 border-t border-border">
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-400">Looking for</span>
                  <p className="font-bold text-lg">{item.crop}</p>
                  <p className="text-sm text-primary font-medium">{item.quantity}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase text-gray-400">Target Price</span>
                  <p className="font-bold text-lg text-primary">{item.price}</p>
                </div>
              </div>

              <div className="flex gap-2">
                {item.tags.map((tag, j) => (
                  <span key={j} className="text-[10px] font-bold uppercase px-2 py-1 bg-surface rounded-md text-gray-500">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Become a Seller CTA */}
      <div className="px-6 pb-6">
        <div className="bg-accent rounded-3xl p-6 flex justify-between items-center">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-primary">Become a Prime Seller</h3>
            <p className="text-sm text-primary/70 max-w-[180px]">Get verified and access higher value contracts.</p>
            <button className="bg-primary text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider mt-2">
              Apply Now
            </button>
          </div>
          <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center">
            <TrendingUp size={40} className="text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
};
