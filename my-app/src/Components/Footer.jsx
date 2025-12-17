// components/Footer.js - Simple Footer Component
import React from 'react';
import { Coffee, Heart, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-amber-900 text-amber-100 pt-12 pb-8">
      <div className="container mx-auto px-4">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          
          {/* Cafe Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-amber-300" />
              <span className="text-2xl font-bold text-white">MY PMS</span>
            </div>
            <p className="text-amber-200 max-w-xs">
              Crafting perfect coffee experiences since 2013. Visit us for the best coffee in town.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-amber-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-amber-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-amber-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-amber-200 hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#menu" className="text-amber-200 hover:text-white transition-colors">Menu</a>
              </li>
              <li>
                <a href="#about" className="text-amber-200 hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#contact" className="text-amber-200 hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-amber-300 mr-2">📍</span>
                <span className="text-amber-200">123 Coffee Street, NY 10001</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-300 mr-2">📞</span>
                <span className="text-amber-200">(123) 456-7890</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-300 mr-2">✉️</span>
                <span className="text-amber-200">hello@brewandbean.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-amber-800 my-8"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-amber-300 mb-4">
            Made with <Heart className="inline h-4 w-4 text-red-400 fill-red-400" /> by Brew & Bean Team
          </p>
          <p className="text-amber-200">
            © {currentYear} MY PMS team All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;