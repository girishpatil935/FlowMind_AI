import React, { useState } from 'react';
import { Cpu, Github, Twitter, Linkedin, Send, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  const columns = [
    {
      title: 'Product',
      links: ['Features', 'Pricing', 'Integrations', 'Changelog']
    },
    {
      title: 'Resources',
      links: ['Documentation', 'API Reference', 'Status Page', 'Community Guides']
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Brand Assets', 'Contact']
    }
  ];

  return (
    <footer 
      className="border-t border-mint/10 bg-oceanic/90 pt-20 pb-12"
      aria-label="Site Footer"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-12 mb-16">
          {/* Brand Info */}
          <div className="md:col-span-2 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-nocturnal border border-mint/10 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-forsythia" />
              </div>
              <span className="font-mono text-base font-bold tracking-tight text-gradient">
                FLOWMIND AI
              </span>
            </div>
            <p className="text-xs text-mint/60 leading-relaxed font-sans mt-2">
              Next-generation autonomous AI data engine designed to pipeline, classify, and sync transaction streams.
            </p>
            <div className="flex items-center gap-3 mt-4" aria-label="Social Links">
              <a 
                href="#" 
                className="w-8 h-8 rounded-lg border border-mint/10 flex items-center justify-center text-mint/55 hover:text-forsythia hover:border-forsythia/35 transition-all duration-150"
                aria-label="FlowMind AI Twitter Profile"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 rounded-lg border border-mint/10 flex items-center justify-center text-mint/55 hover:text-forsythia hover:border-forsythia/35 transition-all duration-150"
                aria-label="FlowMind AI GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 rounded-lg border border-mint/10 flex items-center justify-center text-mint/55 hover:text-forsythia hover:border-forsythia/35 transition-all duration-150"
                aria-label="FlowMind AI LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {columns.map((col, idx) => (
            <div key={idx} className="flex flex-col gap-4">
              <h3 className="font-mono text-xs font-bold text-arctic uppercase tracking-widest">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a 
                      href="#" 
                      className="text-xs text-mint/60 hover:text-forsythia transition-colors duration-150"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter subscription */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <h3 className="font-mono text-xs font-bold text-arctic uppercase tracking-widest">
              Newsletter
            </h3>
            <p className="text-xs text-mint/60 leading-relaxed font-sans">
              Subscribe to get product releases and architectural guides.
            </p>
            <form onSubmit={handleSubscribe} className="relative flex items-center mt-2">
              <input
                type="email"
                placeholder="email@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-nocturnal border border-mint/15 rounded-xl px-4 py-2.5 pr-10 text-xs text-arctic placeholder-mint/35 font-mono focus:outline-none focus:border-forsythia transition-colors duration-150"
                aria-label="Email Address for newsletter"
                required
              />
              <button
                type="submit"
                className="absolute right-1 w-8 h-8 rounded-lg bg-forsythia text-oceanic hover:bg-saffron flex items-center justify-center transition-colors duration-150 focus:outline-none"
                aria-label="Subscribe to Newsletter"
              >
                {isSubscribed ? <Check className="w-4 h-4" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-mint/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[10px] font-mono text-mint/40">
            &copy; 2026 FlowMind AI Inc. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[10px] font-mono text-mint/40 hover:text-mint/60">
              Privacy Policy
            </a>
            <a href="#" className="text-[10px] font-mono text-mint/40 hover:text-mint/60">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
