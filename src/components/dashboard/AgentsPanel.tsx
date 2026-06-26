import React, { useState, useCallback, useMemo } from 'react';
import { Cpu, Send, Sparkles, RefreshCw } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'idle';
  model: string;
  systemPrompt: string;
}

// Memoized individual agent selection card to prevent re-renders when user types in Chat Input
const AgentSelectionCard: React.FC<{
  agent: Agent;
  isActive: boolean;
  onClick: () => void;
}> = React.memo(({ agent, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full glass text-left p-5 rounded-2xl border transition-all duration-150 flex items-start gap-4 focus:outline-none focus:ring-1 focus:ring-forsythia ${
        isActive 
          ? 'border-forsythia bg-nocturnal/20 shadow-[0_4px_15px_rgba(255,200,1,0.1)]' 
          : 'border-mint/10 hover:border-mint/20'
      }`}
      aria-label={`Configure ${agent.name}`}
    >
      <div className={`p-2.5 rounded-xl border ${
        isActive ? 'bg-forsythia/10 border-forsythia text-forsythia' : 'bg-nocturnal/30 border-mint/10 text-mint/60'
      }`}>
        <Cpu className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="font-mono text-sm font-bold text-arctic truncate">
            {agent.name}
          </span>
          <span className={`w-2 h-2 rounded-full ${
            agent.status === 'active' ? 'bg-forsythia animate-pulse' : 'bg-mint/20'
          }`} />
        </div>
        <div className="text-[11px] text-mint/55 truncate mb-1">
          {agent.role}
        </div>
        <div className="text-[9px] font-mono text-mint/40 uppercase tracking-wider">
          Core: {agent.model}
        </div>
      </div>
    </button>
  );
});

AgentSelectionCard.displayName = 'AgentSelectionCard';

// Memoized Chat Log Entry message
const ChatLogItem: React.FC<{
  chat: { sender: 'user' | 'agent'; text: string; code?: string };
  agentName: string;
}> = React.memo(({ chat, agentName }) => {
  const isUser = chat.sender === 'user';
  return (
    <div
      className={`flex flex-col max-w-[85%] ${
        isUser ? 'self-end items-end' : 'self-start items-start'
      }`}
    >
      <span className="text-[9px] font-mono text-mint/40 mb-1">
        {isUser ? 'Operator' : agentName}
      </span>
      <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
        isUser
          ? 'bg-nocturnal border border-mint/15 text-arctic rounded-tr-none'
          : 'bg-oceanic border border-mint/10 text-mint rounded-tl-none'
      }`}>
        {chat.text}
      </div>

      {chat.code && (
        <pre className="w-full bg-nocturnal/95 border border-mint/10 rounded-xl p-3.5 mt-2 font-mono text-[10px] text-forsythia overflow-x-auto">
          <code>{chat.code}</code>
        </pre>
      )}
    </div>
  );
});

ChatLogItem.displayName = 'ChatLogItem';

