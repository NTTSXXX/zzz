import React, { useState, useRef } from 'react';
import { Partner } from '../types';

interface GridViewProps {
  partners: Partner[];
}

const GridCard: React.FC<{ partner: Partner }> = ({ partner }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative h-64 w-full rounded-3xl bg-[#0a0a0a] border border-white/5 overflow-hidden cursor-pointer transition-all duration-500 hover:border-red-500/30 hover:translate-y-[-4px]"
    >
      {/* Background Gradient Mesh (Subtle) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-neutral-900/50 to-transparent opacity-40" />

      {/* Bottom Red Glow (The key visual feature) */}
      <div 
        className={`absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-red-900/60 to-transparent transition-opacity duration-500 ${hovered ? 'opacity-100' : 'opacity-0'}`}
      />
      
      {/* Glow Point */}
      <div 
        className={`absolute bottom-[-20px] right-[-20px] w-32 h-32 bg-red-600 rounded-full blur-[60px] transition-opacity duration-500 ${hovered ? 'opacity-40' : 'opacity-0'}`} 
      />

      <div className="absolute inset-0 p-8 flex flex-col justify-between z-20">
        <div>
          <h3 className="text-xl font-medium text-neutral-200 mb-1 tracking-tight group-hover:text-white transition-colors">{partner.name}</h3>
          <p className="text-xs text-neutral-600 font-mono uppercase tracking-wider">{partner.tier}</p>
        </div>

        <div className="relative">
            {/* Description only shows on hover, slides up */}
            <div className={`transform transition-all duration-500 ease-out ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} absolute bottom-16 left-0 right-0`}>
                 <p className="text-sm text-neutral-400 leading-relaxed font-light">
                    {partner.description}
                 </p>
            </div>

            {/* Logo/Icon Area */}
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5 group-hover:border-white/10 transition-colors">
                <div className="flex items-center gap-2">
                     <span className="text-[10px] text-neutral-700 group-hover:text-red-400 transition-colors">PARTNER ID: {partner.id.padStart(3, '0')}</span>
                </div>
                <div className={`transition-all duration-500 ${hovered ? 'scale-110 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]' : 'grayscale opacity-70'}`}>
                    <img src={partner.logo} alt={partner.name} className="w-10 h-10 rounded-full" />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const GridView: React.FC<GridViewProps> = ({ partners }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
      {partners.map(partner => (
        <GridCard key={partner.id} partner={partner} />
      ))}
    </div>
  );
};

export default GridView;