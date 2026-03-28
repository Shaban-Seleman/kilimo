import React from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Users, 
  Clock,
  CheckCircle2,
  FileText,
  Share2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export const OpportunityDetail: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative h-72 bg-gray-900 overflow-hidden">
        <img 
          src="https://picsum.photos/seed/grant/800/600" 
          alt="Grant" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white">
            <ArrowLeft size={20} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white">
            <Share2 size={20} />
          </button>
        </div>
        <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/90 to-transparent">
          <span className="badge bg-accent text-primary w-fit mb-2">Grant Opportunity</span>
          <h1 className="text-3xl font-bold text-white mb-2">Youth Agri-SME Growth Grant</h1>
          <div className="flex items-center gap-4 text-white/70 text-xs">
            <span className="flex items-center gap-1"><Calendar size={12} /> Deadline: April 15, 2024</span>
            <span className="flex items-center gap-1"><MapPin size={12} /> Nationwide</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 grid grid-cols-3 gap-4">
        <div className="card text-center space-y-1">
          <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center mx-auto">
            <DollarSign size={18} />
          </div>
          <p className="text-[10px] font-bold uppercase text-gray-400">Amount</p>
          <p className="font-bold text-sm">Up to 5M</p>
        </div>
        <div className="card text-center space-y-1">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Users size={18} />
          </div>
          <p className="text-[10px] font-bold uppercase text-gray-400">Slots</p>
          <p className="font-bold text-sm">50 SMEs</p>
        </div>
        <div className="card text-center space-y-1">
          <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <Clock size={18} />
          </div>
          <p className="text-[10px] font-bold uppercase text-gray-400">Duration</p>
          <p className="font-bold text-sm">12 Months</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 space-y-6 pb-24">
        <div className="space-y-3">
          <h3 className="text-lg font-bold">Overview</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            This grant is designed to support young agricultural entrepreneurs in scaling their operations, improving compliance, and accessing formal markets. Funded by the Tanzania Agri-Development Fund.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-bold">Eligibility</h3>
          <ul className="space-y-2">
            {[
              'Aged between 18-35 years',
              'Registered business (BRELA)',
              'Minimum 1 year of operation',
              'Focus on sustainable practices'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-bold">Required Documents</h3>
          <div className="space-y-2">
            {[
              'Business Registration Certificate',
              'TIN Certificate',
              '6-month Bank Statement',
              'Project Proposal'
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-surface rounded-xl border border-border">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-gray-400" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
                <span className="text-[10px] font-bold uppercase text-gray-400">Required</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-border p-6 z-50">
        <button className="btn-primary w-full py-4 text-lg">
          Apply Now
        </button>
      </div>
    </div>
  );
};
