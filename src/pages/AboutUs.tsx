import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Award, Users, Clock, Shield, Star, CheckCircle } from 'lucide-react';

const AboutUs = () => {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "Sydney, NSW",
      rating: 5,
      text: "Absolutely fantastic work! The team transformed our entire house with their professional painting services. Highly recommend for anyone looking for quality painters in Sydney.",
      service: "Interior & Exterior Painting"
    },
    {
      name: "David Thompson",
      location: "Melbourne, VIC",
      rating: 5,
      text: "Professional, reliable, and affordable painting contractors. They completed our commercial project on time and within budget. Best painters in Melbourne!",
      service: "Commercial Painting"
    },
    {
      name: "Emma Johnson",
      location: "Brisbane, QLD",
      rating: 5,
      text: "Excellent house painting service from start to finish. Clean, efficient, and the quality of workmanship is outstanding. Will definitely use them again!",
      service: "Residential Painting"
    }
  ];

  const achievements = [
    { icon: Award, title: "15+ Years Experience", desc: "Professional painting expertise across Australia" },
    { icon: Users, title: "500+ Happy Clients", desc: "Residential and commercial painting projects completed" },
    { icon: Clock, title: "On-Time Completion", desc: "95% of projects completed on schedule" },
    { icon: Shield, title: "Fully Licensed & Insured", desc: "Complete peace of mind for every project" }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Professional Painters Australia | 15+ Years Experience</title>
        <meta name="description" content="Professional painters with 15+ years experience across Australia. Licensed, insured, and certified painting contractors. Interior & exterior painting specialists. Free quotes available." />
        <meta name="keywords" content="about professional painters Australia, experienced painting contractors, licensed painters, certified house painters, interior painting specialists, exterior painting experts" />
        <link rel="canonical" href="https://yourwebsite.com/" />
        <meta property="og:title" content="About Professional Painters Australia - 15+ Years Experience" />
        <meta property="og:description" content="Meet Australia's leading professional painters. Licensed, certified, and experienced painting contractors serving residential and commercial clients nationwide." />
        <meta property="og:url" content="https://yourwebsite.com/" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20" role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Professional <span className="text-orange-400">Painters</span> Australia
              </h1>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                With over 15 years of experience, we're Australia's trusted painting contractors specializing in 
                interior painting, exterior painting, and commercial projects. Quality workmanship guaranteed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg text-center"
                  aria-label="Get free painting quote today"
                >
                  Get Free Quote Today
                </Link>
                <Link
                  to="/what-we-do"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 text-center"
                  aria-label="View our painting services"
                >
                  View Our Services
                </Link>
              </div>
            </div>
            <div className="animate-fade-in-right">
              <img 
                src="https://images.pexels.com/photos/6474471/pexels-photo-6474471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Professional painters working on exterior house painting project in Australia"
                className="rounded-lg shadow-2xl w-full h-auto"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white" id="about" aria-labelledby="about-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="about-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Our <span className="text-blue-600">Professional Painting Services</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              As Australia's premier painting contractors, we combine years of expertise with modern techniques 
              to deliver exceptional interior painting, exterior painting, and commercial painting solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {achievements.map((item, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 bg-gray-50"
              >
                <item.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Business Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.pexels.com/photos/6419181/pexels-photo-6419181.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Professional painting team with equipment and tools ready for house painting project"
                className="rounded-lg shadow-lg w-full h-auto"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Our Story: Australia's <span className="text-orange-500">Trusted Painting Experts</span>
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2008, we began as a small team of passionate painting professionals with a vision 
                  to provide exceptional house painting services across Australia. Today, we're recognized as 
                  leading painting contractors serving residential and commercial clients nationwide.
                </p>
                <p>
                  Our certified painters specialize in interior painting, exterior painting, and commercial 
                  projects. We use premium paints and modern techniques to ensure lasting results that exceed 
                  expectations while maintaining competitive pricing.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span>Licensed & Certified Painters</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span>Premium Quality Paints</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span>Free Detailed Quotes</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span>100% Satisfaction Guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What Our <span className="text-blue-600">Satisfied Clients</span> Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what homeowners and businesses say about our 
              professional painting services across Australia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                itemScope 
                itemType="https://schema.org/Review"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-4 leading-relaxed italic">
                  "{testimonial.text}"
                </blockquote>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900" itemProp="author">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-sm text-blue-600 font-medium mt-1">{testimonial.service}</p>
                </div>
                <meta itemProp="reviewRating" content={testimonial.rating.toString()} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-orange-500 text-white py-16" role="region" aria-labelledby="cta-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Property?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Contact Australia's leading painting contractors today for your free, no-obligation quote. 
            Professional interior and exterior painting services nationwide.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 hover:scale-105 shadow-lg inline-block"
            aria-label="Contact us for free painting quote"
          >
            Get Your Free Quote Now
          </Link>
        </div>
      </section>
    </>
  );
};

export default AboutUs;