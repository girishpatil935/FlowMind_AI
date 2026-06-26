import React from 'react';

export const TrustedCompanies: React.FC = () => {
  const partners = [
    { name: 'Vercel', logo: 'VERCEL' },
    { name: 'Stripe', logo: 'STRIPE' },
    { name: 'Linear', logo: 'LINEAR' },
    { name: 'Retool', logo: 'RETOOL' },
    { name: 'Snowflake', logo: 'SNOWFLAKE' },
    { name: 'Datadog', logo: 'DATADOG' }
  ];

  return (
    <section 
      className="py-10 border-b border-mint/10 bg-oceanic/40"
      aria-label="Trusted Partners"
    >
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center font-mono text-[10px] uppercase tracking-widest text-mint/40 mb-8">
          Trusted by top-tier infrastructure and engineering teams
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
          {partners.map((partner, idx) => (
            <div 
              key={idx}
              className="text-lg md:text-xl font-bold font-mono tracking-widest text-mint/20 hover:text-mint/60 transition-colors duration-150 cursor-default select-none"
            >
              {partner.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
