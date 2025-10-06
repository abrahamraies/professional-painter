import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Home, Building, Palette, Brush, CheckCircle, Star } from 'lucide-react';

const WhatWeDo = () => {
  const services = [
    {
      icon: Home,
      title: "Interior Painting Services",
      description: "Professional interior house painting for homes across Australia. We transform bedrooms, living rooms, kitchens, and entire homes with premium paints and expert techniques.",
      features: ["Premium quality paints", "Color consultation included", "Furniture protection", "Clean, professional finish"],
      image: "https://images.pexels.com/photos/6419167/pexels-photo-6419167.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Professional interior house painting service showing freshly painted modern living room with premium finish",
      price: "Starting from $25/sqm"
    },
    {
      icon: Building,
      title: "Exterior Painting Services", 
      description: "Expert exterior house painting and commercial building painting. Weather-resistant paints and professional techniques ensure lasting protection and curb appeal.",
      features: ["Weather-resistant coatings", "Pressure washing included", "Trim and detail work", "Long-lasting protection"],
      image: "https://images.pexels.com/photos/6474450/pexels-photo-6474450.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Professional exterior house painting showing completed residential painting project with fresh modern colors",
      price: "Starting from $35/sqm"
    },
    {
      icon: Palette,
      title: "Commercial Painting Services",
      description: "Professional commercial painting contractors for offices, retail spaces, and industrial buildings. Minimal disruption, maximum quality results.",
      features: ["Flexible scheduling", "Commercial-grade materials", "Safety compliance", "Minimal business disruption"],
      image: "https://images.pexels.com/photos/6419179/pexels-photo-6419179.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Commercial painting contractors working on office building interior with professional equipment",
      price: "Contact for quote"
    },
    {
      icon: Brush,
      title: "Specialized Painting Services",
      description: "Cabinet painting, fence painting, deck staining, and specialty coatings. Our skilled painters handle all your unique painting needs with precision.",
      features: ["Cabinet refinishing", "Fence & deck staining", "Texture painting", "Specialty coatings"],
      image: "https://images.pexels.com/photos/6474457/pexels-photo-6474457.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      alt: "Specialized painting services showing detailed cabinet refinishing and custom painting work",
      price: "Custom pricing"
    }
  ];

  const processSteps = [
    { step: 1, title: "Free Consultation & Quote", desc: "We assess your painting project and provide detailed, no-obligation quotes" },
    { step: 2, title: "Color & Material Selection", desc: "Professional color consultation and premium paint selection for best results" },
    { step: 3, title: "Preparation & Protection", desc: "Thorough surface prep, furniture protection, and area preparation" },
    { step: 4, title: "Professional Application", desc: "Expert painting using modern techniques and premium materials" },
    { step: 5, title: "Quality Inspection & Cleanup", desc: "Final quality check and complete cleanup, leaving your space pristine" }
  ];

  return (
    <>
      <Helmet>
        <title>What We Do - Professional Painting Services Australia | Interior & Exterior Painters</title>
        <meta name="description" content="Professional painting services: interior house painting, exterior painting, commercial painting contractors. Premium quality, competitive prices, Australia-wide. Free quotes available." />
        <meta name="keywords" content="interior house painting Australia, exterior painting services, commercial painting contractors, professional painters, residential painting, house painters near me, painting services Australia" />
        <link rel="canonical" href="https://yourwebsite.com/what-we-do" />
        <meta property="og:title" content="Professional Painting Services Australia - Interior & Exterior Painters" />
        <meta property="og:description" content="Comprehensive painting services: interior, exterior, and commercial painting. Professional contractors with premium materials and competitive pricing." />
        <meta property="og:url" content="https://yourwebsite.com/what-we-do" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-700 text-white py-20" role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Professional <span className="text-blue-200">Painting Services</span>
          </h1>
          <p className="text-xl text-orange-100 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            Comprehensive interior painting, exterior painting, and commercial painting services across Australia. 
            Quality workmanship, premium materials, competitive pricing.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 hover:scale-105 shadow-lg inline-block animate-fade-in-up animation-delay-400"
            aria-label="Get free quote for painting services"
          >
            Get Free Quote Today
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white" id="services" aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="services-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Professional <span className="text-blue-600">Painting Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From interior house painting to commercial painting contractors, we deliver exceptional results 
              with premium materials and expert craftsmanship across Australia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <article 
                key={index} 
                className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                itemScope 
                itemType="https://schema.org/Service"
              >
                <img 
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <service.icon className="h-8 w-8 text-blue-600 mr-3" />
                    <h3 className="text-2xl font-bold text-gray-900" itemProp="name">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed" itemProp="description">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-blue-600" itemProp="priceRange">
                      {service.price}
                    </span>
                    <Link
                      to="/contact"
                      className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
                      aria-label={`Get quote for ${service.title}`}
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50" aria-labelledby="process-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="process-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Professional <span className="text-orange-500">Painting Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From initial consultation to final cleanup, our systematic approach ensures exceptional results 
              for every interior painting and exterior painting project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-semibold text-lg text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Guarantee */}
      <section className="py-20 bg-white" role="region" aria-labelledby="guarantee-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 id="guarantee-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our <span className="text-blue-600">Painting Contractors</span>?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Star className="h-6 w-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">Premium Quality Materials</h3>
                    <p className="text-gray-600">We use only top-grade paints and materials from trusted brands, ensuring lasting results for all interior and exterior painting projects.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Star className="h-6 w-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">Experienced Professional Painters</h3>
                    <p className="text-gray-600">Our certified painting contractors have over 15 years of experience in residential and commercial painting across Australia.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Star className="h-6 w-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">100% Satisfaction Guarantee</h3>
                    <p className="text-gray-600">We stand behind our work with a comprehensive satisfaction guarantee on all interior painting and exterior painting services.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/6419203/pexels-photo-6419203.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Professional painting contractors showing quality work with premium materials and expert techniques"
                className="rounded-lg shadow-lg w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16" role="region" aria-labelledby="cta-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Painting Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Contact Australia's trusted painting contractors today. Free quotes available for all interior painting, 
            exterior painting, and commercial painting services.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 hover:scale-105 shadow-lg"
              aria-label="Get free painting quote"
            >
              Get Free Quote
            </Link>
            <a
              href="tel:+61XXXXXXXXX"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300"
              aria-label="Call professional painters now"
            >
              Call Now: +61 XXX XXX XXX
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatWeDo;