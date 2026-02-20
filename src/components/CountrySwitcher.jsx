import React from 'react';
import { Globe } from 'lucide-react';

const CountrySwitcher = ({ countries, activeCountry, setActiveCountry }) => {
  return (
    <div className="flex items-center space-x-2 bg-slate-800/80 backdrop-blur-sm rounded-lg p-1 border border-slate-700 shadow-sm">
      <div className="pl-2">
        <Globe className="w-4 h-4 text-slate-400" />
      </div>
      <select
        value={activeCountry}
        onChange={(e) => setActiveCountry(e.target.value)}
        className="bg-transparent border-none text-sm font-medium text-slate-200 focus:ring-0 cursor-pointer py-1 pr-8 pl-2 outline-none [&>option]:bg-slate-800 [&>option]:text-white"
      >
        {countries.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CountrySwitcher;
