import React from 'react';

const Collection = () => {
  const highlights = [
    {
      title: "The Dial",
      subtitle: "Green Guilloché",
      description: "Intricate textures meet the iconic Medusa head at 12 o'clock, protected by scratch-resistant sapphire.",
      icon: "🟢"
    },
    {
      title: "The Movement",
      subtitle: "Swiss Precision",
      description: "Powered by the RONDA 5020.B Swiss Quartz Chrono for unparalleled accuracy and reliability.",
      icon: "⚙️"
    },
    {
      title: "The Case",
      subtitle: "Bicolor Elegance",
      description: "A sophisticated blend of stainless steel and gold-tone IP2N finish, water resistant to 5 ATM.",
      icon: "⌚"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-vibrant-gradient relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-luxury-gold/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="container mx-auto">
        <div className="max-w-3xl mb-16">
          <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold block mb-4">The Essence</span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-tight uppercase">Craftsmanship <br /> <span className="font-bold">Redefined</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div 
              key={index} 
              className="glass p-10 rounded-[32px] group hover:bg-white/8 transition-all duration-500 hover:-translate-y-2 border border-white/5"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl mb-8 group-hover:bg-luxury-gold/20 group-hover:scale-110 transition-all duration-500">
                {item.icon}
              </div>
              <span className="text-luxury-gold text-[10px] uppercase tracking-[0.3em] font-bold block mb-2">{item.subtitle}</span>
              <h3 className="text-2xl font-light text-white mb-4 uppercase tracking-wider">{item.title}</h3>
              <p className="text-white/40 text-sm font-light leading-relaxed mb-8">
                {item.description}
              </p>
              <div className="w-10 h-px bg-white/20 group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;
