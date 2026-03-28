import React from 'react';
import { 
  Bell, 
  ChevronRight, 
  TrendingUp, 
  CloudRain, 
  Calendar, 
  ArrowUpRight,
  PlayCircle,
  MessageSquare,
  BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export const Dashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-gray-500 text-sm font-medium">Habari,</h2>
          <h1 className="text-2xl font-bold text-primary">Sami Salum</h1>
        </div>
        <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* Profile Strength */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-primary rounded-3xl p-5 text-white relative overflow-hidden"
      >
        <div className="relative z-10 space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Profile Strength</span>
              <h3 className="text-xl font-medium">85% Complete</h3>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-accent/30 flex items-center justify-center">
              <span className="text-[10px] font-bold">85%</span>
            </div>
          </div>
          <p className="text-sm opacity-80 leading-relaxed max-w-[200px]">
            Add your land details to unlock personalized advisory.
          </p>
          <button className="bg-accent text-primary px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
            Complete Now
          </button>
        </div>
        {/* Abstract shapes */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-accent opacity-10 rounded-full blur-3xl"></div>
      </motion.div>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card bg-[#F1F8E9] border-none space-y-3">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary">
            <TrendingUp size={18} />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase text-gray-500">Main Crop</span>
            <h4 className="font-bold text-lg">Maize</h4>
          </div>
        </div>
        <div className="card bg-[#FFF8E1] border-none space-y-3">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-amber-600">
            <CloudRain size={18} />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase text-gray-500">Season</span>
            <h4 className="font-bold text-lg">Long Rains</h4>
          </div>
        </div>
        <div className="col-span-2 card bg-[#E3F2FD] border-none flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-blue-600">
              <Calendar size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-gray-500">Next Activity</span>
              <h4 className="font-bold">Fertilizer Application</h4>
            </div>
          </div>
          <ChevronRight className="text-blue-600" size={20} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { icon: <MessageSquare size={20} />, label: 'Ask AI', path: '/ai-advisory' },
            { icon: <BarChart3 size={20} />, label: 'Prices', path: '/market-prices' },
            { icon: <ArrowUpRight size={20} />, label: 'Sell', path: '/marketplace' },
            { icon: <PlayCircle size={20} />, label: 'Learn', path: '/learn' },
          ].map((action, i) => (
            <Link key={i} to={action.path} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-primary">
                {action.icon}
              </div>
              <span className="text-[10px] font-bold uppercase text-gray-500">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* AgriLearn Card */}
      <div className="card p-0 overflow-hidden border-none bg-gray-900 text-white">
        <div className="p-5 space-y-4 relative z-10">
          <div className="flex justify-between items-center">
            <span className="badge bg-accent text-primary">New Course</span>
            <span className="text-[10px] font-bold opacity-60">12 mins read</span>
          </div>
          <h3 className="text-xl font-medium leading-tight">Modern Maize Cultivation Techniques</h3>
          <p className="text-sm opacity-70">Learn how to increase your yield by 40% using sustainable methods.</p>
          <button className="flex items-center gap-2 text-accent font-bold text-sm">
            Start Learning <ChevronRight size={16} />
          </button>
        </div>
        <img 
          src="https://picsum.photos/seed/maize/400/200" 
          alt="Maize" 
          className="w-full h-32 object-cover opacity-40 grayscale"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Market Demand */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold">High Demand</h3>
          <Link to="/sme-directory" className="text-primary text-xs font-bold uppercase tracking-wider">View All</Link>
        </div>
        <div className="space-y-3">
          {[
            { company: 'Mwanza Milling Ltd', crop: 'Sorghum', qty: '20 Tons', price: '850 TZS/kg' },
            { company: 'Youth Agri-Hub', crop: 'Maize', qty: '50 Tons', price: '620 TZS/kg' },
          ].map((demand, i) => (
            <div key={i} className="card flex justify-between items-center">
              <div className="flex gap-3 items-center">
                <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center font-bold text-primary">
                  {demand.company[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{demand.company}</h4>
                  <p className="text-xs text-gray-500">{demand.crop} • {demand.qty}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-sm text-primary">{demand.price}</p>
                <button className="text-[10px] font-bold uppercase text-accent bg-primary px-2 py-0.5 rounded">Offer</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
