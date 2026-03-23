import React from 'react';

const Support = () => {
  const supportItems = [
    { title: "Personal Concierge", value: "Mon–Fri, 06:30 am – 04:30 pm", linkText: "Call Now", type: "Phone" },
    { title: "Client Advisor", value: "Standard response within 2 hours", linkText: "Send Email", type: "Email" },
    { title: "Boutique Experience", value: "Find a boutique near you", linkText: "Book Appointment", type: "Visit" },
    { title: "Live Assistance", value: "Currently offline", linkText: "Wait for availability", type: "Chat", disabled: true },
  ];

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-black border-t border-white/5">
      <div className="container mx-auto">
        <h2 className="text-3xl font-light tracking-tight mb-16 text-center lg:text-left">Support & Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {supportItems.map((item, index) => (
            <div 
              key={index} 
              className={`p-10 rounded-[32px] border ${item.disabled ? 'bg-white/[0.02] border-white/5 opacity-50' : 'bg-white/5 border-white/10 hover:bg-white/[0.07]'} transition-all duration-300 flex flex-col items-center sm:items-start text-center sm:text-left h-full`}
            >
              <span className="text-xs uppercase tracking-[0.2em] text-white/30 mb-2">{item.type}</span>
              <h4 className="text-xl font-light text-white mb-4">{item.title}</h4>
              <p className="text-sm text-white/50 font-light mb-auto">{item.value}</p>
              {!item.disabled && (
                <button className="mt-8 text-xs uppercase tracking-widest text-luxury-gold hover:text-white transition-colors duration-300 font-bold">
                  {item.linkText} →
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Support;
