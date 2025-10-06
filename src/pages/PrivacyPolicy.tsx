import { Helmet } from 'react-helmet-async';

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - Australian Professional Painters</title>
        <meta name="description" content="Privacy Policy for Australian Professional Painters. How we collect, use, and protect your personal information." />
        <link rel="canonical" href="https://yourwebsite.com/privacy-policy" />
      </Helmet>

      <div className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg text-gray-600 space-y-6">
            <p><strong>Last Updated:</strong> January 2025</p>
            
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as when you contact us for quotes, 
                use our services, or communicate with us. This may include your name, email address, 
                phone number, address, and details about your painting project.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">How We Use Your Information</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>To provide and improve our painting services</li>
                <li>To communicate with you about your project</li>
                <li>To send you quotes and service information</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Information Sharing</h2>
              <p>
                We do not sell, trade, or otherwise transfer your personal information to third parties 
                without your consent, except as described in this policy or as required by law.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at 
                <a href="mailto:info@aussiepainters.com.au" className="text-blue-600 hover:text-blue-700"> info@aussiepainters.com.au</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;