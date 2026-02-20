import React, { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUSSDData } from '../hooks/useUSSDData';
import { ArrowLeft, Copy, Check, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import { getCountryCode } from '../utils/countryUtils';

const CountryPage = () => {
  const { country } = useParams();
  const navigate = useNavigate();
  const { ussdCodes, loading } = useUSSDData();
  const [copiedId, setCopiedId] = useState(null);

  const countryCodes = useMemo(() => {
    // Case-insensitive comparison for country name
    return ussdCodes.filter(c => c.country.toLowerCase() === country?.toLowerCase());
  }, [ussdCodes, country]);

  // Get distinct providers in this country
  const providers = useMemo(() => {
    const provs = new Set(countryCodes.map(c => c.provider));
    return Array.from(provs);
  }, [countryCodes]);

  const handleCopy = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Helper to get actual proper casing of country name from data if possible, or capitalize
  const displayCountry = countryCodes.length > 0 ? countryCodes[0].country : country.charAt(0).toUpperCase() + country.slice(1);

  if (loading) return <div className="p-20 text-center text-white">Loading...</div>;

  if (countryCodes.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <SEO title="Country Not Found" />
        <h2 className="text-3xl font-bold text-white mb-4">Country Not Found</h2>
        <p className="text-slate-400 mb-8">We couldn't find any codes for "{country}".</p>
        <button 
          onClick={() => navigate('/')}
          className="text-blue-400 hover:text-blue-300 flex items-center gap-2"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEO 
        title={`${displayCountry} USSD Codes`} 
        description={`Find all valid USSD codes for mobile networks in ${displayCountry}. Check balance, buy data, and more.`}
        keywords={`${displayCountry}, USSD codes, balance, data, ${providers.join(', ')}`}
      />
      <button 
        onClick={() => navigate('/')}
        className="text-slate-400 hover:text-white flex items-center gap-2 mb-8 transition-colors"
      >
        <ArrowLeft size={20} /> Back to Directory
      </button>

      {/* Country Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-12 flex items-center gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 opacity-10 blur-3xl rounded-full -mr-20 -mt-20"></div>
        
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center shadow-lg z-10 overflow-hidden border-2 border-slate-700">
          <img 
            src={`https://flagcdn.com/w160/${getCountryCode(displayCountry)}.png`} 
            alt={displayCountry} 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="z-10">
          <h1 className="text-4xl font-bold text-white mb-2">{displayCountry} USSD Codes</h1>
          <p className="text-slate-400">
            {providers.length} Networks • {countryCodes.length} Codes Available
          </p>
        </div>
      </div>

      {/* Codes Grouped by Provider */}
      <div className="space-y-12">
        {providers.map(provider => {
          const providerCodes = countryCodes.filter(c => c.provider === provider);
          
          return (
            <div key={provider}>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                {provider}
              </h3>
              
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-900 border-b border-slate-800">
                    <tr>
                      <th className="px-6 py-4 text-slate-400 font-semibold text-sm">Service</th>
                      <th className="px-6 py-4 text-slate-400 font-semibold text-sm">Code</th>
                      <th className="px-6 py-4 text-slate-400 font-semibold text-sm text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {providerCodes.map(code => (
                      <tr key={code.id} className="hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-slate-200 font-medium">{code.title}</p>
                          <p className="text-slate-500 text-sm">{code.description}</p>
                          <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                            {code.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono text-blue-400 font-medium whitespace-nowrap">
                          {code.code}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <a
                              href={`tel:${code.code.replace(/#/g, '%23')}`}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-green-400 rounded-lg text-sm font-medium transition-colors border border-slate-700"
                              title="Dial code"
                            >
                              <Phone size={14} /> Dial
                            </a>
                            <button 
                              onClick={() => handleCopy(code.code, code.id)}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors border border-slate-700"
                            >
                              {copiedId === code.id ? (
                                <>
                                  <Check size={14} className="text-green-500" /> Copied
                                </>
                              ) : (
                                <>
                                  <Copy size={14} /> Copy
                                </>
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CountryPage;
