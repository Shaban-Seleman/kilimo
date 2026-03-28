import React from 'react';
import { 
  ArrowLeft, 
  CloudRain, 
  Sun, 
  Wind, 
  Thermometer, 
  Droplets,
  Cloud,
  CloudLightning,
  ChevronRight,
  Calendar
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Line, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

interface ForecastDay {
  day: string;
  temp: string;
  condition: string;
  icon: React.ReactNode;
  rainProb: string;
}

const WEEKLY_FORECAST: ForecastDay[] = [
  { day: 'Mon', temp: '28°/22°', condition: 'Sunny', icon: <Sun className="text-amber-500" size={24} />, rainProb: '5%' },
  { day: 'Tue', temp: '26°/21°', condition: 'Partly Cloudy', icon: <Cloud className="text-gray-400" size={24} />, rainProb: '20%' },
  { day: 'Wed', temp: '24°/20°', condition: 'Showers', icon: <CloudRain className="text-blue-500" size={24} />, rainProb: '80%' },
  { day: 'Thu', temp: '23°/19°', condition: 'Thunderstorms', icon: <CloudLightning className="text-gray-600" size={24} />, rainProb: '95%' },
  { day: 'Fri', temp: '25°/21°', condition: 'Cloudy', icon: <Cloud className="text-gray-400" size={24} />, rainProb: '40%' },
  { day: 'Sat', temp: '27°/22°', condition: 'Sunny', icon: <Sun className="text-amber-500" size={24} />, rainProb: '10%' },
  { day: 'Sun', temp: '29°/23°', condition: 'Sunny', icon: <Sun className="text-amber-500" size={24} />, rainProb: '5%' },
];

const CHART_DATA = WEEKLY_FORECAST.map(item => {
  const [high, low] = item.temp.split('/').map(t => parseInt(t));
  const rain = parseInt(item.rainProb);
  return {
    day: item.day,
    high,
    low,
    rain
  };
});

export const WeatherDetail: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 bg-surface min-h-screen pb-24">
      {/* Header */}
      <div className="bg-primary text-white p-6 pb-12 relative overflow-hidden">
        <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-white/70">
          <ArrowLeft size={20} />
          <span className="text-xs font-bold uppercase tracking-widest">Back</span>
        </button>
        <div className="flex justify-between items-end relative z-10">
          <div>
            <h1 className="text-3xl font-bold mb-1">Dodoma</h1>
            <p className="text-white/70 text-sm">March 27, 2026</p>
          </div>
          <div className="text-right">
            <p className="text-5xl font-bold">28°C</p>
            <p className="text-accent font-bold text-sm uppercase tracking-wider">Sunny</p>
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* Current Details */}
      <div className="px-6 -mt-8 relative z-20">
        <div className="card grid grid-cols-2 gap-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Droplets size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-gray-400">Humidity</span>
              <p className="font-bold text-sm">65%</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Sun size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-gray-400">UV Index</span>
              <p className="font-bold text-sm">High</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-50 text-gray-600 flex items-center justify-center">
              <Wind size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-gray-400">Wind Speed</span>
              <p className="font-bold text-sm">12 km/h</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <Thermometer size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-gray-400">Pressure</span>
              <p className="font-bold text-sm">1012 hPa</p>
            </div>
          </div>
        </div>
      </div>

      {/* Forecast Chart */}
      <div className="px-6 space-y-4">
        <h3 className="text-lg font-bold">Forecast Trends</h3>
        <div className="card p-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={CHART_DATA} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 600, fill: '#9ca3af' }}
              />
              <YAxis 
                yAxisId="left"
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 600, fill: '#9ca3af' }}
                unit="°"
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 600, fill: '#9ca3af' }}
                unit="%"
                domain={[0, 100]}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
              />
              <Legend 
                verticalAlign="top" 
                align="right" 
                iconType="circle"
                wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', paddingBottom: '10px' }}
              />
              <Bar 
                yAxisId="right" 
                dataKey="rain" 
                name="Rain %" 
                fill="#3b82f6" 
                radius={[4, 4, 0, 0]} 
                opacity={0.2}
              />
              <Line 
                yAxisId="left" 
                type="monotone" 
                dataKey="high" 
                name="High" 
                stroke="#ef4444" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6 }}
              />
              <Line 
                yAxisId="left" 
                type="monotone" 
                dataKey="low" 
                name="Low" 
                stroke="#3b82f6" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Agri-Advisory */}
      <div className="px-6">
        <div className="card bg-primary text-white p-5 space-y-3 border-none">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent text-primary flex items-center justify-center">
              <CloudRain size={18} />
            </div>
            <h3 className="font-bold text-sm uppercase tracking-wider">Agri-Advisory</h3>
          </div>
          <p className="text-sm opacity-80 leading-relaxed">
            Expect heavy rain on Wednesday. Ensure your drainage systems are clear to prevent waterlogging in your maize plots.
          </p>
          <button className="text-accent font-bold text-xs uppercase tracking-widest flex items-center gap-1">
            View Full Report <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Weekly Forecast */}
      <div className="px-6 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold">7-Day Forecast</h3>
          <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-gray-400">
            <Calendar size={12} />
            <span>Weekly</span>
          </div>
        </div>

        <div className="space-y-3">
          {WEEKLY_FORECAST.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card flex justify-between items-center p-4"
            >
              <div className="flex gap-4 items-center w-24">
                <span className="font-bold text-sm text-gray-700">{item.day}</span>
                {item.icon}
              </div>
              <div className="flex-1 text-center">
                <p className="text-[10px] font-bold uppercase text-gray-400">{item.condition}</p>
                <div className="flex items-center justify-center gap-1 text-blue-500 text-[10px] font-bold uppercase">
                  <CloudRain size={10} />
                  <span>{item.rainProb}</span>
                </div>
              </div>
              <div className="text-right w-24">
                <p className="font-bold text-primary">{item.temp}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Historical Data CTA */}
      <div className="px-6">
        <div className="card border-dashed border-2 border-primary/30 bg-primary/5 p-6 flex flex-col items-center text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center">
            <Calendar size={24} />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold">Historical Weather</h4>
            <p className="text-xs text-gray-500">Compare current season with previous years to plan better.</p>
          </div>
          <button className="text-primary font-bold text-sm uppercase tracking-wider">Access Archive</button>
        </div>
      </div>
    </div>
  );
};
