// components/AboutSection.js - About Section Component
import React from 'react';
import { Coffee, Heart, Users, Award, Calendar, Clock } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-amber-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6">
            <Coffee className="h-8 w-8 text-amber-700" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Our Story & Passion
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A decade of crafting perfect coffee experiences, one cup at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image Gallery */}
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Coffee preparation"
                className="w-full h-80 object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-900/80 to-transparent p-6">
                <div className="flex items-center text-white">
                  <Clock className="h-5 w-5 mr-2" />
                  <span className="font-medium">10 years of coffee excellence</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Barista at work"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
                  alt="Coffee beans"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div>
            <h3 className="text-3xl font-bold text-amber-800 mb-6">
              Brewing Happiness Since 2013
            </h3>
            
            <div className="space-y-6 mb-8">
              <p className="text-lg text-gray-700">
                What started as a small dream in a garage has blossomed into the city's most beloved coffee spot. 
                At <span className="font-semibold text-amber-700">Brew & Bean</span>, we believe that great coffee is 
                more than just a drink—it's an experience, a moment of joy, and a catalyst for connection.
              </p>
              
              <p className="text-lg text-gray-700">
                Our passion drives us to source only the finest ethically-sourced beans from sustainable farms around 
                the world. Each batch is carefully roasted in-house to unlock its unique flavor profile and character.
              </p>
              
              <p className="text-lg text-gray-700">
                But we're more than just coffee. We're a community hub where friends meet, ideas are born, and 
                memories are created. Our space is designed to be your home away from home.
              </p>
            </div>

            {/* Key Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Heart className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Passionate Baristas</h4>
                  <p className="text-gray-600 text-sm">
                    Our team undergoes extensive training to craft your perfect cup.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Award className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Award Winning</h4>
                  <p className="text-gray-600 text-sm">
                    Recognized as "Best Coffee Shop" three years in a row.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Community Focused</h4>
                  <p className="text-gray-600 text-sm">
                    We host weekly events, open mics, and local art exhibitions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Fresh Daily</h4>
                  <p className="text-gray-600 text-sm">
                    Our pastries and sandwiches are made fresh every morning.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-amber-700">10+</div>
                  <div className="text-sm text-gray-600">Years Serving</div>
                </div>
                <div className="border-l border-r border-amber-100">
                  <div className="text-3xl font-bold text-amber-700">50K+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-700">12</div>
                  <div className="text-sm text-gray-600">Coffee Varieties</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;