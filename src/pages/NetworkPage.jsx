import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUSSDData } from '../hooks/useUSSDData';
import { ArrowLeft, Copy, Check, Phone } from 'lucide-react';
import SEO from '../components/SEO';

const NetworkPage = () => {
  const { provider } = useParams();
  const navigate = useNavigate();
  const { ussdCodes, loading } = useUSSDData();
  const [copiedId, setCopiedId] = React.useState(null);

  const networkCodes = useMemo(() => {
    return ussdCodes.filter(c => c.provider.toLowerCase() === provider?.toLowerCase());
  }, [ussdCodes, provider]);

  const categories = useMemo(() => {
    const cats = new Set(networkCodes.map(c => c.category));
    return Array.from(cats);
  }, [networkCodes]);

  const handleCopy = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (loading) return <div className="p-20 text-center text-white">Loading...</div>;

  if (networkCodes.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <SEO title="Network Not Found" />
        <h2 className="text-3xl font-bold text-white mb-4">Network Not Found</h2>
        <p className="text-slate-400 mb-8">We couldn't find any codes for "{provider}".</p>
        <button 
          onClick={() => navigate('/')}
          className="text-blue-400 hover:text-blue-300 flex items-center gap-2"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>
      </div>
    );
  }

  // Determine Brand Color
  const getBrandColor = (prov) => {
    const p = prov.toLowerCase();
    if (p.includes('mtn')) return 'bg-yellow-500';
    if (p.includes('airtel')) return 'bg-red-600';
    if (p.includes('glo')) return 'bg-green-600';
    if (p.includes('9mobile')) return 'bg-green-800';
    if (p.includes('vodacom')) return 'bg-red-500';
    if (p.includes('safaricom')) return 'bg-green-500';
    return 'bg-blue-600';
  };

  const brandColor = getBrandColor(networkCodes[0].provider);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEO 
        title={`${provider} USSD Codes`} 
        description={`Find all valid USSD codes for ${provider} in ${networkCodes[0]?.country}. Check balance, buy data, and more.`}
        keywords={`${provider}, ${networkCodes[0]?.country}, USSD codes, balance, data`}
      />
      <button 
        onClick={() => navigate('/')}
        className="text-slate-400 hover:text-white flex items-center gap-2 mb-8 transition-colors"
      >
        <ArrowLeft size={20} /> Back to Directory
      </button>

      {/* Network Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-12 flex items-center gap-6 shadow-xl relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-64 h-64 ${brandColor} opacity-10 blur-3xl rounded-full -mr-20 -mt-20`}></div>
        
        <div className={`w-20 h-20 ${brandColor} rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-lg z-10`}>
          {networkCodes[0].provider[0]}
        </div>
        <div className="z-10">
          <h1 className="text-4xl font-bold text-white mb-2">{networkCodes[0].provider} USSD Codes</h1>
          <p className="text-slate-400">
            {networkCodes[0].country} • {networkCodes.length} Codes Available
          </p>
        </div>
      </div>

      {/* Quick Summary / Most Used */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Most Used</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {networkCodes.slice(0, 3).map(code => (
            <div key={code.id} className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl flex justify-between items-center hover:border-blue-500/30 transition-colors">
              <div>
                <p className="text-slate-300 font-medium">{code.title}</p>
                <p className="text-blue-400 font-mono text-sm">{code.code}</p>
              </div>
              <div className="flex gap-2">
                <a
                  href={`tel:${code.code.replace(/#/g, '%23')}`}
                  className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-green-400 transition-colors border border-transparent hover:border-slate-700"
                  title="Dial code"
                >
                  <Phone size={18} />
                </a>
                <button 
                  onClick={() => handleCopy(code.code, code.id)}
                  className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors border border-transparent hover:border-slate-700"
                >
                  {copiedId === code.id ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categorized Sections */}
      <div className="space-y-12">
        {categories.map(category => {
          const catCodes = networkCodes.filter(c => c.category === category);
          return (
            <div key={category}>
              <h3 className="text-xl font-bold text-white mb-4 border-l-4 border-blue-500 pl-3">
                {category} Codes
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
                    {catCodes.map(code => (
                      <tr key={code.id} className="hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-slate-200 font-medium">{code.title}</p>
                          <p className="text-slate-500 text-sm">{code.description}</p>
                        </td>
                        <td className="px-6 py-4 font-mono text-blue-400 font-medium">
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

export default NetworkPage;
