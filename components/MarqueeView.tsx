import React from 'react';
import { Partner } from '../types';

interface MarqueeViewProps {
  partners: Partner[];
}

const MarqueeView: React.FC<MarqueeViewProps> = ({ partners }) => {
  // Duplicate the list to ensure seamless looping
  const row1 = [...partners, ...partners];
  const row2 = [...partners.reverse(), ...partners.reverse()]; 

  const Card = ({ p }: { p: Partner }) => (
    <div className="flex items-center gap-4 p-4 mx-4 rounded-xl border border-white/5 bg-neutral-900/40 backdrop-blur-sm w-[280px] shrink-0 hover:border-red-900/50 hover:bg-red-950/10 transition-all duration-300 cursor-pointer group">
      <img src={p.logo} alt={p.name} className="w-10 h-10 rounded-full grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300" />
      <div>
        <h3 className="font-semibold text-neutral-400 group-hover:text-red-100 transition-colors text-sm">{p.name}</h3>
        <p className="text-[10px] text-neutral-600 uppercase tracking-wider">{p.tier}</p>
      </div>
    </div>
  );

  return (
    <div className="relative w-full overflow-hidden py-12 flex flex-col gap-6">
      {/* Left Fade */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[#050505] to-transparent pointer-events-none" />
      {/* Right Fade */}
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[#050505] to-transparent pointer-events-none" />

      {/* Row 1: Left to Right */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row1.map((p, i) => (
          <Card key={`${p.id}-row1-${i}`} p={p} />
        ))}
      </div>

      {/* Row 2: Right to Left */}
      <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused]">
        {row2.map((p, i) => (
          <Card key={`${p.id}-row2-${i}`} p={p} />
        ))}
      </div>
    </div>
  );
};

export default MarqueeView;