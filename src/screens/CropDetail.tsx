import React from 'react';
import { 
  ArrowLeft, 
  Sprout, 
  Droplets, 
  Sun, 
  Thermometer, 
  CheckCircle2, 
  ChevronRight,
  Calendar,
  Info,
  AlertTriangle,
  X,
  FlaskConical,
  Beaker,
  Activity,
  Leaf,
  ShieldCheck,
  HeartPulse,
  Recycle,
  Waves,
  Hammer,
  CloudRain,
  History,
  TrendingUp,
  PlayCircle
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Type } from "@google/genai";
import { cn } from '../lib/utils';

interface SoilAdvice {
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  organicMatter: string;
  micronutrients: string;
  general: string;
}

interface Pest {
  name: string;
  imageUrl: string;
  symptoms: string;
  treatment: string;
  severity: 'low' | 'medium' | 'high';
}

interface RotationSuggestion {
  crop: string;
  benefit: string;
  icon: React.ReactNode;
}

interface GrowthStage {
  name: string;
  status: 'completed' | 'current' | 'upcoming';
  duration: string;
  description: string;
  advice: string;
  pests?: Pest[];
  fertilization?: {
    type: string;
    timing: string;
    description: string;
  };
}

const CROP_DATA: Record<string, {
  name: string;
  variety: string;
  plantedDate: string;
  expectedHarvest: string;
  stages: GrowthStage[];
  weatherAdvice: string;
  rotationSuggestions: RotationSuggestion[];
}> = {
  'maize-2024': {
    name: 'Maize',
    variety: 'Hybrid 614',
    plantedDate: 'Jan 15, 2024',
    expectedHarvest: 'May 20, 2024',
    weatherAdvice: 'High humidity expected this week. Monitor for Grey Leaf Spot (GLS) symptoms on lower leaves.',
    rotationSuggestions: [
      { crop: 'Beans', benefit: 'Fixes nitrogen in the soil for the next maize cycle.', icon: <Droplets size={16} className="text-blue-500" /> },
      { crop: 'Soybeans', benefit: 'Breaks pest cycles and improves soil structure.', icon: <Sprout size={16} className="text-green-500" /> },
      { crop: 'Sunflower', benefit: 'Deep roots help break up soil compaction.', icon: <Sun size={16} className="text-amber-500" /> }
    ],
    stages: [
      { 
        name: 'Germination', 
        status: 'completed', 
        duration: 'Week 1-2',
        description: 'Seeds absorb water and sprout.',
        advice: 'Ensure soil remains moist but not waterlogged.',
        fertilization: {
          type: 'DAP (Diammonium Phosphate)',
          timing: 'At planting',
          description: 'Apply 50kg per acre to promote strong root development.'
        }
      },
      { 
        name: 'Vegetative', 
        status: 'completed', 
        duration: 'Week 3-8',
        description: 'Rapid leaf and stem growth.',
        advice: 'Top-dress with Nitrogen-rich fertilizer (UREA/CAN) at Week 4 and 8.',
        fertilization: {
          type: 'UREA or CAN',
          timing: 'Week 4 & Week 8',
          description: 'Apply 50kg per acre as top-dressing for rapid growth.'
        }
      },
      { 
        name: 'Tasseling', 
        status: 'current', 
        duration: 'Week 9-10',
        description: 'Pollen-producing tassels emerge.',
        advice: 'Critical water stage. Any moisture stress now will significantly reduce yield.',
        pests: [
          {
            name: 'Fall Armyworm',
            imageUrl: 'https://picsum.photos/seed/fallarmyworm/200/200',
            symptoms: 'Large ragged holes in leaves, sawdust-like frass in the whorl.',
            treatment: 'Apply Neem oil or Beauveria bassiana. Handpick larvae in small plots.',
            severity: 'high'
          },
          {
            name: 'Maize Aphids',
            imageUrl: 'https://picsum.photos/seed/maizeaphids/200/200',
            symptoms: 'Sticky honeydew on leaves, yellowing, and stunted growth.',
            treatment: 'Spray with soap water or encourage natural predators like ladybugs.',
            severity: 'medium'
          }
        ]
      },
      { 
        name: 'Grain Filling', 
        status: 'upcoming', 
        duration: 'Week 11-14',
        description: 'Kernels develop and accumulate starch.',
        advice: 'Maintain consistent moisture. Protect from birds.'
      },
      { 
        name: 'Maturity', 
        status: 'upcoming', 
        duration: 'Week 15-18',
        description: 'Kernels dry and reach physiological maturity.',
        advice: 'Reduce irrigation. Prepare storage facilities.'
      },
    ]
  },
  'sorghum-2024': {
    name: 'Sorghum',
    variety: 'Serena',
    plantedDate: 'Feb 05, 2024',
    expectedHarvest: 'Jun 10, 2024',
    weatherAdvice: 'Dry spell predicted. Sorghum is drought-tolerant but ensure minimal moisture during flowering.',
    rotationSuggestions: [
      { crop: 'Cowpeas', benefit: 'Improves soil fertility and provides ground cover.', icon: <Droplets size={16} className="text-blue-500" /> },
      { crop: 'Groundnuts', benefit: 'Adds nitrogen and helps control weeds.', icon: <Sprout size={16} className="text-green-500" /> },
      { crop: 'Cotton', benefit: 'Good for long-term rotation in dry areas.', icon: <Sun size={16} className="text-amber-500" /> }
    ],
    stages: [
      { 
        name: 'Seedling', 
        status: 'completed', 
        duration: 'Week 1-3',
        description: 'Establishment of the root system.',
        advice: 'Thin out weak seedlings to maintain optimal spacing.',
        fertilization: {
          type: 'NPK (15-15-15)',
          timing: 'At planting',
          description: 'Apply 50kg per acre to support early growth.'
        }
      },
      { 
        name: 'Booting', 
        status: 'current', 
        duration: 'Week 4-7',
        description: 'Head begins to develop inside the leaf sheath.',
        advice: 'Monitor for stem borers. Apply organic pesticides if needed.',
        fertilization: {
          type: 'UREA',
          timing: 'Week 5',
          description: 'Apply 25kg per acre to boost grain development.'
        },
        pests: [
          {
            name: 'Sorghum Midge',
            imageUrl: 'https://picsum.photos/seed/sorghummidge/200/200',
            symptoms: 'Empty or "blasted" heads where grains should be.',
            treatment: 'Plant early to avoid peak midge populations. Use resistant varieties.',
            severity: 'high'
          }
        ]
      },
      { 
        name: 'Heading', 
        status: 'upcoming', 
        duration: 'Week 8-10',
        description: 'The head emerges from the sheath.',
        advice: 'Protect from birds as grains begin to form.'
      },
    ]
  },
  'sorghum-2023': {
    name: 'Sorghum',
    variety: 'Serena',
    plantedDate: 'Oct 10, 2023',
    expectedHarvest: 'Feb 15, 2024',
    weatherAdvice: 'Harvesting season. Ensure grains are dried to below 13% moisture before storage.',
    rotationSuggestions: [
      { crop: 'Cowpeas', benefit: 'Improves soil fertility and provides ground cover.', icon: <Droplets size={16} className="text-blue-500" /> },
      { crop: 'Groundnuts', benefit: 'Adds nitrogen and helps control weeds.', icon: <Sprout size={16} className="text-green-500" /> }
    ],
    stages: [
      { 
        name: 'Maturity', 
        status: 'completed', 
        duration: 'Week 15-18',
        description: 'Grains have reached full maturity.',
        advice: 'Harvest immediately to avoid bird damage and mold.'
      },
    ]
  }
};

