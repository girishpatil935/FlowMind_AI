import React, { useState, useEffect } from 'react';
import { Play, RotateCw, Terminal as TermIcon, CheckCircle2, Server, Cpu, Database, AlertCircle } from 'lucide-react';

export const DashboardPreview: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [logs, setLogs] = useState<string[]>([
    'System standby. Awaiting execution trigger...',
  ]);

  const steps = [
    { name: 'API Webhook', desc: 'Receiving live transactions', type: 'trigger', icon: Server },
    { name: 'AI Classifier', desc: 'Enriching with sentiment & intent', type: 'agent', icon: Cpu },
    { name: 'Fraud Filter', desc: 'Validating against risk thresholds', type: 'filter', icon: AlertCircle },
    { name: 'Postgres DB', desc: 'Syncing cleansed payload', type: 'db', icon: Database }
  ];

  const triggerWorkflow = () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveStep(0);
    setLogs(['[17:36:12] Webhook received connection request from api.shopify.com', '[17:36:12] Payload size: 4.8 KB. Initializing flow...']);

    // Sequence of animations
    setTimeout(() => {
      setActiveStep(1);
      setLogs(prev => [
        ...prev,
        '[17:36:13] Agent "FlowMind-AI-Classifier" activated.',
        '[17:36:13] Agent processing text sentiment: POSITIVE (confidence: 99.8%)',
        '[17:36:14] Payload tags appended: {"tier": "enterprise", "priority": "high"}'
      ]);
    }, 1500);

    setTimeout(() => {
      setActiveStep(2);
      setLogs(prev => [
        ...prev,
        '[17:36:15] Running Fraud Filter checks...',
        '[17:36:15] Risk Score: 0.04 (Passed - below threshold 0.15)',
        '[17:36:16] Integrity check completed.'
      ]);
    }, 3000);

    setTimeout(() => {
      setActiveStep(3);
      setLogs(prev => [
        ...prev,
        '[17:36:17] Initiating batch insert to postgres_db_prod',
        '[17:36:17] Database write: SUCCESS. 12 columns written.',
        '[17:36:18] Workflow execution finished. Duration: 6.2s'
      ]);
    }, 4500);

    setTimeout(() => {
      setActiveStep(null);
      setIsRunning(false);
    }, 6000);
  };

  return (
    <section 
      id="dashboard-preview" 
      className="relative max-w-7xl mx-auto px-6 pb-28 text-center"
      aria-label="Interactive Platform Preview"
    >
      <h2 className="sr-only">Platform Interactive Preview</h2>
      <div className="relative glass-premium rounded-3xl p-6 md:p-8 max-w-5xl mx-auto border-mint/10 overflow-hidden">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between border-b border-mint/10 pb-6 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-saffron/80" />
            <div className="w-3 h-3 rounded-full bg-forsythia/80" />
            <div className="w-3 h-3 rounded-full bg-mint/40" />
            <span className="text-xs font-mono text-mint/50 ml-4 hidden sm:inline">
              FlowMind Workspace / transaction_enrich_flow
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={triggerWorkflow}
              disabled={isRunning}
              className={`group flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-150 ${
                isRunning
                  ? 'bg-nocturnal text-mint/50 cursor-not-allowed border border-mint/5'
                  : 'bg-forsythia text-oceanic hover:bg-saffron cursor-pointer hover:glass-glow'
              }`}
            >
              <Play className={`w-3.5 h-3.5 ${isRunning ? 'animate-pulse' : ''}`} />
              {isRunning ? 'Running' : 'Trigger Flow'}
            </button>
            <button
              onClick={() => {
                setIsRunning(false);
                setActiveStep(null);
                setLogs(['System standby. Awaiting execution trigger...']);
              }}
              className="p-2 rounded-xl border border-mint/10 hover:bg-nocturnal/40 text-mint hover:text-arctic transition-colors duration-150"
              title="Reset Flow"
              aria-label="Reset simulation"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Workflow Node Graph & Canvas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 relative">
          {/* Animated SVG Lines behind nodes */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 hidden md:block z-0 pointer-events-none">
            <svg className="w-full h-10 overflow-visible" style={{ transform: 'translateY(-20px)' }}>
              {/* Path 1 -> 2 */}
              <line 
                x1="12%" y1="20" x2="38%" y2="20" 
                stroke="#D9E8E2" strokeWidth="2" strokeOpacity="0.1" 
              />
              {isRunning && activeStep !== null && activeStep >= 0 && (
                <line 
                  x1="12%" y1="20" x2="38%" y2="20" 
                  stroke="#FFC801" strokeWidth="2"
                  strokeDasharray="6, 6"
                  className="animate-flow"
                />
              )}

              {/* Path 2 -> 3 */}
              <line 
                x1="38%" y1="20" x2="62%" y2="20" 
                stroke="#D9E8E2" strokeWidth="2" strokeOpacity="0.1" 
              />
              {isRunning && activeStep !== null && activeStep >= 1 && (
                <line 
                  x1="38%" y1="20" x2="62%" y2="20" 
                  stroke="#FF9932" strokeWidth="2"
                  strokeDasharray="6, 6"
                  className="animate-flow"
                />
              )}

              {/* Path 3 -> 4 */}
              <line 
                x1="62%" y1="20" x2="88%" y2="20" 
                stroke="#D9E8E2" strokeWidth="2" strokeOpacity="0.1" 
              />
              {isRunning && activeStep !== null && activeStep >= 2 && (
                <line 
                  x1="62%" y1="20" x2="88%" y2="20" 
                  stroke="#FFC801" strokeWidth="2"
                  strokeDasharray="6, 6"
                  className="animate-flow"
                />
              )}
            </svg>
          </div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            const isCompleted = activeStep !== null && activeStep > idx;

            return (
              <div
                key={idx}
                className={`relative z-10 glass rounded-2xl p-5 border text-left transition-all duration-300 ${
                  isActive 
                    ? 'border-forsythia/80 shadow-[0_0_20px_rgba(255,200,1,0.15)] bg-nocturnal/30 scale-102' 
                    : isCompleted 
                    ? 'border-mint/30 bg-oceanic/80' 
                    : 'border-mint/10 bg-oceanic/40'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-xl border ${
                    isActive 
                      ? 'bg-forsythia/10 border-forsythia text-forsythia animate-pulse-glow' 
                      : isCompleted 
                      ? 'bg-mint/10 border-mint/20 text-mint' 
                      : 'bg-nocturnal/40 border-mint/10 text-mint/50'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {isCompleted && (
                    <CheckCircle2 className="w-5 h-5 text-forsythia" />
                  )}
                  {isActive && (
                    <span className="text-[9px] font-mono font-bold tracking-widest uppercase bg-forsythia/25 text-forsythia px-2 py-0.5 rounded-full animate-pulse">
                      Active
                    </span>
                  )}
                </div>
                <h3 className="font-mono text-sm font-bold text-arctic mb-1">
                  {step.name}
                </h3>
                <p className="text-xs text-mint/60 leading-normal">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Console Logs Panel */}
        <div className="glass rounded-2xl border border-mint/10 p-5 bg-oceanic/90 text-left font-mono">
          <div className="flex items-center gap-2 mb-4 text-xs font-bold text-mint/60 uppercase tracking-wider pb-3 border-b border-mint/5">
            <TermIcon className="w-4 h-4 text-forsythia" />
            Live Execution Logs
          </div>
          <div className="space-y-2.5 max-h-[140px] overflow-y-auto custom-scrollbar text-xs">
            {logs.map((log, index) => (
              <div 
                key={index} 
                className={`transition-all duration-300 ${
                  log.includes('SUCCESS') || log.includes('finished') 
                    ? 'text-forsythia' 
                    : log.includes('error') || log.includes('Risk Score') && log.includes('Passed') === false
                    ? 'text-saffron' 
                    : 'text-mint/80'
                }`}
              >
                <span className="text-mint/40 mr-2">&gt;</span>
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
