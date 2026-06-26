import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
}

export const Testimonials: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const list: TestimonialItem[] = [
    {
      quote: "FlowMind AI cut our data engineering backlog by 80%. Visualizing workflows and having autonomous AI agents fix database schema anomalies felt like magic.",
      name: "Sarah Jenkins",
      role: "VP of Data Engineering",
      company: "Retool",
      rating: 5
    },
    {
      quote: "We stream millions of records per hour. FlowMind handles the load with zero degradation. It's the most premium, enterprise-grade data platform we've tested.",
      name: "Marcus Vance",
      role: "Head of Infrastructure",
      company: "Vercel",
      rating: 5
    },
    {
      quote: "A masterclass in modern frontend architecture. FlowMind merges beautiful aesthetic layouts with robust, real-time node orchestration. Highly recommended.",
      name: "Elena Rostova",
      role: "Lead Platform Architect",
      company: "Linear",
      rating: 5
    }
  ];

  // Auto scroll every 8s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % list.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [list.length]);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + list.length) % list.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % list.length);
  };

  return (
    <section 
      id="testimonials" 
      className="py-24 bg-oceanic/40 relative"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold tracking-widest text-forsythia uppercase">
            Client Stories
          </span>
          <h2 
            id="testimonials-heading"
            className="text-3xl md:text-5xl font-bold font-mono text-gradient mt-3 mb-6"
          >
            ENDORSED BY THE BEST
          </h2>
        </div>

        {/* Testimonial Active Slide Container */}
        <div className="glass rounded-3xl p-8 md:p-12 border border-mint/10 shadow-2xl relative min-h-[300px] flex flex-col justify-between overflow-hidden">
          {/* Quote Icon */}
          <div className="absolute top-8 right-8 text-mint/5 pointer-events-none">
            <Quote className="w-32 h-32 rotate-180" />
          </div>

          <div className="relative z-10 transition-opacity duration-350 ease-in-out opacity-100">
            {/* Stars */}
            <div className="flex gap-1.5 mb-6">
              {[...Array(list[activeIdx].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-forsythia text-forsythia" />
              ))}
            </div>

            {/* Quote Text */}
            <p className="text-lg md:text-xl font-sans text-mint leading-relaxed mb-8 italic">
              "{list[activeIdx].quote}"
            </p>
          </div>

          {/* Client Bio & Nav Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-mint/5 pt-8 gap-6 z-10">
            <div>
              <div className="font-mono text-sm font-bold text-arctic">
                {list[activeIdx].name}
              </div>
              <div className="text-xs text-mint/50">
                {list[activeIdx].role} at <span className="text-forsythia font-semibold">{list[activeIdx].company}</span>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="p-3 rounded-xl border border-mint/10 hover:border-mint/30 hover:bg-nocturnal/30 text-mint hover:text-arctic transition-all duration-150 focus:outline-none"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Dots tracker */}
              <div className="flex items-center gap-1.5 px-2">
                {list.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-150 ${
                      activeIdx === idx ? 'w-4 bg-forsythia' : 'bg-mint/20'
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="p-3 rounded-xl border border-mint/10 hover:border-mint/30 hover:bg-nocturnal/30 text-mint hover:text-arctic transition-all duration-150 focus:outline-none"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
