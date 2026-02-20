import React from 'react';
import SEO from '../components/SEO';

const TermsPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-slate-300">
      <SEO 
        title="Terms of Service - USSD Directory" 
        description="Terms of Service for using USSD Directory."
      />
      <h1 className="text-3xl font-bold text-white mb-8">Terms of Service</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
          <p>
            By accessing and using USSD Directory, you accept and agree to be bound by the terms and provision of this agreement.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">2. Use License</h2>
          <p>
            Permission is granted to temporarily download one copy of the materials (information or software) on USSD Directory's website for personal, non-commercial transitory viewing only.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">3. Disclaimer</h2>
          <p>
            The materials on USSD Directory's website are provided on an 'as is' basis. USSD Directory makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">4. Accuracy of Materials</h2>
          <p>
            The materials appearing on USSD Directory's website could include technical, typographical, or photographic errors. USSD Directory does not warrant that any of the materials on its website are accurate, complete, or current.
          </p>
        </section>
        
         <p className="text-sm text-slate-500 mt-8">Last Updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
};

export default TermsPage;
