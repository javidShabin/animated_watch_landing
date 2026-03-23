import React from 'react';

const ProductDetails = () => {
  const details = [
    { title: "Swiss Made", icon: "🇨🇭" },
    { title: "Sapphire Crystal", icon: "💎" },
    { title: "Case: Bicolor (SS&IP2N)", icon: "⌚" },
    { title: "Dial: Green guilloché with ceramic ring, Medusa at 12h, 3D Greca", icon: "🟢" },
    { title: "Bracelet: Bicolor with butterfly buckle", icon: "🔗" },
    { title: "Movement: RONDA 5020.B Swiss Quartz Chrono with date", icon: "⚙️" },
    { title: "Water Resistance: 5 ATM", icon: "💧" },
  ];

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-luxury-black border-t border-white/5">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-16 text-center lg:text-left">Product Details</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <p className="text-xl text-white/70 italic font-light leading-relaxed">
              "Mastery in every tick. The Greca Reaction represents the pinnacle of Italian design meets Swiss precision."
            </p>
            <p className="text-white/50 leading-relaxed font-light">
              Crafted from the finest materials, this timepiece features an intricate green guilloché dial protected by scratch-resistant sapphire crystal. The iconic Medusa at 12 o'clock and the 3D Greca pattern on the dial are signatures of Versace's uncompromising aesthetic, while the Swiss Quartz movement ensures unparalleled accuracy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {details.map((item, index) => (
              <div 
                key={index} 
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 group"
              >
                <div className="flex items-start space-x-4">
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                  <p className="text-sm text-white/80 font-medium leading-tight">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
