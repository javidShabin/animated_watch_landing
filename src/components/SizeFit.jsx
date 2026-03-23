import React from 'react';

const SizeFit = () => {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-black border-t border-white/5">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-light tracking-tight mb-12 text-center uppercase tracking-[0.2em] text-white/40">Size & Fit</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-10 rounded-[40px] bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-all duration-500">
            <span className="text-white/40 uppercase tracking-widest text-xs mb-2">Case Size</span>
            <span className="text-5xl font-light text-white">43 <span className="text-lg text-white/30 lowercase">mm</span></span>
            <div className="mt-8 w-12 h-[1px] bg-white/20 group-hover:w-24 transition-all duration-500"></div>
          </div>

          <div className="p-10 rounded-[40px] bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-all duration-500">
            <span className="text-white/40 uppercase tracking-widest text-xs mb-2">Item Code</span>
            <span className="text-sm font-mono tracking-tighter text-white/80">PVE5N004-P0026_RTU_TU_PNUL__</span>
            <div className="mt-8 w-12 h-[1px] bg-white/20 group-hover:w-24 transition-all duration-500"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SizeFit;