export const AgentsPanel: React.FC = () => {
  const agents: Agent[] = useMemo(() => [
    { id: 'a1', name: 'Classifier Agent', role: 'Data Classification & Tagging', status: 'active', model: 'FlowMind-LLM-Large', systemPrompt: 'Assign metadata tags and classify text payloads.' },
    { id: 'a2', name: 'Anomaly Guard', role: 'Risk & Integrity Checker', status: 'active', model: 'FlowMind-LLM-Large', systemPrompt: 'Run security and logic checks against schema rules.' },
    { id: 'a3', name: 'DB Optimizer', role: 'SQL Planner & Indexer', status: 'idle', model: 'FlowMind-LLM-Medium', systemPrompt: 'Analyze database queries and propose indexing strategies.' }
  ], []);

  const [activeAgentId, setActiveAgentId] = useState<string>('a1');
  const [command, setCommand] = useState('');
  const [chatLog, setChatLog] = useState<Array<{ sender: 'user' | 'agent', text: string, code?: string }>>([
    { sender: 'agent', text: 'Classifier Agent initialized. How can I assist you with data automation?' }
  ]);
  const [isExecuting, setIsExecuting] = useState(false);

  const activeAgent = useMemo(() => agents.find(a => a.id === activeAgentId) || agents[0], [agents, activeAgentId]);

  const handleSendCommand = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim() || isExecuting) return;

    const userMsg = command;
    setCommand('');
    setChatLog(prev => [...prev, { sender: 'user', text: userMsg }]);
    setIsExecuting(true);

    setTimeout(() => {
      if (activeAgentId === 'a1') {
        setChatLog(prev => [
          ...prev,
          {
            sender: 'agent',
            text: 'Analyzing instructions... Loaded model. Scanning payload schema indices. Appending response classification results.',
            code: '{\n  "payload_sentiment": "POSITIVE",\n  "confidence_score": 0.992,\n  "enterprise_flag": true,\n  "routing_target": "high_priority_queue"\n}'
          }
        ]);
      } else if (activeAgentId === 'a2') {
        setChatLog(prev => [
          ...prev,
          {
            sender: 'agent',
            text: 'Anomaly Guard completed integrity sweep. 1 potential logic validation mismatch caught and flagged.',
            code: 'WARN: Transaction amount (4999.00) exceeds average user velocity thresholds by > 400%.\nACTION: Appending tags -> ["needs_manual_review"].'
          }
        ]);
      } else {
        setChatLog(prev => [
          ...prev,
          {
            sender: 'agent',
            text: 'Proposing query index optimizations. Propose CREATE INDEX operation on tables: logs.',
            code: 'CREATE INDEX idx_transactions_customer_created \nON transactions (customer_id, created_at DESC);\n\n-- Estimated execution speedup: 450%'
          }
        ]);
      }
      setIsExecuting(false);
    }, 1500);
  }, [command, isExecuting, activeAgentId]);

  const handleAgentClick = useCallback((id: string, name: string) => {
    setActiveAgentId(id);
    setChatLog([
      { sender: 'agent', text: `${name} initialized. How can I assist you with data automation?` }
    ]);
  }, []);

  const handleReset = useCallback(() => {
    setChatLog([{ sender: 'agent', text: `${activeAgent.name} re-initialized.` }]);
  }, [activeAgent.name]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full min-h-[500px]">
      {/* Agents Selection Grid */}
      <div className="lg:col-span-1 flex flex-col gap-4">
        <h3 className="font-mono text-xs font-bold text-mint/50 uppercase tracking-widest px-1">
          Autonomous Agents
        </h3>
        <div className="space-y-3">
          {agents.map((agent) => (
            <AgentSelectionCard
              key={agent.id}
              agent={agent}
              isActive={activeAgentId === agent.id}
              onClick={() => handleAgentClick(agent.id, agent.name)}
            />
          ))}
        </div>
      </div>

      {/* Agents Chat Workspace */}
      <div className="lg:col-span-2 glass rounded-3xl p-6 border border-mint/10 bg-oceanic/70 flex flex-col justify-between overflow-hidden relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0 pointer-events-none" />

        {/* Workspace header */}
        <div className="flex items-center justify-between border-b border-mint/10 pb-4 mb-6 z-10">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-forsythia" />
            <div>
              <h4 className="font-mono text-sm font-bold text-arctic">
                {activeAgent.name}
              </h4>
              <p className="text-[10px] text-mint/50">
                {activeAgent.role} ({activeAgent.model})
              </p>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="p-2 rounded-lg border border-mint/10 hover:bg-nocturnal/30 text-mint/60 hover:text-arctic transition-colors duration-150 focus:outline-none"
            title="Reset Agent Environment"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Message Logs Area */}
        <div className="flex-1 space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar pr-2 mb-6 z-10 flex flex-col gap-2">
          {chatLog.map((chat, idx) => (
            <ChatLogItem
              key={idx}
              chat={chat}
              agentName={activeAgent.name}
            />
          ))}

          {isExecuting && (
            <div className="self-start flex flex-col max-w-[85%]">
              <span className="text-[9px] font-mono text-mint/40 mb-1">{activeAgent.name}</span>
              <div className="bg-oceanic border border-mint/10 p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-forsythia animate-spin" />
                <span className="text-xs font-mono text-mint/60">AI Core reasoning...</span>
              </div>
            </div>
          )}
        </div>

        {/* Command Form input */}
        <form onSubmit={handleSendCommand} className="relative z-10 flex items-center">
          <input
            type="text"
            placeholder={`Instruct ${activeAgent.name}... (e.g. "Execute category classifier sweep")`}
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            disabled={isExecuting}
            className="w-full bg-nocturnal border border-mint/10 rounded-2xl px-5 py-4 pr-14 text-xs font-mono text-arctic placeholder-mint/30 focus:outline-none focus:border-forsythia focus:ring-1 focus:ring-forsythia transition-all duration-150"
            aria-label={`Instructions for ${activeAgent.name}`}
          />
          <button
            type="submit"
            disabled={isExecuting || !command.trim()}
            className="absolute right-2 p-2.5 rounded-xl bg-forsythia text-oceanic hover:bg-saffron disabled:bg-nocturnal/40 disabled:text-mint/40 transition-colors duration-150 focus:outline-none"
            aria-label="Send Instruction"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
