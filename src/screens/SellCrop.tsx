import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  ChevronRight, 
  Camera, 
  MapPin, 
  DollarSign,
  Scale,
  Calendar
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const SellCrop: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    crop: '',
    variety: '',
    quantity: '',
    price: '',
    location: 'Dodoma',
    harvestDate: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-lg font-bold">What are you selling?</h3>
              <div className="grid grid-cols-2 gap-3">
                {['Maize', 'Sorghum', 'Rice', 'Beans', 'Sunflower', 'Other'].map((crop) => (
                  <button 
                    key={crop}
                    onClick={() => setFormData({ ...formData, crop })}
                    className={cn(
                      "p-4 rounded-2xl border-2 text-sm font-bold transition-all",
                      formData.crop === crop ? "border-primary bg-primary/5 text-primary" : "border-border text-gray-500"
                    )}
                  >
                    {crop}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-gray-400">Variety (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. Hybrid 614"
                className="w-full bg-surface border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-primary"
                value={formData.variety}
                onChange={(e) => setFormData({ ...formData, variety: e.target.value })}
              />
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-lg font-bold">Quantity & Price</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Estimated Quantity</label>
                <div className="relative">
                  <Scale className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="number" 
                    placeholder="e.g. 10"
                    className="w-full bg-surface border border-border rounded-xl py-3 pl-10 pr-16 text-sm focus:outline-none focus:border-primary"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">TONS</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Expected Price per KG</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="number" 
                    placeholder="e.g. 650"
                    className="w-full bg-surface border border-border rounded-xl py-3 pl-10 pr-16 text-sm focus:outline-none focus:border-primary"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">TZS</span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-lg font-bold">Final Details</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Harvest Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="date" 
                    className="w-full bg-surface border border-border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary"
                    value={formData.harvestDate}
                    onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Upload Photo</label>
                <button className="w-full h-32 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:text-primary hover:border-primary transition-colors">
                  <Camera size={32} />
                  <span className="text-xs font-bold uppercase">Add Harvest Photo</span>
                </button>
              </div>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center space-y-6 py-12"
          >
            <div className="w-24 h-24 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <CheckCircle2 size={64} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-primary">Harvest Listed!</h3>
              <p className="text-sm text-gray-500 max-w-[250px]">Your {formData.crop} harvest has been posted to the marketplace. Buyers will contact you soon.</p>
            </div>
            <button 
              onClick={() => navigate('/marketplace')}
              className="btn-primary w-full"
            >
              Go to Marketplace
            </button>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-border">
        <button onClick={() => step === 4 ? navigate('/marketplace') : prevStep()} className={cn("w-10 h-10 rounded-full bg-surface flex items-center justify-center", step === 1 && "invisible")}>
          <ArrowLeft size={20} />
        </button>
        <div className="text-center">
          <h1 className="text-lg font-bold">List Harvest</h1>
          {step < 4 && <p className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Step {step} of 3</p>}
        </div>
        <div className="w-10 h-10"></div>
      </div>

      {/* Progress Bar */}
      {step < 4 && (
        <div className="w-full h-1 bg-surface">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: '0%' }}
            animate={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      )}

      <div className="p-6">
        <AnimatePresence mode="wait">
          {renderStep()}
        </AnimatePresence>
      </div>

      {/* Fixed Footer */}
      {step < 4 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md p-6 bg-white border-t border-border z-50">
          <button 
            onClick={nextStep}
            disabled={step === 1 && !formData.crop}
            className="btn-primary w-full py-4 text-lg disabled:opacity-50"
          >
            {step === 3 ? 'Post Harvest' : 'Continue'}
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
};
