import React from 'react';
import { Globe } from 'lucide-react';

const EnvironmentalImpact = ({ totalItems }) => {
  // Simple calculation: assume each item averages 0.12 kg
  const kgSaved = (totalItems * 0.12).toFixed(1);

  return (
    <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
      <div>
        <p className="text-sm uppercase font-semibold">Environmental Impact</p>
        <p className="text-3xl font-bold mt-2">You've diverted {kgSaved} KG</p>
        <p className="text-sm opacity-90">of waste from landfills this month!</p>
      </div>
      <Globe className="w-16 h-16 text-white opacity-30" />
    </div>
  );
};

export default EnvironmentalImpact;