import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-vibrant-gradient -z-10 opacity-60"></div>
      
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Watch Image */}
        <div className="flex justify-center lg:justify-start order-2 lg:order-1 relative group">
          <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
          <img 
            src="/watch.png" 
            alt="Greca Reaction Watch" 
            className="relative w-full max-w-[500px] lg:max-w-full drop-shadow-[0_25px_50px_rgba(255,255,255,0.05)] transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col space-y-8 order-1 lg:order-2 text-center lg:text-left pt-12 lg:pt-0">
          <div className="space-y-4">
            <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold font-semibold">New Collection</span>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white leading-tight">Greca <br /> <span className="font-bold">Reaction</span></h1>
            <p className="text-2xl md:text-3xl text-white/50 font-light">
              ₹267,300 <span className="text-sm uppercase tracking-widest text-white/30 ml-2">(All taxes included)</span>
            </p>
          </div>

          <p className="text-lg text-white/60 font-light leading-relaxed max-w-xl">
            A celebration of time and artistry, the Greca Reaction embodies the bold spirit of Versace. 
            Designed for those who command attention while respecting the traditions of Swiss watchmaking.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center lg:justify-start">
            <button className="btn-luxury btn-primary uppercase tracking-widest text-xs font-bold">
              Buy Now
            </button>
            <button className="btn-luxury btn-secondary uppercase tracking-widest text-xs font-bold">
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
