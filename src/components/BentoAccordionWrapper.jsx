
import React, { useState } from 'react';
import { architectureNodes } from '../pricingMatrix';

export default function BentoAccordionWrapper() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full">
      
      <div className="block md:hidden space-y-3">
        {architectureNodes.map((node, index) => {
          const isOpen = activeIndex === index;
          return (
            <div 
              key={node.id}
              className={`border rounded-xl transition-all duration-300 ${
                isOpen ? 'bg-zinc-900 border-purple-500/50' : 'bg-zinc-900/40 border-zinc-800'
              }`}
            >
              <button
                onClick={() => setActiveIndex(index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-purple-400">NODE // {node.id}</span>
                  <h4 className="font-semibold text-zinc-200">{node.title}</h4>
                </div>
                <span className={`text-zinc-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40 border-t border-zinc-800/60' : 'max-h-0'}`}>
                <p className="p-5 text-sm text-zinc-400 leading-relaxed">{node.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      
      <div className="hidden md:grid grid-cols-3 gap-5 auto-rows-max items-stretch">
        {architectureNodes.map((node, index) => {
          const isSelected = activeIndex === index;
          return (
            <div
              key={node.id}
              onMouseEnter={() => setActiveIndex(index)}
              className={`p-6 border rounded-2xl relative overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer ${node.size} ${
                isSelected 
                  ? 'bg-zinc-900/90 border-purple-500 shadow-xl shadow-purple-500/5 -translate-y-1' 
                  : 'bg-zinc-900/30 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/50'
              }`}
            >
              <div>
                <span className="text-[10px] tracking-widest font-mono text-purple-400/80 uppercase block mb-2">
                  NODE // {node.id}
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight mb-2">{node.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-xl">{node.desc}</p>
              </div>
              
            
              {isSelected && (
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-purple-500/10 blur-2xl rounded-full pointer-events-none" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}