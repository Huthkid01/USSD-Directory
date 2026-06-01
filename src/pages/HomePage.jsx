import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Globe, Smartphone, CreditCard, Wifi, ChevronRight, Star, Clock, X } from 'lucide-react';
import { useUSSDData } from '../hooks/useUSSDData';
import USSDCard from '../components/USSDCard';
import SEO from '../components/SEO';
import { getCountryCode } from '../utils/countryUtils';

// Typewriter Component
const Typewriter = ({ text, speed = 50, className, onComplete, showCursor = false }) => {
  const [displayText, setDisplayText] = useState('');
  const [isCursorVisible, setIsCursorVisible] = useState(true);
  
  useEffect(() => {
    let i = 0;
    setDisplayText('');
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        if (onComplete) onComplete();
      }
    }, speed);
    
    return () => clearInterval(timer);
  }, [text, speed]);

  useEffect(() => {
    if (!showCursor) return;
    const cursorTimer = setInterval(() => {
      setIsCursorVisible(prev => !prev);
    }, 530);
    return () => clearInterval(cursorTimer);
  }, [showCursor]);
  
  return (
    <span className={className}>
      {displayText}
      {showCursor && <span className={`${isCursorVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100`}>|</span>}
    </span>
  );
};

const HomePage = () => {
  const { ussdCodes, loading, countries } = useUSSDData();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAllCountries, setShowAllCountries] = useState(false);
  const [typingStage, setTypingStage] = useState(0); // 0: Start, 1: First part done, 2: Second part done
  const resultsRef = useRef(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(
    Boolean(location.state && location.state.openSubmitModal)
  );
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');

  const openSubmitModal = () => {
    setSubmitStatus('idle');
    setSubmitError('');
    setIsSubmitModalOpen(true);
  };

  const closeSubmitModal = () => {
    setIsSubmitModalOpen(false);
    setSubmitStatus('idle');
    setSubmitError('');
  };

  const handleCodeSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    setSubmitError('');

    try {
      const response = await fetch('https://formspree.io/f/xjgeeeyn', {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        e.target.reset();
        setSubmitStatus('success');
      } else {
        const data = await response.json().catch(() => ({}));
        setSubmitError(data.error || 'Something went wrong. Please try again.');
        setSubmitStatus('error');
      }
    } catch {
      setSubmitError('Could not send your submission. Check your connection and try again.');
      setSubmitStatus('error');
    }
  };

  useEffect(() => {
    if (location.state && location.state.openSubmitModal) {
      setIsSubmitModalOpen(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  // Get Popular Codes
  const popularCodes = useMemo(() => {
    return ussdCodes.filter(code => code.isPopular).slice(0, 6);
  }, [ussdCodes]);

  // Get Recent Codes
  const recentCodes = useMemo(() => {
    return [...ussdCodes].sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated)).slice(0, 6);
  }, [ussdCodes]);

  // Filter for Search
  const filteredCodes = useMemo(() => {
    if (!searchTerm) return [];
    return ussdCodes.filter(code => 
      code.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      code.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      code.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      code.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, ussdCodes]);

  const uniqueCountries = useMemo(() => {
     const countrySet = new Set(ussdCodes.map(c => c.country));
     return Array.from(countrySet);
  }, [ussdCodes]);



  const handleCountryClick = (country) => {
    navigate(`/country/${country}`);
  };

  return (
    <div className="space-y-16 pb-12">
      <SEO />
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight min-h-[3.75rem] sm:min-h-[4.5rem] md:min-h-[5.5rem]">
              <Typewriter 
                text="The Ultimate " 
                speed={40} 
                onComplete={() => setTypingStage(1)} 
              />
              {typingStage >= 1 && (
                <span className="text-blue-500">
                  <Typewriter 
                    text="USSD Directory" 
                    speed={40} 
                    onComplete={() => setTypingStage(2)} 
                  />
                </span>
              )}
              {typingStage >= 2 && (
                <Typewriter 
                  text=" for Africa" 
                  speed={40} 
                  showCursor={true}
                />
              )}
            </h1>
            <p className={`text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto transition-opacity duration-1000 ${typingStage >= 2 ? 'opacity-100' : 'opacity-0'}`}>
              Access thousands of network codes for Airtime, Data, Banking, and more across the continent. Fast, offline-ready, and always up-to-date.
            </p>
          </div>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-xl p-2 flex items-center shadow-2xl">
              <Search className="text-slate-400 ml-3 w-6 h-6" />
              <input 
                type="text"
                placeholder="Search by code, service, country, or network..." 
                className="w-full bg-transparent border-none text-white placeholder-slate-400 focus:ring-0 px-4 py-3 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors hidden sm:block">
                Search
              </button>
            </div>
            
            {/* Live Search Results Dropdown */}
            {searchTerm && filteredCodes.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden max-h-96 overflow-y-auto hidden sm:block">
                {filteredCodes.slice(0, 8).map(code => (
                  <div 
                    key={code.id} 
                    className="p-3 hover:bg-slate-800 cursor-pointer border-b border-slate-800 last:border-0 flex justify-between items-center group"
                    onClick={() => {
                       setSearchTerm(code.title);
                       setTimeout(() => {
                         resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                       }, 100);
                    }}
                  >
                    <div>
                      <p className="font-semibold text-white group-hover:text-blue-400 transition-colors">{code.title}</p>
                      <p className="text-xs text-slate-400">{code.provider} • {code.country}</p>
                    </div>
                    <span className="font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded text-sm">{code.code}</span>
                  </div>
                ))}
                {filteredCodes.length > 8 && (
                   <div 
                     className="p-3 bg-slate-800/50 text-center text-blue-400 text-sm font-semibold cursor-pointer hover:bg-slate-800"
                     onClick={() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                   >
                     View all {filteredCodes.length} results
                   </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            {['Balance', 'Data', 'Banking', 'Transfers'].map((tag) => (
              <button key={tag} className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-slate-300 px-4 py-1.5 rounded-full text-sm font-medium transition-colors">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Country */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Globe className="text-blue-500" /> Browse by Country
          </h2>
          <button 
            onClick={() => setShowAllCountries(!showAllCountries)}
            className="text-blue-400 hover:text-blue-300 text-sm font-semibold flex items-center gap-1"
          >
            {showAllCountries ? 'View Less' : 'View All'} 
            <ChevronRight size={16} className={`transition-transform duration-300 ${showAllCountries ? 'rotate-90' : ''}`} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {(showAllCountries ? uniqueCountries : uniqueCountries.slice(0, 12)).map((country) => (
            <div key={country} 
              className="bg-slate-900/50 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 text-center cursor-pointer transition-all group"
              onClick={() => handleCountryClick(country)}
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-full overflow-hidden shadow-lg group-hover:scale-110 transition-transform ring-2 ring-slate-700 group-hover:ring-blue-500">
                <img 
                  src={`https://flagcdn.com/w80/${getCountryCode(country)}.png`} 
                  alt={country} 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-white">{country}</h3>
              <p className="text-xs text-slate-500 mt-1">{ussdCodes.filter(c => c.country === country).length} Codes</p>
            </div>
          ))}
        </div>
      </section>

      {/* Search Results Section */}
      {searchTerm && (
        <section ref={resultsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-900/30 py-12 rounded-3xl border border-blue-500/20 shadow-lg shadow-blue-900/10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Search className="text-blue-500" /> Results for "{searchTerm}"
              <span className="text-sm font-normal text-slate-400 ml-2">({filteredCodes.length} codes)</span>
            </h2>
            <button 
              onClick={() => setSearchTerm('')}
              className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-lg transition-colors"
              title="Clear search"
            >
              <X size={24} />
            </button>
          </div>
          
          {filteredCodes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCodes.map(code => (
                 <USSDCard key={code.id} item={code} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <p className="text-lg">No codes found for "{searchTerm}"</p>
              <button 
                onClick={() => setSearchTerm('')}
                className="mt-4 text-blue-400 hover:text-blue-300"
              >
                Clear search and view all
              </button>
            </div>
          )}
        </section>
      )}

      {/* Popular Codes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-900/30 py-12 rounded-3xl border border-slate-800/50">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Star className="text-yellow-500" /> Popular USSD Codes
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularCodes.map(code => (
             <USSDCard key={code.id} item={code} />
          ))}
        </div>
      </section>

      {/* Recently Updated */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Clock className="text-green-500" /> Recently Updated
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentCodes.map(code => (
             <USSDCard key={code.id} item={code} />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 border border-blue-800/30 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
           <div className="relative z-10">
             <h2 className="text-3xl font-bold text-white mb-4">Never Miss a Code Again</h2>
             <p className="text-slate-300 max-w-2xl mx-auto mb-8">
               Bookmark this page to have instant access to all essential network codes for banking, data, and airtime. Updated weekly.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
               <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-lg shadow-blue-900/20">
                 Bookmark Now
               </button>
              <button 
                className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl font-bold transition-colors border border-slate-700"
                onClick={openSubmitModal}
              >
                Submit a Code
              </button>
             </div>
           </div>
        </div>
      </section>
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 relative">
            <button
              onClick={closeSubmitModal}
              className="absolute top-3 right-3 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold text-white mb-2">Submit a USSD Code</h3>
            {submitStatus === 'success' ? (
              <div className="space-y-4">
                <p className="text-sm text-green-400">
                  Thank you! Your code submission was sent successfully. We will review it soon.
                </p>
                <button
                  type="button"
                  onClick={closeSubmitModal}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
            <>
            <p className="text-sm text-slate-300 mb-4">
              You can submit codes you want us to add or update. Your message will be sent to{' '}
              <span className="text-blue-400">odusanyauthman2019@gmail.com</span>.
            </p>
            <form
              onSubmit={handleCodeSubmit}
              className="space-y-4"
            >
              <input type="hidden" name="_subject" value="USSD Directory Code Submission" />
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1">
                  Code
                </label>
                <input
                  type="text"
                  name="code"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. *310# for balance, for MTN Nigeria"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tell us if this is a new code or an update, and for which network/country."
                />
              </div>
              {submitStatus === 'error' && submitError && (
                <p className="text-sm text-red-400">{submitError}</p>
              )}
              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                {submitStatus === 'submitting' ? 'Sending…' : 'Submit Code'}
              </button>
            </form>
            </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
