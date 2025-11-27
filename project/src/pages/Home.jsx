import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Users, Shield, Clock } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Shield,
      title: 'Trusted Professionals',
      description: 'All our service providers are verified, insured, and highly rated by customers.'
    },
    {
      icon: Clock,
      title: 'Quick Booking',
      description: 'Book services in minutes with our streamlined booking process and instant confirmation.'
    },
    {
      icon: Star,
      title: 'Quality Guaranteed',
      description: 'We ensure top-quality service with our satisfaction guarantee and rating system.'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Happy Customers' },
    { number: '500+', label: 'Verified Professionals' },
    { number: '50+', label: 'Service Categories' },
    { number: '99%', label: 'Satisfaction Rate' }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-8 py-12">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Professional Home
            <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">Services Made Easy</span>
          </h1>
          
          <p className="text-xl md:text-2xl bg-gradient-to-r from-gray-700 via-blue-600 to-teal-600 bg-clip-text text-transparent max-w-3xl mx-auto leading-relaxed">
            Connect with trusted professionals for all your home maintenance needs. 
            Quality service, transparent pricing, and guaranteed satisfaction.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/services"
            className="group bg-gradient-to-r from-blue-600 to-emerald-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-emerald-600 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <span>Browse Services</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            to="/signup"
            className="group border-2 border-transparent bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-border px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center space-x-2 relative overflow-hidden"
          >
            <span className="absolute inset-0 bg-white rounded-xl m-0.5"></span>
            <span className="relative bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>Join as Customer</span>
            </span>
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center items-center gap-6 pt-8 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>Verified Professionals</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>Instant Booking</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>Satisfaction Guaranteed</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="bg-gradient-to-r from-gray-600 to-blue-500 bg-clip-text text-transparent font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-teal-600 bg-clip-text text-transparent">
            Why Choose HomeServices?
          </h2>
          <p className="text-xl bg-gradient-to-r from-gray-600 to-blue-500 bg-clip-text text-transparent max-w-2xl mx-auto">
            We make it easy to find and book trusted professionals for your home
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-8 text-center hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-blue-100 rounded-full">
                  <feature.icon className="h-8 w-8 text-blue-600" style={{
                    filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.3))'
                  }} />
                </div>
              </div>
              <h3 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent mb-4">
                {feature.title}
              </h3>
              <p className="bg-gradient-to-r from-gray-600 to-gray-500 bg-clip-text text-transparent leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 rounded-2xl shadow-xl p-12 text-center text-white">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Get Started?
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us with their home service needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="bg-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
              Book a Service Now
              </span>
            </Link>
            <Link
              to="/signup"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white transition-colors group"
            >
              <span className="group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-emerald-500 group-hover:bg-clip-text group-hover:text-transparent">
              Create Account
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


