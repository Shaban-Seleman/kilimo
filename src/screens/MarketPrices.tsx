import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  Filter, 
  ChevronRight,
  BarChart3,
  Calendar
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface PriceData {
  crop: string;
  market: string;
  price: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
  lastUpdated: string;
}

const MOCK_PRICES: PriceData[] = [
  { crop: 'Maize', market: 'Tandale, Dar', price: '650 TZS/kg', change: '+12%', trend: 'up', lastUpdated: '2h ago' },
  { crop: 'Sorghum', market: 'Dodoma Central', price: '820 TZS/kg', change: '-5%', trend: 'down', lastUpdated: '4h ago' },
  { crop: 'Rice', market: 'Mbeya Market', price: '1,200 TZS/kg', change: '+2%', trend: 'up', lastUpdated: '1h ago' },
  { crop: 'Beans', market: 'Arusha Central', price: '1,800 TZS/kg', change: '0%', trend: 'stable', lastUpdated: '6h ago' },
  { crop: 'Sunflower', market: 'Singida Market', price: '950 TZS/kg', change: '+8%', trend: 'up', lastUpdated: '3h ago' },
  { crop: 'Cassava', market: 'Kariakoo, Dar', price: '450 TZS/kg', change: '-2%', trend: 'down', lastUpdated: '5h ago' },
];

export const MarketPrices: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'my-crops'>('all');

  return (
    <div className="space-y-6 bg-surface min-h-screen pb-24">
      {/* Header */}
      <div className="bg-primary text-white p-6 pb-12 relative overflow-hidden">
        <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-white/70">
          <ArrowLeft size={20} />
          <span className="text-xs font-bold uppercase tracking-widest">Back</span>
        </button>
        <h1 className="text-3xl font-bold mb-2">Live Market Prices</h1>
        <p className="text-white/70 text-sm max-w-[250px]">Real-time price tracking across major Tanzanian markets.</p>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* Search & Tabs */}
      <div className="px-6 -mt-8 relative z-20 space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative shadow-lg">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search crops or markets..." 
              className="w-full bg-white border border-border rounded-xl py-4 pl-10 pr-4 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <button className="w-14 h-14 rounded-xl bg-white border border-border flex items-center justify-center text-gray-600 shadow-lg">
            <Filter size={20} />
          </button>
        </div>

        <div className="flex bg-white p-1 rounded-xl border border-border shadow-sm">
          <button 
            onClick={() => setActiveTab('all')}
            className={cn(
              "flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all",
              activeTab === 'all' ? "bg-primary text-white" : "text-gray-400"
            )}
          >
            All Markets
          </button>
          <button 
            onClick={() => setActiveTab('my-crops')}
            className={cn(
              "flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all",
              activeTab === 'my-crops' ? "bg-primary text-white" : "text-gray-400"
            )}
          >
            My Crops
          </button>
        </div>
      </div>

      {/* Price List */}
      <div className="px-6 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold">Today's Rates</h3>
          <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-gray-400">
            <Calendar size={12} />
            <span>March 27, 2026</span>
          </div>
        </div>

        <div className="space-y-3">
          {MOCK_PRICES.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card flex justify-between items-center p-4 hover:border-primary transition-colors cursor-pointer"
            >
              <div className="flex gap-4 items-center">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold",
                  item.trend === 'up' ? "bg-green-50 text-green-600" : 
                  item.trend === 'down' ? "bg-red-50 text-red-600" : "bg-gray-50 text-gray-600"
                )}>
                  {item.crop[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{item.crop}</h4>
                  <div className="flex items-center gap-1 text-gray-500 text-[10px] font-bold uppercase">
                    <MapPin size={10} />
                    <span>{item.market}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right space-y-1">
                <p className="font-bold text-primary">{item.price}</p>
                <div className="flex items-center justify-end gap-1">
                  {item.trend === 'up' ? <TrendingUp size={12} className="text-green-600" /> : 
                   item.trend === 'down' ? <TrendingDown size={12} className="text-red-600" /> : 
                   <BarChart3 size={12} className="text-gray-400" />}
                  <span className={cn(
                    "text-[10px] font-bold uppercase",
                    item.trend === 'up' ? "text-green-600" : 
                    item.trend === 'down' ? "text-red-600" : "text-gray-400"
                  )}>
                    {item.change}
                  </span>
                </div>
                <p className="text-[8px] font-bold uppercase text-gray-400">{item.lastUpdated}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Price Alert CTA */}
      <div className="px-6">
        <div className="bg-accent rounded-3xl p-6 flex flex-col items-center text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-primary">Price Alerts</h4>
            <p className="text-xs text-primary/70">Get notified when prices for your crops hit your target.</p>
          </div>
          <button className="bg-primary text-white px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
            Set Alert
          </button>
        </div>
      </div>
    </div>
  );
};
