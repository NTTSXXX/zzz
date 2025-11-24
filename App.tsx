import React, { useState } from 'react';
import { VisualizationMode } from './types';
import { MOCK_PARTNERS } from './constants';
import MarqueeView from './components/MarqueeView';
import GridView from './components/GridView';
import NetworkView from './components/NetworkView';
import AIInsightPanel from './components/AIInsightPanel';
import { Grid3X3, Activity, Infinity as InfinityIcon, Hexagon } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<VisualizationMode>('grid');

  return (
    <div className="min-h-screen w-full bg-[#050505] relative text-neutral-300 overflow-x-hidden font-sans">
      
      {/* Ambient Red Glow - Top Left */}
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-red-900/20 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen" />
      
      {/* Header */}
      <header className="border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center">
              <Hexagon className="text-red-600 fill-red-900/30 w-8 h-8" strokeWidth={1.5} />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">NEXUS<span className="text-red-600">CORE</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-500">
            <a href="#" className="hover:text-red-400 transition-colors">Ecosystem</a>
            <a href="#" className="hover:text-red-400 transition-colors">Integrations</a>
            <a href="#" className="hover:text-red-400 transition-colors">Insights</a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16">
        
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-block px-3 py-1 mb-4 rounded-full border border-red-900/30 bg-red-950/10 backdrop-blur-sm">
             <span className="text-[10px] uppercase tracking-[0.2em] text-red-400 font-semibold">Strategic Partners</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Comprehensive & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">Insightful</span>
          </h1>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto font-light">
            Our full ecosystem audit ensures performance and scalability.
            Connecting the dots between infrastructure, security, and AI.
          </p>
        </div>

        {/* AI Section */}
        <AIInsightPanel partners={MOCK_PARTNERS} />

        {/* Controls */}
        <div className="flex justify-center mb-16">
          <div className="bg-neutral-900/50 p-1 rounded-full border border-white/5 flex items-center gap-1 backdrop-blur-sm shadow-2xl">
            <button
              onClick={() => setMode('marquee')}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                mode === 'marquee' 
                  ? 'bg-red-700 text-white shadow-[0_0_20px_rgba(185,28,28,0.4)]' 
                  : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/5'
              }`}
            >
              <InfinityIcon className="w-4 h-4" />
              Flow
            </button>
            <button
              onClick={() => setMode('grid')}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                mode === 'grid' 
                  ? 'bg-red-700 text-white shadow-[0_0_20px_rgba(185,28,28,0.4)]' 
                  : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/5'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
              Grid
            </button>
            <button
              onClick={() => setMode('network')}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                mode === 'network' 
                  ? 'bg-red-700 text-white shadow-[0_0_20px_rgba(185,28,28,0.4)]' 
                  : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/5'
              }`}
            >
              <Activity className="w-4 h-4" />
              Network
            </button>
          </div>
        </div>

        {/* Visualization Container */}
        <div className="min-h-[600px] transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
          {mode === 'marquee' && (
            <div className="animate-in fade-in duration-700">
              <MarqueeView partners={MOCK_PARTNERS} />
            </div>
          )}
          {mode === 'grid' && (
             <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
               <GridView partners={MOCK_PARTNERS} />
             </div>
          )}
          {mode === 'network' && (
            <div className="animate-in zoom-in-95 duration-700">
              <NetworkView partners={MOCK_PARTNERS} />
            </div>
          )}
        </div>

      </main>

      <footer className="border-t border-white/5 py-12 bg-black text-center text-neutral-600 text-xs uppercase tracking-widest">
        <p>&copy; 2024 Nexus Core Inc. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;