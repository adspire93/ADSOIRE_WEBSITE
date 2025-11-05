'use client';

import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold">
            <span className="text-gradient">ADOSIRE</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-300 hover:text-white transition-colors">
              Services
            </a>
            <a href="#industries" className="text-gray-300 hover:text-white transition-colors">
              Industries
            </a>
            <a href="#about" className="text-gray-300 hover:text-white transition-colors">
              About
            </a>
            <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">
              Testimonials
            </a>
            <button className="bg-gradient-to-r from-[#36AAD9] to-[#8571F4] px-6 py-2 rounded-full text-white font-medium hover:shadow-lg hover:shadow-primary/50 transition-all">
              Get in Touch
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <a href="#services" className="block text-gray-300 hover:text-white transition-colors">
              Services
            </a>
            <a href="#industries" className="block text-gray-300 hover:text-white transition-colors">
              Industries
            </a>
            <a href="#about" className="block text-gray-300 hover:text-white transition-colors">
              About
            </a>
            <a href="#testimonials" className="block text-gray-300 hover:text-white transition-colors">
              Testimonials
            </a>
            <button className="w-full bg-gradient-to-r from-[#36AAD9] to-[#8571F4] px-6 py-2 rounded-full text-white font-medium">
              Get in Touch
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
