import React from 'react';
import SEO from '../components/SEO';

const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SEO title="About Us" description="Learn more about the USSD Directory project and our mission to simplify mobile connectivity in Africa." />
      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-xl backdrop-blur-sm">
        <h1 className="text-4xl font-extrabold text-white mb-8">About USSD Directory</h1>
        
        <div className="space-y-6 text-lg text-slate-300">
          <p>
            Welcome to the most comprehensive and up-to-date USSD code directory for Africa. 
            Our mission is to simplify the mobile experience for millions of users by providing 
            easy access to essential network codes.
          </p>
          
          <p>
            In an era where connectivity is crucial, remembering hundreds of shortcodes for 
            airtime, data bundles, banking, and utility payments can be overwhelming. 
            USSD Directory bridges this gap by offering a centralized, searchable, and 
            categorized platform.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Why Use This Directory?</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-blue-500 text-xl">✓</span>
              <span><strong>Verified Codes:</strong> We regularly update our database to ensure accuracy.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 text-xl">✓</span>
              <span><strong>Multi-Country Support:</strong> Covering major networks across Nigeria, Kenya, South Africa, Ghana, and more.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 text-xl">✓</span>
              <span><strong>Offline Friendly:</strong> Designed to load fast and be accessible even with low data.</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Disclaimer</h2>
          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 text-base text-slate-400">
            <p>
              The USSD codes listed on this website are property of their respective network providers 
              (MTN, Airtel, Glo, 9mobile, Safaricom, Vodacom, etc.). While we strive to keep 
              information accurate, network providers may change codes without notice. 
              We are not affiliated with any mobile network operator.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
