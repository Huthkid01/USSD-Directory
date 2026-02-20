import React from 'react';
import SEO from '../components/SEO';

const DisclaimerPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-slate-300">
      <SEO 
        title="Disclaimer - USSD Directory" 
        description="Disclaimer regarding the accuracy and usage of USSD codes listed on this directory."
      />
      <h1 className="text-3xl font-bold text-white mb-8">Disclaimer</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">Not Affiliated with Network Providers</h2>
          <p>
            USSD Directory is an independent informational resource. We are <strong>not affiliated, associated, authorized, endorsed by, or in any way officially connected</strong> with MTN, Airtel, Glo, 9mobile, Safaricom, Vodacom, or any other mobile network operator mentioned on this website.
          </p>
          <p className="mt-2">
            All product and company names are trademarks™ or registered® trademarks of their respective holders. Use of them does not imply any affiliation with or endorsement by them.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">Accuracy of Codes</h2>
          <p>
            While we strive to keep our database up to date, USSD codes and service menus are subject to change by network operators without notice. 
            We cannot guarantee the absolute accuracy of every code listed. 
            <span className="text-yellow-500 block mt-2">
              <strong>Warning:</strong> Always verify the code and the service costs with your network provider before executing transactions. We are not responsible for any loss of funds or airtime resulting from the use of these codes.
            </span>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">User Responsibility</h2>
          <p>
            Users are responsible for ensuring they are dialing the correct code for their specific region, plan, and device. Some codes may not work on all tariff plans or devices.
          </p>
        </section>
      </div>
    </div>
  );
};

export default DisclaimerPage;
