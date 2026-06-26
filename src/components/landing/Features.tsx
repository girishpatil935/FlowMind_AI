import React, { useState, useCallback, useMemo } from 'react';
import { Cpu, Zap, Activity, Shield, ChevronDown, ChevronUp } from 'lucide-react';

interface FeatureItem {
  id: string;
  title: string;
  desc: string;
  badge: string;
  icon: React.ComponentType<any>;
  colSpan: string;
  details: string[];
}

// Memoized individual desktop Bento feature card
const BentoCard: React.FC<{
  feature: FeatureItem;
  index: number;
  isHovered: boolean;
  onMouseEnter: () => void;
}> = React.memo(({ feature, index, isHovered, onMouseEnter }) => {
  const Icon = feature.icon;
  return (
    <div
      onMouseEnter={onMouseEnter}
      className={`group relative glass rounded-3xl p-8 border transition-all duration-300 cursor-pointer overflow-hidden ${
        feature.colSpan
      } ${
        isHovered 
          ? 'border-forsythia/40 bg-nocturnal/20 -translate-y-1.5 shadow-[0_15px_30px_rgba(0,0,0,0.4)]' 
          : 'border-mint/10 hover:border-mint/30'
      }`}
    >
      {/* Background Glow */}
      <div 
        className={`absolute -right-16 -bottom-16 w-48 h-48 rounded-full filter blur-[50px] transition-opacity duration-300 pointer-events-none ${
          index % 2 === 0 ? 'bg-forsythia/10' : 'bg-saffron/10'
        } ${isHovered ? 'opacity-100' : 'opacity-0'}`}
      />

      <div className="flex items-center justify-between mb-8">
        <div className={`p-3 rounded-2xl border transition-all duration-300 ${
          isHovered 
            ? 'bg-forsythia/10 border-forsythia text-forsythia glass-glow' 
            : 'bg-nocturnal/30 border-mint/10 text-mint'
        }`}>
          <Icon className="w-6 h-6" />
        </div>
        <span className="font-mono text-[10px] tracking-wider uppercase text-mint/40 font-semibold bg-nocturnal/45 px-3 py-1 rounded-full border border-mint/5">
          {feature.badge}
        </span>
      </div>

      <h3 className="font-mono text-xl font-bold text-arctic mb-3 group-hover:text-forsythia transition-colors duration-150">
        {feature.title}
      </h3>
      <p className="text-sm text-mint/60 leading-relaxed mb-6">
        {feature.desc}
      </p>

      {/* Sub features list */}
      <ul className="space-y-2 border-t border-mint/5 pt-4">
        {feature.details.map((detail, dIdx) => (
          <li key={dIdx} className="flex items-center gap-2 text-xs text-mint/80 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-forsythia" />
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
});

BentoCard.displayName = 'BentoCard';

// Memoized individual mobile accordion item
const AccordionItem: React.FC<{
  feature: FeatureItem;
  isOpen: boolean;
  onToggle: () => void;
}> = React.memo(({ feature, isOpen, onToggle }) => {
  const Icon = feature.icon;
  return (
    <div
      className={`glass rounded-2xl border overflow-hidden transition-all duration-355 ${
        isOpen ? 'border-forsythia/50 bg-nocturnal/20' : 'border-mint/10'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none focus:text-forsythia"
        aria-expanded={isOpen}
        aria-controls={`panel-${feature.id}`}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2.5 rounded-xl border ${
            isOpen ? 'bg-forsythia/10 border-forsythia text-forsythia' : 'bg-nocturnal/30 border-mint/10 text-mint'
          }`}>
            <Icon className="w-5 h-5" />
          </div>
          <span className="font-mono text-sm font-bold text-arctic">
            {feature.title}
          </span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-forsythia" />
        ) : (
          <ChevronDown className="w-4 h-4 text-mint/50" />
        )}
      </button>

      <div
        id={`panel-${feature.id}`}
        className={`transition-all duration-350 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[300px] border-t border-mint/5 p-5' : 'max-h-0'
        }`}
      >
        <p className="text-xs text-mint/70 mb-4 leading-relaxed">
          {feature.desc}
        </p>
        <div className="space-y-2">
          {feature.details.map((detail, dIdx) => (
            <div key={dIdx} className="flex items-center gap-2 text-[11px] text-mint/90 font-mono">
              <span className="w-1 h-1 rounded-full bg-saffron" />
              {detail}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

AccordionItem.displayName = 'AccordionItem';

export const Features: React.FC = () => {
  const [activeFeatureIdx, setActiveFeatureIdx] = useState<number>(0);

  const features: FeatureItem[] = useMemo(() => [
    {
      id: 'ai-enrich',
      title: 'Autonomous AI Data Enrichment',
      desc: 'Parse, tag, and enrich unstructured payloads with enterprise LLMs. Synthesize data schemas in real-time.',
      badge: 'Agentic Core',
      icon: Cpu,
      colSpan: 'md:col-span-2',
      details: ['Semantic classification', 'Dynamic schema mapping', 'Anomaly detection']
    },
    {
      id: 'serverless-stream',
      title: 'Serverless Pipeline Streams',
      desc: 'Stream gigabytes of event logs directly into databases with sub-millisecond latencies.',
      badge: 'Streaming Engine',
      icon: Zap,
      colSpan: 'md:col-span-1',
      details: ['12ms engine latency', 'Failover task queues', 'Custom webhook sources']
    },
    {
      id: 'node-builder',
      title: 'Visual Workflow Node Builder',
      desc: 'Connect nodes, define conditions, and monitor real-time execution flows in a graphical drag-and-drop canvas.',
      badge: 'Interactive UI',
      icon: Activity,
      colSpan: 'md:col-span-1',
      details: ['Drag-and-drop builder', 'Live SVG connection paths', 'Execution step highlights']
    },
    {
      id: 'agent-playground',
      title: 'Autonomous Agent Playground',
      desc: 'Deploy custom schema-aware AI agents designed to trace errors, write SQL, and optimize database indices.',
      badge: 'Multi-Agent Network',
      icon: Shield,
      colSpan: 'md:col-span-2',
      details: ['Self-healing pipelines', 'Dynamic prompt logs', 'Secure sandbox environments']
    }
  ], []);

  const handleMouseEnterCard = useCallback((index: number) => {
    setActiveFeatureIdx(index);
  }, []);

  const handleToggleAccordion = useCallback((index: number) => {
    setActiveFeatureIdx(index);
  }, []);

  return (
    <section 
      id="features" 
      className="py-24 bg-oceanic/20 relative"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-mono text-xs font-bold tracking-widest text-forsythia uppercase">
            Platform Capabilities
          </span>
          <h2 
            id="features-heading"
            className="text-3xl md:text-5xl font-bold font-mono text-gradient mt-3 mb-6"
          >
            ENGINEERED FOR FLUID AUTOMATION
          </h2>
          <p className="max-w-xl mx-auto text-mint/60 text-sm md:text-base leading-relaxed">
            Eliminate middleware. Define structures visually, launch autonomous AI agents, and watch data flow.
          </p>
        </div>

        {/* Desktop Bento Grid (Visible on md and up) */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <BentoCard
              key={feature.id}
              feature={feature}
              index={idx}
              isHovered={activeFeatureIdx === idx}
              onMouseEnter={() => handleMouseEnterCard(idx)}
            />
          ))}
        </div>

        {/* Mobile Accordion (Visible on < md) */}
        <div className="block md:hidden space-y-4">
          {features.map((feature, idx) => (
            <AccordionItem
              key={feature.id}
              feature={feature}
              isOpen={activeFeatureIdx === idx}
              onToggle={() => handleToggleAccordion(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
