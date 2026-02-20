import React, { useState } from 'react';
import { Copy, Check, Phone } from 'lucide-react';

const USSDCard = ({ item }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const dialCode = `tel:${item.code.replace(/#/g, '%23')}`;

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-700 overflow-hidden hover:border-blue-500/50 transition-colors duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="w-full">
            <div className="flex justify-between items-start mb-2">
              <span className="inline-block px-2 py-1 text-xs font-semibold text-blue-400 bg-blue-900/30 rounded-md border border-blue-900/50">
                {item.provider}
              </span>
              <span className="text-xs font-medium text-slate-400 bg-slate-700/50 px-2 py-0.5 rounded-full border border-slate-700">
                {item.country}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white leading-tight">{item.title}</h3>
            <p className="text-sm text-slate-400 mt-2 line-clamp-2">{item.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mt-4">
          <div className="flex-1 flex items-center justify-between bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
            <code className="text-lg font-mono font-bold text-blue-400 tracking-wide">
              {item.code}
            </code>
          </div>
          
          <a
            href={dialCode}
            className="p-3 bg-slate-800 text-slate-400 hover:text-green-400 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all duration-200"
            title="Dial code"
          >
            <Phone size={20} />
          </a>

          <button
            onClick={handleCopy}
            className={`p-3 rounded-lg transition-all duration-200 border ${
              copied 
                ? 'bg-green-900/30 text-green-400 border-green-900/50' 
                : 'bg-slate-800 text-slate-400 hover:text-blue-400 hover:bg-slate-700 border-slate-700'
            }`}
            title="Copy code"
          >
            {copied ? <Check size={20} /> : <Copy size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default USSDCard;
