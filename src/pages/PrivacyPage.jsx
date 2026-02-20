import React from 'react';
import SEO from '../components/SEO';

const PrivacyPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-slate-300">
      <SEO 
        title="Privacy Policy - USSD Directory" 
        description="Privacy Policy for USSD Directory. Learn how we handle your data."
      />
      <h1 className="text-3xl font-bold text-white mb-8">Privacy Policy</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">1. Information We Collect</h2>
          <p>
            We do not collect any personal information. USSD Directory is a static information resource. 
            We do not require user accounts, and we do not track individual usage patterns that can be linked to a specific person.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">2. Cookies</h2>
          <p>
            We may use local storage to save your preferences, such as Dark Mode settings. 
            We do not use tracking cookies for advertising purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">3. Third-Party Links</h2>
          <p>
            Our website contains links to third-party websites and uses USSD codes that interact with mobile network operators. 
            We are not responsible for the privacy practices of these external entities.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">4. Updates</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page.
          </p>
        </section>
        
        <p className="text-sm text-slate-500 mt-8">Last Updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
};

export default PrivacyPage;
