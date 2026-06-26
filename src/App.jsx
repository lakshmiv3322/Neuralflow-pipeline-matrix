
import React from 'react';
import BentoAccordionWrapper from './components/BentoAccordionWrapper';
import PricingSection from './components/PricingSection';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden selection:bg-purple-500/30">
      
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[1200px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full animate-pulse duration-[7000ms]" />
        <div className="absolute top-[25%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full animate-pulse duration-[4000ms]" />
      </div>

      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold tracking-wider text-xl text-white">
            <span className="text-purple-500">⚡</span>NEURALFLOW
          </div>
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-wider text-zinc-400">
            {['Features', 'Architecture', 'API Docs', 'Pricing', 'Status'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase().replace(' ', '-')}`} 
                className="transition-colors hover:text-white"
              >
                {link}
              </a>
            ))}
          </nav>
          <button className="px-4 py-2 text-xs font-semibold text-zinc-400 border border-zinc-800 rounded-lg hover:text-white hover:border-zinc-600 transition-all duration-300">
            Console // Live
          </button>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-6 pb-24">
        
        <section id="features" className="pt-24 pb-20 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-cyan-400 bg-cyan-500/5 border border-cyan-500/20 rounded-full mb-8 tracking-wide uppercase shadow-inner">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            AI-Driven Orchestration: Automating Enterprise Data Pipelines
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400 mb-6 max-w-4xl mx-auto leading-tight">
            Automate Multi-Variant <br />Data Infrastructures In Real-Time
          </h1>

          <p className="text-base md:text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            An enterprise-grade orchestration pipeline executing reactive state isolation streams flawlessly down to targeted atomic nodes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 text-sm font-semibold text-white bg-purple-600 border border-purple-500/30 rounded-xl shadow-lg shadow-purple-600/20 transition-all duration-300 hover:bg-purple-500 hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0">
              View Live Tariff Models
            </button>
            <button className="w-full sm:w-auto px-8 py-4 text-sm font-semibold text-zinc-400 bg-zinc-900/30 border border-zinc-800 rounded-xl transition-all duration-300 hover:text-white hover:bg-zinc-900 hover:border-zinc-700">
              Explore System Grid
            </button>
          </div>
        </section>

        
        <section id="architecture" className="py-20 border-t border-zinc-900/60">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">Next-Gen Architecture Matrix</h2>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Hover over the grids on desktop or tap panels on mobile. The active focus index persists perfectly through layout reflow transitions.
            </p>
          </div>
          <BentoAccordionWrapper />
        </section>

        
        <section id="pricing" className="py-20 border-t border-zinc-900/60">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">Flexible, Scalable Infrastructure Pricing</h2>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Configure dynamic resource distribution models dynamically tied to regional tariff matrix variables.
            </p>
          </div>
          <PricingSection />
        </section>

      </main>

    
      <footer className="border-t border-zinc-900 bg-zinc-950 py-8 text-center text-xs font-mono text-zinc-600">
        &copy; 2026 NEURALFLOW LABS. ALL CORE NODE PROTOCOLS REPLICATED SAFELY.
      </footer>
    </div>
  );
}