export const CropDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const crop = id ? CROP_DATA[id] : null;
  const [isAiLoading, setIsAiLoading] = React.useState(false);
  const [aiPestAdvice, setAiPestAdvice] = React.useState<string | null>(null);
  const [showBanner, setShowBanner] = React.useState(true);
  const [soilMoisture, setSoilMoisture] = React.useState(42);
  const [newMoisture, setNewMoisture] = React.useState('');
  const [soilPh, setSoilPh] = React.useState(6.5);
  const [newPh, setNewPh] = React.useState('');
  const [moistureError, setMoistureError] = React.useState<string | null>(null);
  const [phError, setPhError] = React.useState<string | null>(null);
  const [resolvedPests, setResolvedPests] = React.useState<string[]>([]);
  const [appliedFertilizers, setAppliedFertilizers] = React.useState<string[]>([]);
  const [selectedPest, setSelectedPest] = React.useState<Pest | null>(null);
  const [soilAnalysis, setSoilAnalysis] = React.useState({
    nitrogen: 45,
    phosphorus: 20,
    potassium: 150,
    organicMatter: 2.5,
    micronutrients: 75,
  });
  const [isSoilAiLoading, setIsSoilAiLoading] = React.useState(false);
  const [soilAiAdvice, setSoilAiAdvice] = React.useState<SoilAdvice | null>(null);
  const [tempAnalysis, setTempAnalysis] = React.useState({ ...soilAnalysis });

  const calculateSoilHealthScore = () => {
    // Normalize values to 0-100
    const nScore = Math.min((soilAnalysis.nitrogen / 60) * 100, 100); // 60 is target
    const pScore = Math.min((soilAnalysis.phosphorus / 30) * 100, 100); // 30 is target
    const kScore = Math.min((soilAnalysis.potassium / 200) * 100, 100); // 200 is target
    const omScore = Math.min((soilAnalysis.organicMatter / 4) * 100, 100); // 4% is target
    const microScore = soilAnalysis.micronutrients;
    
    // pH score: 7 is perfect, 0 or 14 is worst
    const phDiff = Math.abs(soilPh - 6.5);
    const phScore = Math.max(100 - (phDiff * 20), 0);

    const totalScore = (nScore + pScore + kScore + omScore + microScore + phScore) / 6;
    return Math.round(totalScore);
  };

  const soilScore = calculateSoilHealthScore();
  const getScoreInterpretation = (score: number) => {
    if (score >= 80) return { label: 'Excellent', color: 'text-green-500', bg: 'bg-green-50', icon: <ShieldCheck className="text-green-500" /> };
    if (score >= 60) return { label: 'Good', color: 'text-blue-500', bg: 'bg-blue-50', icon: <ShieldCheck className="text-blue-500" /> };
    if (score >= 40) return { label: 'Fair', color: 'text-amber-500', bg: 'bg-amber-50', icon: <Activity className="text-amber-500" /> };
    return { label: 'Poor', color: 'text-red-500', bg: 'bg-red-50', icon: <AlertTriangle className="text-red-500" /> };
  };
  const interpretation = getScoreInterpretation(soilScore);

  const historicalWeatherData = [
    { month: 'Jan', current: 45, historical: 50 },
    { month: 'Feb', current: 52, historical: 48 },
    { month: 'Mar', current: 48, historical: 55 },
    { month: 'Apr', current: 61, historical: 58 },
    { month: 'May', current: 55, historical: 62 },
    { month: 'Jun', current: 67, historical: 65 },
  ];

  if (!crop) {
    return (
      <div className="p-6 text-center space-y-4">
        <p className="text-gray-500">Crop data not found.</p>
        <button onClick={() => navigate(-1)} className="btn-primary">Go Back</button>
      </div>
    );
  }

  const currentStage = crop.stages.find(s => s.status === 'current');
  const displayStage = currentStage || crop.stages[crop.stages.length - 1];
  const isCompleted = crop.stages.every(s => s.status === 'completed');
  const highRiskPests = currentStage?.pests?.filter(p => p.severity === 'high') || [];

  const fetchAiPestAdvice = async () => {
    if (!currentStage) return;
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `As an agricultural expert, provide a brief, actionable real-time pest alert for ${crop.name} during the ${currentStage.name} stage. Focus on common pests in Tanzania, symptoms, and organic treatments. Keep it under 100 words and sound urgent if there are known outbreaks.`,
      });
      setAiPestAdvice(response.text || "No specific AI advice available at the moment.");
    } catch (error) {
      console.error("AI Advisory Error:", error);
      setAiPestAdvice("Failed to fetch AI advice. Please check your connection.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const fetchSoilAdvice = async () => {
    setIsSoilAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `As an agricultural soil scientist, analyze these soil levels for ${crop.name}:
        - Nitrogen: ${soilAnalysis.nitrogen} mg/kg
        - Phosphorus: ${soilAnalysis.phosphorus} mg/kg
        - Potassium: ${soilAnalysis.potassium} mg/kg
        - Organic Matter: ${soilAnalysis.organicMatter}%
        - Micronutrients Score: ${soilAnalysis.micronutrients}/100
        - Soil pH: ${soilPh}
        Provide specific, actionable recommendations for each nutrient category and a general summary.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              nitrogen: { type: Type.STRING, description: "Recommendation for Nitrogen" },
              phosphorus: { type: Type.STRING, description: "Recommendation for Phosphorus" },
              potassium: { type: Type.STRING, description: "Recommendation for Potassium" },
              organicMatter: { type: Type.STRING, description: "Recommendation for Organic Matter" },
              micronutrients: { type: Type.STRING, description: "Recommendation for Micronutrients" },
              general: { type: Type.STRING, description: "General summary recommendation" },
            },
            required: ["nitrogen", "phosphorus", "potassium", "organicMatter", "micronutrients", "general"],
          },
        },
      });
      
      if (response.text) {
        setSoilAiAdvice(JSON.parse(response.text));
      }
    } catch (error) {
      console.error("Soil AI Error:", error);
    } finally {
      setIsSoilAiLoading(false);
    }
  };

  return (
    <div className="space-y-6 bg-surface min-h-screen pb-24">
      {/* High Risk Banner */}
      <AnimatePresence>
        {highRiskPests.length > 0 && !isCompleted && showBanner && (
          <motion.div 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="bg-red-600 text-white px-6 py-3 flex items-center justify-between sticky top-0 z-[100] shadow-lg"
          >
            <div 
              className="flex items-center gap-3 cursor-pointer flex-1"
              onClick={() => {
                const element = document.getElementById('pest-alerts');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase tracking-widest">High Risk Pest Alert</span>
                <p className="text-[10px] font-medium opacity-80">{highRiskPests[0].name} detected in region</p>
              </div>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowBanner(false);
              }}
              className="p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-primary text-white p-6 pb-12 relative overflow-hidden">
        <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-white/70">
          <ArrowLeft size={20} />
          <span className="text-xs font-bold uppercase tracking-widest">Back</span>
        </button>
        <div className="flex justify-between items-end relative z-10">
          <div>
            <span className="badge bg-accent text-primary mb-2">{crop.variety}</span>
            <h1 className="text-3xl font-bold">{crop.name}</h1>
            <p className="text-white/70 text-sm">Planted: {crop.plantedDate}</p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center">
            <Sprout size={32} className="text-accent" />
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* Quick Info Cards */}
      <div className="px-6 -mt-8 relative z-20 grid grid-cols-2 gap-4">
        <div className="card shadow-lg flex flex-col gap-1">
          <span className="text-[10px] font-bold uppercase text-gray-400">Current Stage</span>
          <p className="font-bold text-primary">{isCompleted ? 'Completed' : displayStage?.name}</p>
        </div>
        <div className="card shadow-lg flex flex-col gap-1">
          <span className="text-[10px] font-bold uppercase text-gray-400">{isCompleted ? 'Harvested' : 'Est. Harvest'}</span>
          <p className="font-bold text-primary">{crop.expectedHarvest}</p>
        </div>
      </div>

      {/* Weather Alert */}
      <div className="px-6">
        <div className="card bg-amber-50 border-amber-200 p-4 flex gap-3">
          <AlertTriangle className="text-amber-600 shrink-0" size={20} />
          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase text-amber-800">Weather Advisory</h4>
            <p className="text-xs text-amber-700 leading-relaxed">{crop.weatherAdvice}</p>
          </div>
        </div>
      </div>

      {/* Pest Alerts Section */}
      {!isCompleted && currentStage?.pests && (
        <div id="pest-alerts" className="px-6 space-y-4 scroll-mt-20">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold">Pest Alerts</h3>
            <button 
              onClick={fetchAiPestAdvice}
              disabled={isAiLoading}
              className={cn(
                "text-[10px] font-bold uppercase px-3 py-1.5 rounded-full flex items-center gap-2 transition-all",
                isAiLoading ? "bg-gray-100 text-gray-400" : "bg-accent text-primary shadow-sm hover:shadow-md active:scale-95"
              )}
            >
              <div className={cn("w-1.5 h-1.5 rounded-full", isAiLoading ? "bg-gray-300" : "bg-primary animate-pulse")} />
              {isAiLoading ? 'Consulting AI...' : 'Consult Live AI'}
            </button>
          </div>

          <AnimatePresence>
            {aiPestAdvice && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="card bg-primary text-white p-5 space-y-3 border-none mb-4 shadow-xl relative overflow-hidden"
              >
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2">
                    <Info size={16} className="text-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">AI Real-time Advisory</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                    <span className="text-[8px] font-bold uppercase text-accent">Live</span>
                  </div>
                </div>
                <p className="text-sm opacity-90 leading-relaxed italic relative z-10">"{aiPestAdvice}"</p>
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-4">
            {currentStage.pests.map((pest, i) => (
              <div key={i} className={cn(
                "card border-l-4 p-4 space-y-3",
                pest.severity === 'high' ? "border-l-red-500 bg-red-50/30" : 
                pest.severity === 'medium' ? "border-l-amber-500 bg-amber-50/30" : 
                "border-l-blue-500 bg-blue-50/30"
              )}>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                      <img 
                        src={pest.imageUrl} 
                        alt={pest.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <h4 className="font-bold text-primary">{pest.name}</h4>
                  </div>
                  <span className={cn(
                    "text-[8px] font-bold uppercase px-2 py-0.5 rounded flex items-center gap-1",
                    pest.severity === 'high' ? "bg-red-100 text-red-600" : 
                    pest.severity === 'medium' ? "bg-amber-100 text-amber-600" : 
                    "bg-blue-100 text-blue-600"
                  )}>
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      pest.severity === 'high' ? "bg-red-500 animate-pulse" : 
                      pest.severity === 'medium' ? "bg-amber-500" : 
                      "bg-blue-500"
                    )} />
                    {pest.severity} risk
                  </span>
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-gray-400 block">Symptoms</span>
                    <p className="text-xs text-gray-700">{pest.symptoms}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-gray-400 block">Organic Treatment</span>
                    <p className="text-xs text-gray-700 font-medium">{pest.treatment}</p>
                  </div>
                </div>
                
                <div className="pt-3 flex gap-2 border-t border-gray-100">
                  <button 
                    onClick={() => {
                      if (resolvedPests.includes(pest.name)) {
                        setResolvedPests(resolvedPests.filter(p => p !== pest.name));
                      } else {
                        setResolvedPests([...resolvedPests, pest.name]);
                      }
                    }}
                    className={cn(
                      "flex-1 py-2 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center justify-center gap-2",
                      resolvedPests.includes(pest.name) 
                        ? "bg-green-100 text-green-700 border border-green-200" 
                        : "bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200"
                    )}
                  >
                    {resolvedPests.includes(pest.name) ? (
                      <>
                        <CheckCircle2 size={14} />
                        Resolved
                      </>
                    ) : (
                      'Mark as Resolved'
                    )}
                  </button>
                  <button 
                    onClick={() => setSelectedPest(pest)}
                    className="flex-1 py-2 rounded-lg text-[10px] font-bold uppercase bg-primary/5 text-primary border border-primary/10 hover:bg-primary/10 transition-all"
                  >
                    Get More Info
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Current Stage Fertilization Section */}
      {!isCompleted && currentStage?.fertilization && (
        <div className="px-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold">Fertilization Alert</h3>
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-accent/10 text-primary border border-accent/20">
              Current Stage
            </span>
          </div>
          <div className="card border-l-4 border-l-accent p-4 space-y-3 bg-accent/5">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Sprout size={20} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">{currentStage.fertilization.type}</h4>
                  <p className="text-[10px] font-bold uppercase text-gray-400">{currentStage.fertilization.timing}</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">{currentStage.fertilization.description}</p>
            <div className="pt-3 border-t border-gray-100">
              <button 
                onClick={() => {
                  const fertId = `${currentStage.name}-${currentStage.fertilization?.type}`;
                  if (appliedFertilizers.includes(fertId)) {
                    setAppliedFertilizers(appliedFertilizers.filter(f => f !== fertId));
                  } else {
                    setAppliedFertilizers([...appliedFertilizers, fertId]);
                  }
                }}
                className={cn(
                  "w-full py-2 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center justify-center gap-2",
                  appliedFertilizers.includes(`${currentStage.name}-${currentStage.fertilization?.type}`)
                    ? "bg-green-100 text-green-700 border border-green-200"
                    : "bg-primary text-white shadow-sm active:scale-95"
                )}
              >
                {appliedFertilizers.includes(`${currentStage.name}-${currentStage.fertilization?.type}`) ? (
                  <>
                    <CheckCircle2 size={14} />
                    Applied
                  </>
                ) : (
                  'Mark as Applied'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Growth Stages */}
      <div className="px-6 space-y-4">
        <h3 className="text-lg font-bold">Growth Roadmap</h3>
        <div className="space-y-6 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
          {crop.stages.map((stage, i) => (
            <div key={i} className="relative pl-12">
              <div className={cn(
                "absolute left-0 w-10 h-10 rounded-full border-4 border-white flex items-center justify-center z-10 transition-all",
                stage.status === 'completed' ? "bg-primary text-white" :
                stage.status === 'current' ? "bg-accent text-primary scale-110 shadow-md" :
                "bg-surface text-gray-300 border-border"
              )}>
                {stage.status === 'completed' ? <CheckCircle2 size={18} /> : <span className="text-xs font-bold">{i + 1}</span>}
              </div>
              <div className={cn(
                "card space-y-2",
                stage.status === 'current' && "border-accent ring-1 ring-accent/30"
              )}>
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-sm">{stage.name}</h4>
                  <span className="text-[10px] font-bold uppercase text-gray-400">{stage.duration}</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{stage.description}</p>
                {stage.status === 'current' && (
                  <div className="mt-3 p-3 bg-accent/10 rounded-xl border border-accent/20 space-y-2">
                    <div className="flex items-center gap-2 text-primary">
                      <Info size={14} />
                      <span className="text-[10px] font-bold uppercase">Expert Advice</span>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed font-medium">{stage.advice}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fertilization Schedule */}
      <div className="px-6 space-y-4">
        <h3 className="text-lg font-bold">Fertilization Schedule</h3>
        <div className="space-y-6 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
          {crop.stages.filter(s => s.fertilization).map((stage, i) => (
            <div key={i} className="relative pl-12">
              <div className="absolute left-0 w-10 h-10 rounded-full border-4 border-white bg-accent text-primary flex items-center justify-center z-10 shadow-sm">
                <Sprout size={18} />
              </div>
              <div className="card space-y-2 border-l-4 border-l-accent">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-primary">{stage.fertilization?.type}</h4>
                    <p className="text-[10px] font-bold uppercase text-gray-400">{stage.name} Stage • {stage.fertilization?.timing}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{stage.fertilization?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Crop Rotation Suggestions */}
      <div className="px-6 space-y-4">
        <h3 className="text-lg font-bold">Crop Rotation Suggestions</h3>
        <div className="space-y-3">
          {crop.rotationSuggestions.map((suggestion, i) => (
            <div key={i} className="card p-4 flex items-start gap-4 hover:border-accent/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                {suggestion.icon}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-primary">{suggestion.crop}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{suggestion.benefit}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex gap-3">
          <Info className="text-blue-500 shrink-0" size={18} />
          <p className="text-[10px] text-blue-700 leading-relaxed">
            Crop rotation helps maintain soil health, breaks pest cycles, and improves overall yield sustainability.
          </p>
        </div>
      </div>

      {/* Environmental Conditions */}
      <div className="px-6 space-y-4">
        <h3 className="text-lg font-bold">Field Conditions</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="card p-3 flex flex-col items-center gap-2 text-center">
            <Droplets size={20} className="text-blue-500" />
            <span className="text-[8px] font-bold uppercase text-gray-400">Soil Moisture</span>
            <p className="font-bold text-xs">{soilMoisture}%</p>
          </div>
          <div className="card p-3 flex flex-col items-center gap-2 text-center">
            <FlaskConical size={20} className="text-purple-500" />
            <span className="text-[8px] font-bold uppercase text-gray-400">Soil pH</span>
            <p className="font-bold text-xs">{soilPh}</p>
          </div>
          <div className="card p-3 flex flex-col items-center gap-2 text-center">
            <Sun size={20} className="text-amber-500" />
            <span className="text-[8px] font-bold uppercase text-gray-400">Light Intensity</span>
            <p className="font-bold text-xs">High</p>
          </div>
          <div className="card p-3 flex flex-col items-center gap-2 text-center">
            <Thermometer size={20} className="text-red-500" />
            <span className="text-[8px] font-bold uppercase text-gray-400">Soil Temp</span>
            <p className="font-bold text-xs">24°C</p>
          </div>
        </div>
      </div>

      {/* Soil Moisture Tracking */}
      <div className="px-6 space-y-4">
        <div className="card p-5 space-y-4 border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Droplets className="text-blue-500" size={20} />
              <h3 className="font-bold">Soil Moisture Tracking</h3>
            </div>
            <span className="text-[10px] font-bold uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Real-time</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-full h-full text-gray-100 fill-current">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
              </svg>
              <div className="absolute inset-0 overflow-hidden" style={{ clipPath: 'path("M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z")' }}>
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${soilMoisture}%` }}
                  className="absolute bottom-0 left-0 right-0 bg-blue-500 transition-all duration-1000"
                />
              </div>
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-blue-900 drop-shadow-sm">
                {soilMoisture}%
              </span>
            </div>

            <div className="flex-1 space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-gray-500">Current Level</span>
                  <div className="flex items-center gap-1">
                    <span className={cn(
                      "font-bold",
                      soilMoisture >= 40 && soilMoisture <= 60 ? "text-green-600" : "text-blue-600"
                    )}>
                      {soilMoisture}%
                    </span>
                    {soilMoisture >= 40 && soilMoisture <= 60 && (
                      <CheckCircle2 size={12} className="text-green-500" />
                    )}
                  </div>
                </div>
                <div className="relative w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  {/* Recommended Range Highlight */}
                  <div className="absolute left-[40%] right-[40%] top-0 bottom-0 bg-green-500/20 border-x border-green-500/30 z-0" />
                  
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${soilMoisture}%` }}
                    className={cn(
                      "h-full relative z-10 transition-all duration-1000",
                      soilMoisture >= 40 && soilMoisture <= 60 ? "bg-green-500" : "bg-blue-500"
                    )}
                  />
                </div>
                <div className="flex justify-between text-[8px] font-bold text-gray-400 uppercase tracking-tighter">
                  <span>Dry</span>
                  <span className="text-green-600">Optimal (40-60%)</span>
                  <span>Wet</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 flex gap-2">
            <div className="relative flex-1">
              <input 
                type="number" 
                placeholder="Enter moisture %"
                value={newMoisture}
                onChange={(e) => {
                  setNewMoisture(e.target.value);
                  setMoistureError(null);
                }}
                className={cn(
                  "w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-all",
                  moistureError ? "border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-gray-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                )}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">%</span>
            </div>
            <button 
              onClick={() => {
                const val = parseInt(newMoisture);
                if (newMoisture === '') {
                  setMoistureError('Please enter a value');
                  return;
                }
                if (isNaN(val) || val < 0 || val > 100) {
                  setMoistureError('Enter a value between 0-100');
                  return;
                }
                setSoilMoisture(val);
                setNewMoisture('');
                setMoistureError(null);
              }}
              className="bg-blue-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:shadow-md active:scale-95 transition-all"
            >
              Log
            </button>
          </div>
          {moistureError && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] text-red-500 font-bold"
            >
              {moistureError}
            </motion.p>
          )}
          <p className="text-[10px] text-gray-400 italic">
            Last logged: Just now • Recommended: 40-60% for {crop.name}
          </p>
        </div>
      </div>

      {/* Soil pH Tracking */}
      <div className="px-6 space-y-4">
        <div className="card p-5 space-y-4 border-l-4 border-l-purple-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FlaskConical className="text-purple-500" size={20} />
              <h3 className="font-bold">Soil pH Tracking</h3>
            </div>
            <span className="text-[10px] font-bold uppercase text-purple-600 bg-purple-50 px-2 py-0.5 rounded">Analysis</span>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-gray-500">Current pH Level</span>
              <span className="text-purple-600 font-bold">{soilPh}</span>
            </div>
            <div className="relative h-2 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-full">
              <motion.div 
                initial={{ left: 0 }}
                animate={{ left: `${(soilPh / 14) * 100}%` }}
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-purple-600 rounded-full shadow-sm -ml-1.5"
              />
            </div>
            <div className="flex justify-between text-[8px] font-bold text-gray-400 uppercase tracking-tighter">
              <span>Acidic (0)</span>
              <span>Neutral (7)</span>
              <span>Alkaline (14)</span>
            </div>
          </div>

          <div className="pt-2 flex gap-2">
            <div className="relative flex-1">
              <input 
                type="number" 
                step="0.1"
                min="0"
                max="14"
                placeholder="Enter pH value"
                value={newPh}
                onChange={(e) => {
                  setNewPh(e.target.value);
                  setPhError(null);
                }}
                className={cn(
                  "w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-all",
                  phError ? "border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-gray-200 focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                )}
              />
            </div>
            <button 
              onClick={() => {
                const val = parseFloat(newPh);
                if (newPh === '') {
                  setPhError('Please enter a value');
                  return;
                }
                if (isNaN(val) || val < 0 || val > 14) {
                  setPhError('Enter a value between 0-14');
                  return;
                }
                setSoilPh(val);
                setNewPh('');
                setPhError(null);
              }}
              className="bg-purple-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:shadow-md active:scale-95 transition-all"
            >
              Log
            </button>
          </div>
          {phError && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] text-red-500 font-bold"
            >
              {phError}
            </motion.p>
          )}
          <p className="text-[10px] text-gray-400 italic">
            Recommended pH: 5.5 - 7.0 for {crop.name}
          </p>
        </div>
      </div>

      {/* Soil Analysis Section */}
      <div className="px-6 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold">Soil Analysis</h3>
          <button 
            onClick={fetchSoilAdvice}
            disabled={isSoilAiLoading}
            className={cn(
              "text-[10px] font-bold uppercase px-3 py-1.5 rounded-full flex items-center gap-2 transition-all",
              isSoilAiLoading ? "bg-gray-100 text-gray-400" : "bg-primary text-white shadow-sm hover:shadow-md active:scale-95"
            )}
          >
            <Beaker size={14} className={isSoilAiLoading ? "animate-spin" : ""} />
            {isSoilAiLoading ? 'Analyzing...' : 'AI Soil Advice'}
          </button>
        </div>

        {/* Soil Health Score Gauge */}
        <div className="card p-6 flex flex-col items-center gap-4 bg-white shadow-sm border-none relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <HeartPulse size={80} />
          </div>
          
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="58"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="8"
                className="text-gray-100"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="58"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={364.4}
                initial={{ strokeDashoffset: 364.4 }}
                animate={{ strokeDashoffset: 364.4 - (364.4 * soilScore) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className={interpretation.color}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-primary">{soilScore}</span>
              <span className="text-[10px] font-bold uppercase text-gray-400">Score</span>
            </div>
          </div>

          <div className="text-center space-y-1">
            <div className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider", interpretation.bg, interpretation.color)}>
              {interpretation.icon}
              {interpretation.label} Condition
            </div>
            <p className="text-xs text-gray-500 max-w-[200px] leading-relaxed">
              Your soil health is {interpretation.label.toLowerCase()} based on current NPK, pH, and organic matter levels.
            </p>
          </div>
        </div>

        <AnimatePresence>
          {soilAiAdvice && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="space-y-4"
            >
              {/* General Summary */}
              <div className="card bg-accent text-primary p-5 space-y-3 border-none shadow-lg relative overflow-hidden">
                <div className="flex items-center gap-2 relative z-10">
                  <Activity size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">AI Soil Recommendation</span>
                </div>
                <p className="text-sm leading-relaxed relative z-10 font-medium">{soilAiAdvice.general}</p>
                <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
              </div>

              {/* Specific Recommendations Sub-section */}
              <div className="card p-5 space-y-4 bg-white/50 backdrop-blur-sm border-accent/20">
                <h4 className="text-xs font-bold uppercase text-primary flex items-center gap-2">
                  <Info size={14} />
                  Specific Recommendations
                </h4>
                <div className="grid gap-3">
                  {[
                    { label: 'Nitrogen', value: soilAiAdvice.nitrogen, icon: <Activity size={12} className="text-blue-500" /> },
                    { label: 'Phosphorus', value: soilAiAdvice.phosphorus, icon: <Activity size={12} className="text-green-500" /> },
                    { label: 'Potassium', value: soilAiAdvice.potassium, icon: <Activity size={12} className="text-amber-500" /> },
                    { label: 'Organic Matter', value: soilAiAdvice.organicMatter, icon: <Leaf size={12} className="text-emerald-500" /> },
                    { label: 'Micronutrients', value: soilAiAdvice.micronutrients, icon: <Beaker size={12} className="text-purple-500" /> },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                      <div className="mt-0.5">{item.icon}</div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase text-gray-400">{item.label}</span>
                        <p className="text-xs text-gray-700 leading-relaxed">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="card p-5 space-y-6">
          {/* NPK Levels */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase text-gray-400 flex items-center gap-2">
              <Activity size={14} />
              NPK Levels (mg/kg)
            </h4>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Nitrogen (N)', key: 'nitrogen', color: 'bg-blue-500', max: 100 },
                { label: 'Phosphorus (P)', key: 'phosphorus', color: 'bg-green-500', max: 50 },
                { label: 'Potassium (K)', key: 'potassium', color: 'bg-amber-500', max: 300 },
              ].map((nutrient) => (
                <div key={nutrient.key} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span>{nutrient.label.split(' ')[0]}</span>
                    <span>{soilAnalysis[nutrient.key as keyof typeof soilAnalysis]}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(soilAnalysis[nutrient.key as keyof typeof soilAnalysis] / nutrient.max) * 100}%` }}
                      className={cn("h-full", nutrient.color)}
                    />
                  </div>
                  <input 
                    type="number"
                    value={tempAnalysis[nutrient.key as keyof typeof tempAnalysis]}
                    onChange={(e) => setTempAnalysis({ ...tempAnalysis, [nutrient.key]: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-gray-50 border border-gray-100 rounded-lg px-2 py-1 text-[10px] focus:outline-none focus:ring-1 focus:ring-primary/20"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Organic Matter & Micronutrients */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-2">
                <Leaf size={14} />
                Organic Matter (%)
              </h4>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-primary">{soilAnalysis.organicMatter}%</span>
                <input 
                  type="number"
                  step="0.1"
                  value={tempAnalysis.organicMatter}
                  onChange={(e) => setTempAnalysis({ ...tempAnalysis, organicMatter: parseFloat(e.target.value) || 0 })}
                  className="w-16 bg-gray-50 border border-gray-100 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase text-gray-400 flex items-center gap-2">
                <Beaker size={14} />
                Micronutrients
              </h4>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-primary">{soilAnalysis.micronutrients}/100</span>
                <input 
                  type="number"
                  value={tempAnalysis.micronutrients}
                  onChange={(e) => setTempAnalysis({ ...tempAnalysis, micronutrients: parseFloat(e.target.value) || 0 })}
                  className="w-16 bg-gray-50 border border-gray-100 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>

          <button 
            onClick={() => setSoilAnalysis({ ...tempAnalysis })}
            className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold shadow-sm hover:shadow-md active:scale-[0.98] transition-all"
          >
            Update Analysis Results
          </button>
        </div>
      </div>

      {/* Soil Health Tips */}
      <div className="px-6 space-y-4">
        <h3 className="text-lg font-bold">Soil Health Tips</h3>
        <div className="grid gap-4">
          <div className="card p-4 flex gap-4 items-start bg-green-50/50 border-green-100">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
              <Recycle size={20} className="text-green-600" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-green-800">Composting</h4>
              <p className="text-xs text-green-700 leading-relaxed">
                Add organic matter like crop residues and manure to improve soil structure and nutrient retention for your {crop.name}.
              </p>
            </div>
          </div>

          <div className="card p-4 flex gap-4 items-start bg-blue-50/50 border-blue-100">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
              <Waves size={20} className="text-blue-600" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-blue-800">Cover Cropping</h4>
              <p className="text-xs text-blue-700 leading-relaxed">
                Plant legumes or grasses during off-seasons to prevent erosion and fix nitrogen naturally in the soil.
              </p>
            </div>
          </div>

          <div className="card p-4 flex gap-4 items-start bg-amber-50/50 border-amber-100">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
              <Hammer size={20} className="text-amber-600" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-amber-800">Minimal Tillage</h4>
              <p className="text-xs text-amber-700 leading-relaxed">
                Reduce soil disturbance to preserve beneficial microbial life and maintain natural soil drainage patterns.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Historical Weather Data */}
      <div className="px-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Weather Patterns</h3>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-gray-400">
            <History size={14} />
            Historical vs Current
          </div>
        </div>

        <div className="card p-5 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <CloudRain className="text-blue-500" size={18} />
              <h4 className="font-bold text-sm">Rainfall Comparison (mm)</h4>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Comparing current season rainfall with the 5-year historical average for the {crop.name} region.
            </p>
          </div>

          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalWeatherData}>
                <defs>
                  <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHist" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '12px'
                  }}
                />
                <Legend 
                  verticalAlign="top" 
                  align="right" 
                  iconType="circle"
                  wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', paddingBottom: '20px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="current" 
                  name="Current Season"
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorCurrent)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="historical" 
                  name="5yr Average"
                  stroke="#94a3b8" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fillOpacity={1} 
                  fill="url(#colorHist)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-amber-700">
              <TrendingUp size={16} />
              <span className="text-[10px] font-bold uppercase">Trend Analysis</span>
            </div>
            <p className="text-xs text-amber-800 leading-relaxed font-medium">
              Rainfall is currently 12% lower than the historical average. Consider supplementary irrigation during the upcoming grain filling stage.
            </p>
          </div>
        </div>
      </div>

      {/* Video Tips */}
      <div className="px-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Video Tips</h3>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-gray-400">
            <PlayCircle size={14} />
            Expert Advice
          </div>
        </div>

        <div className="card p-5 space-y-4 overflow-hidden">
          <div className="space-y-2">
            <h4 className="font-bold text-sm">Technique: Sustainable {crop.name} Farming</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Learn the best practices for maximizing your {crop.name} yield while preserving soil health.
            </p>
          </div>

          <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 shadow-inner">
            <iframe 
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder video
              title={`Sustainable ${crop.name} Farming Tips`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Sprout size={16} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-primary">AgriExpert Tanzania</span>
                <span className="text-[8px] text-gray-400">4.8k views • 2 weeks ago</span>
              </div>
            </div>
            <button className="text-[10px] font-bold uppercase text-primary bg-primary/5 px-3 py-1.5 rounded-full hover:bg-primary/10 transition-colors">
              More Tips
            </button>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md p-6 bg-white border-t border-border z-50">
        <button className="btn-primary w-full py-4 text-lg">
          Log Activity
        </button>
      </div>

      {/* Pest Detail Modal */}
      <AnimatePresence>
        {selectedPest && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPest(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="relative w-full max-w-md bg-white rounded-t-[32px] sm:rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 space-y-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className={cn(
                      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                      selectedPest.severity === 'high' ? "bg-red-100 text-red-600" : 
                      selectedPest.severity === 'medium' ? "bg-amber-100 text-amber-600" : 
                      "bg-blue-100 text-blue-600"
                    )}>
                      <div className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        selectedPest.severity === 'high' ? "bg-red-500 animate-pulse" : 
                        selectedPest.severity === 'medium' ? "bg-amber-500" : 
                        "bg-blue-500"
                      )} />
                      {selectedPest.severity} Severity
                    </div>
                    <h2 className="text-2xl font-bold text-primary">{selectedPest.name}</h2>
                  </div>
                  <button 
                    onClick={() => setSelectedPest(null)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="w-full h-48 rounded-2xl overflow-hidden border border-gray-100">
                  <img 
                    src={selectedPest.imageUrl} 
                    alt={selectedPest.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 text-gray-400">
                      <AlertTriangle size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Symptoms & Identification</span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {selectedPest.symptoms}
                    </p>
                  </div>

                  <div className="p-4 bg-green-50 border border-green-100 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 text-green-600">
                      <ShieldCheck size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Organic Control Measures</span>
                    </div>
                    <p className="text-sm text-green-800 leading-relaxed font-medium">
                      {selectedPest.treatment}
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 text-blue-600">
                      <Info size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Prevention Tips</span>
                    </div>
                    <ul className="text-xs text-blue-800 space-y-1 list-disc pl-4">
                      <li>Maintain optimal plant spacing for airflow.</li>
                      <li>Regularly scout the field, especially under leaves.</li>
                      <li>Encourage natural predators like ladybugs and lacewings.</li>
                      <li>Remove and destroy heavily infested plant parts.</li>
                    </ul>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedPest(null)}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
