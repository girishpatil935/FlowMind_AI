import React, { useEffect, useState } from 'react';
import { Play, ArrowRight, Activity, Terminal, Shield, Zap, Sparkles } from 'lucide-react';

interface HeroProps {
  onLaunchApp: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onLaunchApp }) => {
  const [counters, setCounters] = useState({
    data: 0,
    workflows: 0,
    latency: 100,
    cost: 0
  });

  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setCounters({
        data: parseFloat(((1.2 * step) / steps).toFixed(1)),
        workflows: Math.round((450 * step) / steps),
        latency: parseFloat((100 - (88 * step) / steps).toFixed(1)),
        cost: Math.round((85 * step) / steps)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounters({
          data: 1.2,
          workflows: 450,
          latency: 12.0,
          cost: 85
        });
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const scrollToPreview = () => {
    const element = document.getElementById('dashboard-preview');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      className="relative min-h-screen pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden bg-grid-pattern"
      aria-labelledby="hero-title"
    >
      {/* Background Neon Glowing Orbs */}
      <div 
        className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-nocturnal/30 rounded-full mix-blend-screen filter blur-[80px] pointer-events-none animate-glow" 
        style={{ animationDelay: '0s' }}
      />
      <div 
        className="absolute top-1/3 right-1/4 w-[25rem] h-[25rem] bg-mint/10 rounded-full mix-blend-screen filter blur-[90px] pointer-events-none animate-glow"
        style={{ animationDelay: '1.5s' }}
      />
      <div 
        className="absolute bottom-10 left-1/3 w-[20rem] h-[20rem] bg-forsythia/5 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none animate-glow"
        style={{ animationDelay: '3s' }}
      />

      {/* Floating Graphics / SVG Art */}
      <div className="absolute top-24 left-[8%] hidden xl:block animate-float pointer-events-none">
        <div className="glass px-4 py-3 rounded-2xl flex items-center gap-3 border-mint/20 shadow-2xl">
          <div className="w-8 h-8 rounded-lg bg-forsythia/10 flex items-center justify-center">
            <Zap className="w-4 h-4 text-forsythia animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-mint/50">AUTO-OPTIMIZE</div>
            <div className="text-xs font-bold text-arctic font-mono">Agent Active</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-48 right-[8%] hidden xl:block animate-float pointer-events-none" style={{ animationDelay: '2s' }}>
        <div className="glass px-4 py-3 rounded-2xl flex items-center gap-3 border-mint/20 shadow-2xl">
          <div className="w-8 h-8 rounded-lg bg-saffron/10 flex items-center justify-center">
            <Activity className="w-4 h-4 text-saffron" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-mint/50">DATA LATENCY</div>
            <div className="text-xs font-bold text-arctic font-mono">1.2ms Real-time</div>
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border-mint/15 mb-8 animate-fade-in hover:border-forsythia/30 transition-all duration-300">
          <Sparkles className="w-4 h-4 text-forsythia animate-pulse" />
          <span className="text-xs font-mono font-medium text-mint uppercase tracking-wider">
            FlowMind v2.0 - Next-gen AI Execution
          </span>
        </div>

        {/* Heading */}
        <h1 
          id="hero-title"
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.05]"
        >
          <span className="text-gradient block font-mono">
            AUTOMATE DATA
          </span>
          <span className="text-gradient-warm block font-mono">
            WITH AI MIND.
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-base md:text-lg text-mint/80 mb-12 leading-relaxed font-sans">
          Construct complex pipelines, enrich datasets autonomously with agents, 
          and stream pipelines into databases with zero server configuration. Premium performance for enterprise data.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
          <button
            onClick={onLaunchApp}
            className="group relative inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-mono font-bold tracking-wider uppercase bg-forsythia text-oceanic hover:bg-saffron transition-all duration-150 shadow-[0_4px_20px_rgba(255,200,1,0.25)] focus:outline-none focus:ring-2 focus:ring-forsythia"
          >
            <span className="relative z-10 flex items-center gap-2">
              Get Started Free
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </span>
          </button>

          <button
            onClick={scrollToPreview}
            className="group inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-mono font-semibold tracking-wider uppercase border border-mint/20 hover:border-mint/40 bg-nocturnal/20 text-arctic transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-mint/50"
          >
            <span className="flex items-center gap-2">
              <Play className="w-4 h-4 fill-arctic/10 text-arctic group-hover:scale-110 transition-transform duration-150" />
              Watch Platform Demo
            </span>
          </button>
        </div>

        {/* Counters / Statistics */}
        <div 
          id="statistics"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-b border-mint/10 py-12 mb-20"
        >
          <div className="flex flex-col text-center px-4">
            <span className="text-3xl md:text-4xl lg:text-5xl font-bold font-mono text-gradient-warm mb-2">
              {counters.data}B+
            </span>
            <span className="text-[11px] md:text-xs font-mono text-mint/60 uppercase tracking-widest">
              Rows Processed
            </span>
          </div>

          <div className="flex flex-col text-center px-4 border-l border-mint/10">
            <span className="text-3xl md:text-4xl lg:text-5xl font-bold font-mono text-gradient mb-2">
              {counters.workflows}K+
            </span>
            <span className="text-[11px] md:text-xs font-mono text-mint/60 uppercase tracking-widest">
              Active Engines
            </span>
          </div>

          <div className="flex flex-col text-center px-4 border-l border-mint/10">
            <span className="text-3xl md:text-4xl lg:text-5xl font-bold font-mono text-gradient mb-2">
              &lt;&nbsp;{counters.latency}ms
            </span>
            <span className="text-[11px] md:text-xs font-mono text-mint/60 uppercase tracking-widest">
              Engine Latency
            </span>
          </div>

          <div className="flex flex-col text-center px-4 border-l border-mint/10">
            <span className="text-3xl md:text-4xl lg:text-5xl font-bold font-mono text-gradient-warm mb-2">
              {counters.cost}%
            </span>
            <span className="text-[11px] md:text-xs font-mono text-mint/60 uppercase tracking-widest">
              Cost Reduction
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
