// components/ContactSection.js - Contact Section Component
import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6">
            <Phone className="h-8 w-8 text-amber-700" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Visit us or reach out - we'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Information */}
          <div>
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-8 border border-amber-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 pb-4 border-b border-amber-100">
                Our Cafe Information
              </h3>

              {/* Contact Cards */}
              <div className="space-y-8">
                {/* Address Card */}
                <div className="flex items-start space-x-6 p-4 rounded-xl bg-amber-50 hover:bg-amber-100 transition-colors duration-300">
                  <div className="flex-shrink-0 w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center">
                    <MapPin className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Our Location</h4>
                    <p className="text-gray-700 mb-2">
                      123 Coffee Street, Brew District<br />
                      New York, NY 10001
                    </p>
                    <button className="text-amber-700 font-medium hover:text-amber-800 transition-colors text-sm inline-flex items-center">
                      Get Directions
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="flex items-start space-x-6 p-4 rounded-xl bg-amber-50 hover:bg-amber-100 transition-colors duration-300">
                  <div className="flex-shrink-0 w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center">
                    <Phone className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Phone Number</h4>
                    <p className="text-gray-700 mb-2">
                      Call us for reservations, catering, or questions
                    </p>
                    <a href="tel:+11234567890" className="text-2xl font-bold text-amber-700 hover:text-amber-800 transition-colors">
                      (123) 456-7890
                    </a>
                    <p className="text-gray-500 text-sm mt-1">Mon-Sun: 6:00 AM - 10:00 PM</p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex items-start space-x-6 p-4 rounded-xl bg-amber-50 hover:bg-amber-100 transition-colors duration-300">
                  <div className="flex-shrink-0 w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center">
                    <Mail className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Email Address</h4>
                    <p className="text-gray-700 mb-2">
                      For inquiries, feedback, or business proposals
                    </p>
                    <a href="mailto:hello@brewandbean.com" className="text-xl font-bold text-amber-700 hover:text-amber-800 transition-colors break-all">
                      hello@brewandbean.com
                    </a>
                    <p className="text-gray-500 text-sm mt-1">We respond within 24 hours</p>
                  </div>
                </div>

                {/* Hours Card */}
                <div className="flex items-start space-x-6 p-4 rounded-xl bg-amber-50 hover:bg-amber-100 transition-colors duration-300">
                  <div className="flex-shrink-0 w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center">
                    <Clock className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg mb-4">Opening Hours</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center pb-2 border-b border-amber-100">
                        <span className="text-gray-700">Monday - Friday</span>
                        <span className="font-bold text-gray-900">6:00 AM - 10:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-amber-100">
                        <span className="text-gray-700">Saturday</span>
                        <span className="font-bold text-gray-900">7:00 AM - 11:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Sunday</span>
                        <span className="font-bold text-gray-900">7:00 AM - 9:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-gradient-to-r from-amber-700 to-amber-900 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Connect With Us</h3>
              <p className="text-amber-100 mb-6">
                Follow us on social media for daily updates, special offers, and behind-the-scenes content.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Map Preview */}
          <div className="space-y-8">
            {/* Map Preview */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-amber-100">
              <div className="h-96 bg-gradient-to-br from-amber-100 to-amber-200 relative">
                {/* Simulated Map */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-amber-600 rounded-full flex items-center justify-center">
                      <MapPin className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-amber-900 mb-2">Our Cafe Location</h3>
                    <p className="text-gray-700">123 Coffee Street, NY 10001</p>
                  </div>
                </div>
                
                {/* Map Decorations */}
                <div className="absolute top-6 left-6 w-24 h-24 rounded-full border-4 border-amber-300/30"></div>
                <div className="absolute bottom-6 right-6 w-32 h-32 rounded-full border-4 border-amber-400/30"></div>
                <div className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full border-4 border-amber-500/30"></div>
              </div>
              
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Getting Here</h3>
                <div className="space-y-4">
                  <div className="flex items-center text-gray-700">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                      <span className="text-amber-700 font-bold">🚇</span>
                    </div>
                    <div>
                      <p className="font-medium">Subway</p>
                      <p className="text-sm">A, C, E to 14th Street (5 min walk)</p>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                      <span className="text-amber-700 font-bold">🚌</span>
                    </div>
                    <div>
                      <p className="font-medium">Bus</p>
                      <p className="text-sm">M11, M14 to 8th Avenue</p>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                      <span className="text-amber-700 font-bold">🅿️</span>
                    </div>
                    <div>
                      <p className="font-medium">Parking</p>
                      <p className="text-sm">Street parking & nearby garages available</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white">
                <h4 className="font-bold text-lg mb-3">Catering Services</h4>
                <p className="text-amber-100 mb-4">
                  Planning an event? We provide catering for offices, parties, and special occasions.
                </p>
                <a href="tel:+11234567890" className="inline-flex items-center text-white font-medium">
                  Call to inquire
                  <Phone className="h-4 w-4 ml-2" />
                </a>
              </div>
              
              <div className="bg-gradient-to-br from-amber-700 to-amber-800 rounded-2xl p-6 text-white">
                <h4 className="font-bold text-lg mb-3">Private Events</h4>
                <p className="text-amber-100 mb-4">
                  Book our private room for meetings, celebrations, or coffee tastings.
                </p>
                <a href="mailto:events@brewandbean.com" className="inline-flex items-center text-white font-medium">
                  Email for booking
                  <Mail className="h-4 w-4 ml-2" />
                </a>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100">
              <h4 className="font-bold text-gray-900 text-lg mb-4">Quick Facts</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-amber-50 rounded-xl">
                  <div className="text-2xl font-bold text-amber-700">50</div>
                  <div className="text-sm text-gray-600">Seating Capacity</div>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-xl">
                  <div className="text-2xl font-bold text-amber-700">Free</div>
                  <div className="text-sm text-gray-600">WiFi Available</div>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-xl">
                  <div className="text-2xl font-bold text-amber-700">Pet</div>
                  <div className="text-sm text-gray-600">Friendly Patio</div>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-xl">
                  <div className="text-2xl font-bold text-amber-700">Outdoor</div>
                  <div className="text-sm text-gray-600">Seating Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;