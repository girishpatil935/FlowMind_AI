import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const list: FAQItem[] = [
    {
      q: "What is FlowMind AI?",
      a: "FlowMind AI is an enterprise-grade agentic data automation platform. It enables product and data engineering teams to construct, scale, and monitor data pipeline streams visually, or autonomously using schema-aware AI agents."
    },
    {
      q: "How do the autonomous AI agents work?",
      a: "Our agents analyze payload structures, run isolated code blocks in secure sandbox environments, detect schema changes, write clean SQL, and auto-recover failed nodes without engineer intervention."
    },
    {
      q: "Is my data secure on FlowMind?",
      a: "Security is central to our design. All data streams are encrypted in transit using TLS 1.3 and at rest with AES-256. The Enterprise plan includes dedicated workspace isolation, private VPC peering, and full audit logs."
    },
    {
      q: "How is pipeline execution billed?",
      a: "Billing is based on active pipelines and record volume counts. Plans can be paid in USD, EUR, or INR and are calculated dynamically. Opting for annual billing provides an automatic 20% discount."
    },
    {
      q: "Can I connect my own databases and REST APIs?",
      a: "Yes. FlowMind provides native connectors for Postgres, MySQL, Snowflake, BigQuery, ClickHouse, Redis, Shopify, Stripe, Slack, and custom webhooks."
    }
  ];

  return (
    <section 
      id="faq" 
      className="py-24 relative"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold tracking-widest text-forsythia uppercase">
            Platform Help
          </span>
          <h2 
            id="faq-heading"
            className="text-3xl md:text-5xl font-bold font-mono text-gradient mt-3 mb-6"
          >
            FREQUENTLY ASKED
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {list.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`glass rounded-2xl border transition-all duration-300 ${
                  isOpen ? 'border-forsythia/40 bg-nocturnal/20' : 'border-mint/10'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <div className="flex items-center gap-4">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-forsythia' : 'text-mint/40'}`} />
                    <span className="font-mono text-sm md:text-base font-bold text-arctic">
                      {item.q}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-mint/40 transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-180 text-forsythia' : ''
                  }`} />
                </button>

                <div
                  id={`faq-answer-${idx}`}
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[200px] border-t border-mint/5 p-6' : 'max-h-0'
                  }`}
                >
                  <p className="text-sm text-mint/70 leading-relaxed font-sans">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
