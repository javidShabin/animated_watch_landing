import React from 'react';

const Benefits = () => {
  const benefits = [
    {
      title: "Signature Packaging",
      desc: "Your timepiece arrives in a handcrafted Versace presentation box, a symbol of luxury and heritage.",
      icon: (
        <svg className="w-8 h-8 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      title: "Express Shipping",
      desc: "Complimentary global shipping on all orders. Fully insured and tracked to your doorstep.",
      icon: (
        <svg className="w-8 h-8 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      )
    },
    {
      title: "Elevated Returns",
      desc: "Enjoy 30-day returns. Our white-glove service handles all collections free of charge.",
      icon: (
        <svg className="w-8 h-8 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-luxury-black border-t border-white/5">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex flex-col items-center text-center space-y-6 group">
            <div className="p-4 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors duration-500">
              {benefit.icon}
            </div>
            <h3 className="text-xl font-light uppercase tracking-widest text-white">{benefit.title}</h3>
            <p className="text-white/40 font-light leading-relaxed max-w-xs">{benefit.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;
