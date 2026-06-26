import React, { useState, useCallback, useMemo } from 'react';
import { Play, Trash2, Cpu, Database, Server, Filter, Settings, PlayCircle, Terminal as TermIcon } from 'lucide-react';

interface Node {
  id: string;
  name: string;
  type: 'trigger' | 'agent' | 'filter' | 'db';
  x: number;
  y: number;
  status: 'idle' | 'running' | 'success' | 'failed';
  config: Record<string, string>;
}

// Memoized individual visual node card on canvas to avoid re-renders on sibling modifications
const CanvasNode: React.FC<{
  node: Node;
  isSelected: boolean;
  onClick: () => void;
}> = React.memo(({ node, isSelected, onClick }) => {
  let iconColor = 'text-mint';
  let iconBg = 'bg-nocturnal/30 border-mint/10';
  let NodeIcon = Cpu;

  if (node.type === 'trigger') {
    NodeIcon = Server;
    iconColor = 'text-forsythia';
  } else if (node.type === 'db') {
    NodeIcon = Database;
    iconColor = 'text-saffron';
  } else if (node.type === 'filter') {
    NodeIcon = Filter;
    iconColor = 'text-mint';
  }

  return (
    <div
      onClick={onClick}
      style={{ left: `${node.x}px`, top: `${node.y}px` }}
      className={`absolute w-[180px] glass rounded-2xl p-4 border cursor-pointer select-none transition-all duration-150 z-10 ${
        isSelected 
          ? 'border-forsythia bg-nocturnal/30 scale-102 shadow-[0_0_20px_rgba(255,200,1,0.15)]' 
          : 'border-mint/10 hover:border-mint/25'
      }`}
    >
      <div className="absolute -top-1.5 -right-1.5 flex items-center justify-center">
        <span 
          className={`w-3.5 h-3.5 rounded-full border-2 border-oceanic flex items-center justify-center transition-colors duration-300 ${
            node.status === 'running' 
              ? 'bg-forsythia animate-ping' 
              : node.status === 'success' 
              ? 'bg-forsythia' 
              : node.status === 'failed' 
              ? 'bg-saffron' 
              : 'bg-mint/30'
          }`} 
          aria-label={`Node status: ${node.status}`}
        />
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 rounded-xl border ${iconBg}`}>
          <NodeIcon className={`w-4 h-4 ${iconColor}`} />
        </div>
        <span className="font-mono text-[10px] font-bold text-mint/55 uppercase tracking-wider">
          {node.type}
        </span>
      </div>

      <h4 className="font-mono text-xs font-bold text-arctic truncate">
        {node.name}
      </h4>

      <p className="text-[10px] text-mint/50 mt-1 font-mono truncate">
        {node.type === 'agent' ? node.config.model : node.type === 'trigger' ? node.config.endpoint : 'Active'}
      </p>
    </div>
  );
});

CanvasNode.displayName = 'CanvasNode';

export const NodeCanvas: React.FC = () => {
  const [nodes, setNodes] = useState<Node[]>([
    { id: '1', name: 'Stripe Webhook', type: 'trigger', x: 80, y: 150, status: 'idle', config: { endpoint: '/v1/charge_webhook', secret: 'whsec_***' } },
    { id: '2', name: 'Classifier Agent', type: 'agent', x: 320, y: 100, status: 'idle', config: { model: 'FlowMind-LLM-Large', temperature: '0.2' } },
    { id: '3', name: 'Fraud Guard', type: 'filter', x: 560, y: 180, status: 'idle', config: { threshold: '0.85', action: 'flag' } },
    { id: '4', name: 'Production DB', type: 'db', x: 800, y: 150, status: 'idle', config: { table: 'transactions_cleansed', batchSize: '500' } }
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('2');
  const [isRunning, setIsRunning] = useState(false);
  const [executionLogs, setExecutionLogs] = useState<string[]>(['Canvas initialized. Click "Run Pipeline" to simulate data flow.']);

  // Memoize state selectors
  const selectedNode = useMemo(() => nodes.find(n => n.id === selectedNodeId), [nodes, selectedNodeId]);
  const readyNodesCount = useMemo(() => nodes.filter(n => n.status === 'success').length, [nodes]);

  // Memoize handlers to prevent redraw cascading
  const addNode = useCallback((type: 'trigger' | 'agent' | 'filter' | 'db') => {
    const names = {
      trigger: 'Custom Webhook',
      agent: 'AI Enrichment Agent',
      filter: 'Value Filter',
      db: 'Target Database'
    };
    const xPositions = { trigger: 80, agent: 320, filter: 560, db: 800 };
    
    setNodes(prev => {
      const count = prev.filter(n => n.type === type).length;
      const newNode: Node = {
        id: (prev.length + 1).toString(),
        name: `${names[type]} ${count + 1}`,
        type,
        x: xPositions[type],
        y: 120 + (count * 90),
        status: 'idle',
        config: type === 'agent' ? { model: 'FlowMind-Medium' } : {}
      };
      setExecutionLogs(logs => [...logs, `[System] Node "${newNode.name}" added to canvas.`]);
      return [...prev, newNode];
    });
  }, []);

  const deleteNode = useCallback((id: string) => {
    setNodes(prev => prev.filter(n => n.id !== id));
    setSelectedNodeId(prev => prev === id ? null : prev);
    setExecutionLogs(prev => [...prev, `[System] Node removed.`]);
  }, []);

  const updateConfig = useCallback((key: string, value: string) => {
    if (!selectedNodeId) return;
    setNodes(prev => prev.map(node => {
      if (node.id === selectedNodeId) {
        return {
          ...node,
          config: { ...node.config, [key]: value }
        };
      }
      return node;
    }));
  }, [selectedNodeId]);

  const updateNodeName = useCallback((id: string, val: string) => {
    setNodes(prev => prev.map(n => n.id === id ? { ...n, name: val } : n));
  }, []);

  const runPipeline = useCallback(() => {
    if (isRunning) return;
    setIsRunning(true);
    setExecutionLogs(['[0.0s] Triggering pipeline flow simulation...']);

    // Sequence of animations using pre-configured loops
    nodes.forEach((node, index) => {
      setTimeout(() => {
        setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'running' } : n));
        setExecutionLogs(prev => [...prev, `[${(index * 1.5).toFixed(1)}s] Processing inside Node: ${node.name}...`]);
      }, index * 1500);

      setTimeout(() => {
        setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'success' } : n));
        setExecutionLogs(prev => [...prev, `[${(index * 1.5 + 1.2).toFixed(1)}s] Node ${node.name} completed.`]);
        
        if (index === nodes.length - 1) {
          setIsRunning(false);
          setExecutionLogs(prev => [...prev, `[System] Pipeline finished execution with 0 errors.`]);
        }
      }, index * 1500 + 1200);
    });
  }, [isRunning, nodes]);

  const resetPipeline = useCallback(() => {
    setNodes(prev => prev.map(n => ({ ...n, status: 'idle' })));
    setExecutionLogs(['System reset. Awaiting new execution trigger.']);
    setIsRunning(false);
  }, []);

  // Memoize SVG rendering paths
  const svgConnections = useMemo(() => {
    return nodes.map((node, idx) => {
      if (idx === nodes.length - 1) return null;
      const nextNode = nodes[idx + 1];
      const isFlowActive = isRunning && node.status === 'success';

      return (
        <g key={`link-${node.id}-${nextNode.id}`}>
          <path
            d={`M ${node.x + 160} ${node.y + 40} L ${nextNode.x} ${nextNode.y + 40}`}
            stroke="#D9E8E2"
            strokeWidth="2"
            strokeOpacity="0.08"
            fill="none"
          />
          {isFlowActive && (
            <path
              d={`M ${node.x + 160} ${node.y + 40} L ${nextNode.x} ${nextNode.y + 40}`}
              stroke={node.type === 'agent' ? '#FF9932' : '#FFC801'}
              strokeWidth="2"
              strokeDasharray="6, 6"
              fill="none"
              className="animate-flow"
            />
          )}
        </g>
      );
    });
  }, [nodes, isRunning]);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full min-h-[580px]">
      {/* Canvas Area */}
      <div className="flex-1 glass rounded-3xl p-6 border border-mint/10 bg-oceanic/70 relative flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 z-0 pointer-events-none" />

        {/* Canvas Toolbar */}
        <div className="flex flex-wrap items-center justify-between border-b border-mint/10 pb-4 mb-6 z-10">
          <div className="flex items-center gap-2">
            <button
              onClick={runPipeline}
              disabled={isRunning}
              className={`group flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-forsythia ${
                isRunning 
                  ? 'bg-nocturnal text-mint/55 cursor-not-allowed border border-mint/5' 
                  : 'bg-forsythia text-oceanic hover:bg-saffron cursor-pointer hover:glass-glow'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              {isRunning ? 'Executing' : 'Run Pipeline'}
            </button>

            <button
              onClick={resetPipeline}
              className="px-4 py-2.5 rounded-xl border border-mint/10 hover:bg-nocturnal/50 text-xs font-mono font-bold tracking-wider uppercase text-mint transition-colors duration-150 focus:outline-none"
            >
              Reset
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-mint/40 mr-2 uppercase">Add Node:</span>
            <button 
              onClick={() => addNode('trigger')}
              className="p-2 rounded-xl border border-mint/10 hover:border-forsythia/30 hover:text-forsythia text-mint/80 transition-colors duration-150 focus:outline-none"
              title="Add Webhook Trigger"
            >
              <Server className="w-4 h-4" />
            </button>
            <button 
              onClick={() => addNode('agent')}
              className="p-2 rounded-xl border border-mint/10 hover:border-forsythia/30 hover:text-forsythia text-mint/80 transition-colors duration-150 focus:outline-none"
              title="Add AI Agent"
            >
              <Cpu className="w-4 h-4" />
            </button>
            <button 
              onClick={() => addNode('filter')}
              className="p-2 rounded-xl border border-mint/10 hover:border-forsythia/30 hover:text-forsythia text-mint/80 transition-colors duration-150 focus:outline-none"
              title="Add Filter"
            >
              <Filter className="w-4 h-4" />
            </button>
            <button 
              onClick={() => addNode('db')}
              className="p-2 rounded-xl border border-mint/10 hover:border-forsythia/30 hover:text-forsythia text-mint/80 transition-colors duration-150 focus:outline-none"
              title="Add Database"
            >
              <Database className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Nodes Canvas Visual Area */}
        <div className="relative min-h-[350px] flex-1 z-10">
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
            {svgConnections}
          </svg>

          {nodes.map((node) => (
            <CanvasNode
              key={node.id}
              node={node}
              isSelected={selectedNodeId === node.id}
              onClick={() => setSelectedNodeId(node.id)}
            />
          ))}
        </div>

        {/* Real-time Logger Console */}
        <div className="glass rounded-2xl p-4 bg-oceanic/80 border border-mint/10 font-mono mt-8 z-10">
          <div className="flex items-center gap-2 mb-3 text-[10px] font-bold text-mint/55 uppercase tracking-widest border-b border-mint/5 pb-2">
            <TermIcon className="w-3.5 h-3.5 text-forsythia" />
            Console Output Log
          </div>
          <div className="space-y-1.5 max-h-[100px] overflow-y-auto custom-scrollbar text-[11px]">
            {executionLogs.map((log, index) => (
              <div 
                key={index}
                className={log.includes('completed') || log.includes('SUCCESS') ? 'text-forsythia' : 'text-mint/70'}
              >
                <span className="text-mint/30 mr-2">&gt;</span>
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Node Configurations Sidebar */}
      <aside 
        className="w-full lg:w-[280px] glass rounded-3xl p-6 border border-mint/10 bg-oceanic/50 flex flex-col justify-between"
        aria-label="Node Configuration Parameters"
      >
        <div>
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-mint/10">
            <Settings className="w-4 h-4 text-forsythia" />
            <h3 className="font-mono text-sm font-bold text-arctic uppercase tracking-wider">
              Parameters
            </h3>
          </div>

          {selectedNode ? (
            <div className="space-y-5">
              <div>
                <label className="block text-[10px] font-mono text-mint/50 uppercase tracking-wider mb-2">
                  Node Name
                </label>
                <input
                  type="text"
                  value={selectedNode.name}
                  onChange={(e) => updateNodeName(selectedNode.id, e.target.value)}
                  className="w-full bg-nocturnal border border-mint/10 rounded-xl px-3 py-2 text-xs font-mono text-arctic focus:outline-none focus:border-forsythia"
                />
              </div>

              {selectedNode.type === 'agent' && (
                <>
                  <div>
                    <label className="block text-[10px] font-mono text-mint/50 uppercase tracking-wider mb-2">
                      LLM Model Core
                    </label>
                    <select
                      value={selectedNode.config.model || 'FlowMind-Medium'}
                      onChange={(e) => updateConfig('model', e.target.value)}
                      className="w-full bg-nocturnal border border-mint/10 rounded-xl px-3 py-2 text-xs font-mono text-arctic focus:outline-none focus:border-forsythia"
                    >
                      <option value="FlowMind-LLM-Large">FlowMind Large (High-accuracy)</option>
                      <option value="FlowMind-Medium">FlowMind Medium (Standard)</option>
                      <option value="FlowMind-Small">FlowMind Small (Fast)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-mint/50 uppercase tracking-wider mb-2">
                      Temperature ({selectedNode.config.temperature || '0.2'})
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={selectedNode.config.temperature || '0.2'}
                      onChange={(e) => updateConfig('temperature', e.target.value)}
                      className="w-full accent-forsythia focus:outline-none"
                    />
                  </div>
                </>
              )}

              {selectedNode.type === 'trigger' && (
                <div>
                  <label className="block text-[10px] font-mono text-mint/50 uppercase tracking-wider mb-2">
                    Webhook Endpoint
                  </label>
                  <input
                    type="text"
                    value={selectedNode.config.endpoint || ''}
                    onChange={(e) => updateConfig('endpoint', e.target.value)}
                    className="w-full bg-nocturnal border border-mint/10 rounded-xl px-3 py-2 text-xs font-mono text-arctic focus:outline-none focus:border-forsythia"
                  />
                </div>
              )}

              {selectedNode.type === 'filter' && (
                <div>
                  <label className="block text-[10px] font-mono text-mint/50 uppercase tracking-wider mb-2">
                    Risk Score Threshold
                  </label>
                  <input
                    type="text"
                    value={selectedNode.config.threshold || ''}
                    onChange={(e) => updateConfig('threshold', e.target.value)}
                    className="w-full bg-nocturnal border border-mint/10 rounded-xl px-3 py-2 text-xs font-mono text-arctic focus:outline-none focus:border-forsythia"
                  />
                </div>
              )}

              {selectedNode.type === 'db' && (
                <div>
                  <label className="block text-[10px] font-mono text-mint/50 uppercase tracking-wider mb-2">
                    Target Table Name
                  </label>
                  <input
                    type="text"
                    value={selectedNode.config.table || ''}
                    onChange={(e) => updateConfig('table', e.target.value)}
                    className="w-full bg-nocturnal border border-mint/10 rounded-xl px-3 py-2 text-xs font-mono text-arctic focus:outline-none focus:border-forsythia"
                  />
                </div>
              )}

              <button
                onClick={() => deleteNode(selectedNode.id)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-saffron/10 border border-saffron/30 hover:bg-saffron/20 text-saffron text-xs font-mono font-bold uppercase transition-all duration-150 mt-6 focus:outline-none focus:ring-1 focus:ring-saffron"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete Node
              </button>
            </div>
          ) : (
            <p className="text-xs text-mint/40 font-mono italic">
              Select a node on the canvas to configure parameters.
            </p>
          )}
        </div>

        <div className="border-t border-mint/5 pt-6 mt-6">
          <div className="flex items-center gap-2 text-mint/45 text-[10px] font-mono">
            <PlayCircle className="w-4 h-4 text-mint/30" />
            Nodes status: {readyNodesCount} / {nodes.length} Ready
          </div>
        </div>
      </aside>
    </div>
  );
};
