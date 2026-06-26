import React from 'react';
import { ArrowRight, Cpu, Sparkles } from 'lucide-react';

interface CTAProps {
  onLaunchApp: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onLaunchApp }) => {
  return (
    <section 
      className="py-20 relative overflow-hidden"
      aria-label="Call to Action"
    >
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="glass-premium rounded-3xl p-10 md:p-16 border-mint/15 text-center relative overflow-hidden bg-grid-pattern">
          {/* Neon Glow Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-forsythia/10 rounded-full filter blur-[100px] pointer-events-none" />

          {/* Sparkles */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-nocturnal border border-mint/10 mb-8">
            <Sparkles className="w-4 h-4 text-forsythia animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-mint/80">
              Immediate Onboarding
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-gradient mb-6 leading-tight">
            STREAMLINE YOUR WORKFLOWS TODAY
          </h2>
          <p className="max-w-lg mx-auto text-mint/60 text-sm md:text-base mb-10 leading-relaxed font-sans">
            Deploy your first AI data pipeline in minutes. No credit card required. Experience premium automation speed.
          </p>

          {/* Button */}
          <button
            onClick={onLaunchApp}
            className="group relative inline-flex items-center justify-center px-8 py-4 rounded-2xl text-xs font-mono font-bold tracking-widest uppercase bg-forsythia text-oceanic hover:bg-saffron transition-all duration-150 shadow-xl shadow-forsythia/10 focus:outline-none focus:ring-2 focus:ring-forsythia"
          >
            <span className="relative z-10 flex items-center gap-2">
              Launch FlowMind Workspace
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
