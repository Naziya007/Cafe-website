// components/HeroSection.js - Hero Section Component
import React from 'react';
import { Coffee, ChevronRight, Star, Clock, MapPin } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="home" className=" relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2078&q=80")',
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/80 to-amber-700/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          {/* Tagline */}
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full mb-6">
            <Star className="h-4 w-4" />
            <span className="text-sm font-medium">Best Coffee in Town Since 2010</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Experience the Perfect <span className="text-amber-300">Coffee</span> Brew
          </h1>

          {/* Description */}
          <p className="text-xl text-amber-100 mb-10 max-w-lg">
            We serve handcrafted coffee, fresh pastries, and a warm atmosphere. Come for the coffee, stay for the community.
          </p>

          {/* CTA Buttons */}
          {/* <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-lg">
              <span>Order Now</span>
              <ChevronRight className="ml-2 h-5 w-5" />
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold py-4 px-8 rounded-lg border border-white/30 transition-all duration-300">
              View Our Menu 
            </button>
          </div> */}

          {/* Stats/Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
              <div className="flex items-center">
                <div className="bg-amber-100 p-3 rounded-lg mr-4">
                  <Clock className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Open Hours</h3>
                  <p className="text-amber-100 text-sm">6:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
              <div className="flex items-center">
                <div className="bg-amber-100 p-3 rounded-lg mr-4">
                  <Coffee className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Special Brew</h3>
                  <p className="text-amber-100 text-sm">Today: Vanilla Cold Brew</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
              <div className="flex items-center">
                <div className="bg-amber-100 p-3 rounded-lg mr-4">
                  <MapPin className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Visit Us</h3>
                  <p className="text-amber-100 text-sm">123 Coffee Street</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg
          className="relative block w-full h-12 md:h-20"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-amber-50"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;