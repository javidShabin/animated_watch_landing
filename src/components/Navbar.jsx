import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass px-6 py-4 flex items-center justify-between">
      <div className="flex items-center">
        <span className="text-xl font-bold tracking-tighter uppercase">VERSACE</span>
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-12 text-sm uppercase tracking-widest font-medium text-white/70">
        <a href="#men" className="hover:text-white transition-colors duration-300">Men</a>
        <a href="#accessories" className="hover:text-white transition-colors duration-300">Accessories</a>
        <a href="#watches" className="hover:text-white transition-colors duration-300">Watches</a>
      </div>

      <div className="flex items-center space-x-6">
        <button className="hidden sm:block text-xs uppercase tracking-widest border border-white/20 px-6 py-2 rounded-full hover:bg-white hover:text-black transition-all duration-300">
          Book Appointment
        </button>
        
        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2 focus:outline-none"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      <div className={`fixed inset-0 bg-black/95 z-40 transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col items-center justify-center space-y-8 md:hidden`}>
        <a href="#men" onClick={() => setIsOpen(false)} className="text-2xl uppercase tracking-[0.3em] font-light hover:text-luxury-gold transition-colors">Men</a>
        <a href="#accessories" onClick={() => setIsOpen(false)} className="text-2xl uppercase tracking-[0.3em] font-light hover:text-luxury-gold transition-colors">Accessories</a>
        <a href="#watches" onClick={() => setIsOpen(false)} className="text-2xl uppercase tracking-[0.3em] font-light hover:text-luxury-gold transition-colors">Watches</a>
        <button onClick={() => setIsOpen(false)} className="mt-8 text-xs uppercase tracking-widest border border-white/20 px-8 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300">
          Book Appointment
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
