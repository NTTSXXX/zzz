import React, { useState, useCallback } from 'react';
import { Partner } from '../types';
import { generatePartnerSynergyReport } from '../services/geminiService';
import { Sparkles, Loader2, Cpu } from 'lucide-react';

interface AIInsightPanelProps {
  partners: Partner[];
}

const AIInsightPanel: React.FC<AIInsightPanelProps> = ({ partners }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = useCallback(async () => {
    setLoading(true);
    try {
      const report = await generatePartnerSynergyReport(partners);
      setInsight(report);
    } finally {
      setLoading(false);
    }
  }, [partners]);

  return (
    <div className="w-full max-w-2xl mx-auto mb-16">
      <div className="relative group rounded-2xl bg-neutral-900/40 border border-white/5 overflow-hidden transition-all hover:border-red-500/20">
        
        {/* Simple red glow line at top */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-50" />

        <div className="relative z-10 p-8 flex flex-col items-center text-center">
           
           {!insight && !loading && (
             <>
               <div className="mb-6 p-4 rounded-full bg-red-950/30 border border-red-900/30">
                  <Cpu className="w-6 h-6 text-red-500" />
               </div>
               <h3 className="text-lg font-semibold text-white mb-2">Ecosystem Intelligence</h3>
               <p className="text-neutral-500 mb-8 text-sm max-w-sm font-light">
                 Generate a synergy report using our Gemini integration.
               </p>
               <button
                 onClick={handleGenerate}
                 className="px-8 py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition-all shadow-lg flex items-center gap-2"
               >
                 <Sparkles className="w-3 h-3" />
                 Initialize Scan
               </button>
             </>
           )}

           {loading && (
             <div className="py-6 flex flex-col items-center">
                <Loader2 className="w-8 h-8 text-red-500 animate-spin mb-4" />
                <p className="text-red-500/70 text-xs animate-pulse font-mono tracking-widest">PROCESSING NODES...</p>
             </div>
           )}

           {insight && !loading && (
             <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 text-left w-full">
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Analysis Complete</span>
                </div>
                <p className="text-neutral-300 leading-7 font-light text-sm">
                  {insight}
                </p>
                <div className="mt-6 flex justify-end">
                    <button 
                    onClick={() => setInsight(null)}
                    className="text-[10px] text-neutral-600 hover:text-red-400 uppercase tracking-widest transition-colors"
                    >
                    Reset Terminal
                    </button>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default AIInsightPanel;