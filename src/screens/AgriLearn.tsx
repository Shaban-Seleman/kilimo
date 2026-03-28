import React from 'react';
import { 
  Search, 
  Filter, 
  PlayCircle, 
  Clock, 
  BookOpen, 
  Award,
  ChevronRight,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';

export const AgriLearn: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative h-56 bg-gray-900 overflow-hidden">
        <img 
          src="https://picsum.photos/seed/learn/800/600" 
          alt="Learn" 
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
          <span className="badge bg-accent text-primary w-fit mb-2">AgriLearn</span>
          <h1 className="text-3xl font-bold text-white mb-2">Knowledge Journey</h1>
          <p className="text-white/70 text-sm max-w-[250px]">Master the art of modern farming with expert-led courses.</p>
        </div>
      </div>

      {/* Milestone Card */}
      <div className="px-6">
        <div className="card bg-surface border-none flex items-center gap-4 p-5">
          <div className="w-14 h-14 rounded-full border-4 border-primary/20 flex items-center justify-center relative">
            <Award className="text-primary" size={24} />
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle 
                cx="28" cy="28" r="24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4" 
                className="text-primary"
                strokeDasharray="150"
                strokeDashoffset="45"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-bold">Next Milestone</h4>
            <p className="text-xs text-gray-500">Complete 2 more modules to earn your 'Maize Expert' badge.</p>
          </div>
          <ChevronRight className="text-gray-400" size={20} />
        </div>
      </div>

      {/* Search & Categories */}
      <div className="px-6 space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search courses..." 
              className="w-full bg-surface border border-border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <button className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-gray-600">
            <Filter size={20} />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['All', 'Crops', 'Business', 'Livestock', 'Tech'].map((cat, i) => (
            <button 
              key={i} 
              className={i === 0 ? "bg-primary text-white px-4 py-2 rounded-full text-xs font-bold" : "bg-surface text-gray-500 px-4 py-2 rounded-full text-xs font-bold border border-border"}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Course List */}
      <div className="px-6 space-y-4 pb-6">
        <h3 className="text-lg font-bold">Featured Courses</h3>
        <div className="space-y-4">
          {[
            {
              title: 'Modern Maize Cultivation',
              instructor: 'Dr. Anna Mushi',
              duration: '2h 15m',
              rating: 4.8,
              students: '1.2k',
              image: 'https://picsum.photos/seed/maize1/400/200'
            },
            {
              title: 'Agribusiness for Youth',
              instructor: 'Sami Salum',
              duration: '1h 45m',
              rating: 4.9,
              students: '850',
              image: 'https://picsum.photos/seed/business/400/200'
            },
            {
              title: 'Post-Harvest Management',
              instructor: 'Prof. Juma',
              duration: '3h 00m',
              rating: 4.7,
              students: '2.1k',
              image: 'https://picsum.photos/seed/harvest/400/200'
            }
          ].map((course, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card p-0 overflow-hidden flex flex-col"
            >
              <div className="relative h-32">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 text-[10px] font-bold">
                  <Star size={10} className="text-amber-500 fill-amber-500" />
                  {course.rating}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/20">
                  <PlayCircle size={48} className="text-white" />
                </div>
              </div>
              <div className="p-4 space-y-2">
                <h4 className="font-bold leading-tight">{course.title}</h4>
                <p className="text-xs text-gray-500">by {course.instructor}</p>
                <div className="flex justify-between items-center pt-2">
                  <div className="flex gap-3 text-[10px] font-bold uppercase text-gray-400">
                    <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                    <span className="flex items-center gap-1"><BookOpen size={12} /> {course.students}</span>
                  </div>
                  <button className="text-primary font-bold text-xs uppercase tracking-wider">Start</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
