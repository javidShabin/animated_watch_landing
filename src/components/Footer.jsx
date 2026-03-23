import React from 'react';

const Footer = () => {
  return (
    <footer className="py-20 px-6 md:px-12 lg:px-24 bg-luxury-black border-t border-white/5">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-12 md:space-y-0">
          <div className="flex flex-col items-center md:items-start space-y-6">
            <span className="text-2xl font-bold tracking-tighter uppercase">VERSACE</span>
            <div className="flex space-x-8 text-xs uppercase tracking-widest text-white/40">
              <a href="#" className="hover:text-white transition-colors">Men</a>
              <a href="#" className="hover:text-white transition-colors">Accessories</a>
              <a href="#" className="hover:text-white transition-colors">Watches</a>
            </div>
          </div>
          
          <div className="text-center md:text-right space-y-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">
              © 2024 Gianni Versace S.r.l. All rights reserved.
            </p>
            <div className="flex justify-center md:justify-end space-x-6 text-[10px] uppercase tracking-widest text-white/40">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Sale</a>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5 text-center">
          <p className="text-[9px] uppercase tracking-[0.5em] text-white/10">
            Crafted for the discerning few.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
