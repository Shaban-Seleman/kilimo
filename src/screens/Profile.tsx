import React from 'react';
import { 
  Settings, 
  ChevronRight, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck,
  LogOut,
  CreditCard,
  FileText,
  HelpCircle,
  User
} from 'lucide-react';
import { motion } from 'motion/react';

export const Profile: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-primary text-white p-6 pb-12 relative overflow-hidden">
        <div className="flex justify-between items-center relative z-10 mb-8">
          <h1 className="text-2xl font-bold">My Profile</h1>
          <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
            <Settings size={20} />
          </button>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <div className="w-20 h-20 rounded-3xl bg-accent border-4 border-white/20 flex items-center justify-center text-primary text-3xl font-bold">
            SS
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold">Sami Salum</h2>
            <div className="flex items-center gap-1 text-white/70 text-xs">
              <MapPin size={12} />
              <span>Dodoma, Tanzania</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="badge bg-accent text-primary">Verified Farmer</span>
              <ShieldCheck size={14} className="text-accent" />
            </div>
          </div>
        </div>
        
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* Stats Grid */}
      <div className="px-6 -mt-8 relative z-20">
        <div className="card grid grid-cols-3 gap-4 shadow-lg">
          <div className="text-center space-y-1">
            <p className="text-[10px] font-bold uppercase text-gray-400">Harvests</p>
            <p className="font-bold text-lg">12</p>
          </div>
          <div className="text-center space-y-1 border-x border-border">
            <p className="text-[10px] font-bold uppercase text-gray-400">Courses</p>
            <p className="font-bold text-lg">5</p>
          </div>
          <div className="text-center space-y-1">
            <p className="text-[10px] font-bold uppercase text-gray-400">Sales</p>
            <p className="font-bold text-lg">4.2M</p>
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="px-6 space-y-6 pb-6">
        <div className="space-y-3">
          <h3 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Account Settings</h3>
          <div className="space-y-2">
            {[
              { icon: <User size={20} />, label: 'Personal Information' },
              { icon: <CreditCard size={20} />, label: 'Payment Methods' },
              { icon: <FileText size={20} />, label: 'My Documents' },
            ].map((item, i) => (
              <button key={i} className="w-full card flex justify-between items-center py-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="text-primary">{item.icon}</div>
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Support & Info</h3>
          <div className="space-y-2">
            {[
              { icon: <HelpCircle size={20} />, label: 'Help Center' },
              { icon: <ShieldCheck size={20} />, label: 'Privacy Policy' },
            ].map((item, i) => (
              <button key={i} className="w-full card flex justify-between items-center py-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="text-primary">{item.icon}</div>
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        <button className="w-full py-4 flex items-center justify-center gap-2 text-red-500 font-bold uppercase text-xs tracking-widest border border-red-100 rounded-2xl bg-red-50/50">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
};
