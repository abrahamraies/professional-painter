import { MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';

const WhatsAppFloat = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const whatsappNumber = "+61XXXXXXXXX"; // Replace with actual number
  const phoneNumber = "+61XXXXXXXXX"; // Replace with actual number

  const handleWhatsApp = () => {
    const message = "Hi! I'm interested in your painting services. Could you please provide me with more information?";
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Google Analytics event tracking
    if (typeof gtag !== 'undefined') {
      gtag('event', 'whatsapp_click', {
        event_category: 'Contact',
        event_label: 'WhatsApp Float Button'
      });
    }
  };

  const handlePhoneCall = () => {
    window.location.href = `tel:${phoneNumber}`;
    
    // Google Analytics event tracking
    if (typeof gtag !== 'undefined') {
      gtag('event', 'phone_click', {
        event_category: 'Contact',
        event_label: 'Phone Float Button'
      });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="flex flex-col items-end space-y-3">
        {/* Expanded buttons */}
        {isExpanded && (
          <div className="flex flex-col space-y-2 animate-fade-in">
            <button
              onClick={handlePhoneCall}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              aria-label="Call us now for free quote"
              title="Call us now"
            >
              <Phone className="h-6 w-6" />
            </button>
            <button
              onClick={handleWhatsApp}
              className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              aria-label="Chat with us on WhatsApp"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="h-6 w-6" />
            </button>
          </div>
        )}

        {/* Main toggle button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
            isExpanded ? 'rotate-45' : ''
          }`}
          aria-label={isExpanded ? 'Close contact options' : 'Open contact options'}
          title="Contact Us"
        >
          <MessageCircle className="h-7 w-7" />
        </button>
      </div>

      {/* Floating tooltip */}
      {!isExpanded && (
        <div className="absolute bottom-16 right-0 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity duration-300">
          Get Free Quote!
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
        </div>
      )}
    </div>
  );
};

export default WhatsAppFloat;