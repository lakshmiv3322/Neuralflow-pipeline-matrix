
import React, { useState } from 'react';
import { pricingTiers } from '../pricingMatrix';
import PriceDisplay from './PriceDisplay';

export default function PricingSection() {
  const [currency, setCurrency] = useState('INR');
  const [isAnnual, setIsAnnual] = useState(false);

  const triggerGlobalUpdate = (newCurrency, newAnnual) => {
    window.dispatchEvent(new CustomEvent('update-global-pricing', {
      detail: { currency: newCurrency, isAnnual: newAnnual }
    }));
  };

  return (
    <div className="w-full">
    
      <div className="max-w-md mx-auto mb-16 p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between">
          <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Region:</label>
          <select 
            value={currency} 
            onChange={(e) => {
              setCurrency(e.target.value);
              triggerGlobalUpdate(e.target.value, isAnnual);
            }}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-200 focus:outline-none focus:border-purple-500"
          >
            <option value="INR">INR (₹)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
          </select>
        </div>

        <div className="w-px h-6 bg-zinc-800 hidden sm:block" />

        <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
          <span className={`text-sm font-medium transition-colors ${!isAnnual ? 'text-white' : 'text-zinc-500'}`}>Monthly</span>
          <button 
            onClick={() => {
              const nextState = !isAnnual;
              setIsAnnual(nextState);
              triggerGlobalUpdate(currency, nextState);
            }}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-all duration-300 ${isAnnual ? 'bg-purple-600' : 'bg-zinc-800'}`}
          >
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <span className={`text-sm font-medium transition-colors flex items-center gap-1.5 ${isAnnual ? 'text-cyan-400' : 'text-zinc-500'}`}>
            Annual <span className="text-[10px] font-bold px-1.5 py-0.5 bg-cyan-500/10 text-cyan-400 rounded-md border border-cyan-500/20">(-20%)</span>
          </span>
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {pricingTiers.map((tier) => (
          <div 
            key={tier.name}
            className={`p-8 rounded-2xl border transition-all duration-300 relative flex flex-col justify-between ${
              tier.popular 
                ? 'bg-gradient-to-b from-zinc-900/90 to-zinc-950 border-purple-500/80 shadow-2xl shadow-purple-500/5 md:-translate-y-3' 
                : 'bg-zinc-900/20 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/40'
            }`}
          >
            {tier.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-purple-600/30">
                Most Deployed
              </span>
            )}

            <div>
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">{tier.name}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6 h-10">{tier.desc}</p>
              
              <div className="flex items-baseline gap-2 mb-6 border-b border-zinc-900 pb-6">
                <PriceDisplay basePrice={tier.basePrice} />
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">/ Billed Cycle</span>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-zinc-300">
                    <span className="text-purple-400 text-xs">✔</span> {feat}
                  </li>
                ))}
              </ul>
            </div>

            <button className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
              tier.popular
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20 hover:bg-purple-500 hover:shadow-purple-500/40 hover:-translate-y-0.5'
                : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 hover:text-white'
            }`}>
              Provision Node
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}