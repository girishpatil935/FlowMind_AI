import React, { useState } from 'react';
import { Cpu, Server, Activity, Database, LogOut, LayoutDashboard, BarChart3, Terminal as TermIcon, Terminal } from 'lucide-react';
import { NodeCanvas } from './NodeCanvas';
import { AgentsPanel } from './AgentsPanel';
import { AnalyticsPanel } from './AnalyticsPanel';
import { TaskQueue } from './TaskQueue';

interface DashboardWorkspaceProps {
  onBackToLanding: () => void;
}

type TabType = 'workflows' | 'agents' | 'analytics' | 'queue';

export const DashboardWorkspace: React.FC<DashboardWorkspaceProps> = ({ onBackToLanding }) => {
  const [activeTab, setActiveTab] = useState<TabType>('workflows');

  const navigation = [
    { id: 'workflows', name: 'Workflows Canvas', icon: Server },
    { id: 'agents', name: 'AI Agents Panel', icon: Cpu },
    { id: 'analytics', name: 'Data Analytics', icon: BarChart3 },
    { id: 'queue', name: 'Audit Task Queue', icon: Terminal }
  ];

  return (
    <div className="min-h-screen bg-oceanic text-arctic flex flex-col md:flex-row">
      {/* Side Navigation panel */}
      <aside 
        className="w-full md:w-[250px] bg-oceanic border-b md:border-b-0 md:border-r border-mint/10 flex flex-col justify-between p-6 shrink-0"
        aria-label="Dashboard Navigation Sidebar"
      >
        <div className="flex flex-col gap-8">
          {/* Brand header */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-nocturnal border border-mint/15 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-forsythia" />
            </div>
            <span className="font-mono text-base font-bold tracking-tight text-gradient">
              FLOWMIND AI
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2" aria-label="Sidebar Navigation Options">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as TabType)}
                  className={`w-full flex items-center gap-3.5 px-4.5 py-3 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-150 text-left focus:outline-none focus:ring-1 focus:ring-forsythia ${
                    isActive
                      ? 'bg-forsythia text-oceanic shadow-md font-bold'
                      : 'text-mint/60 hover:text-arctic hover:bg-nocturnal/30'
                  }`}
                  aria-label={`Go to ${item.name}`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer actions inside sidebar */}
        <div className="mt-8 border-t border-mint/5 pt-6 flex flex-col gap-3">
          {/* User profile card */}
          <div className="flex items-center gap-3 px-1 mb-2">
            <div className="w-8 h-8 rounded-full bg-nocturnal border border-mint/10 flex items-center justify-center font-mono text-xs text-forsythia font-bold">
              OP
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-arctic truncate">Operator 01</div>
              <div className="text-[9px] font-mono text-mint/40 uppercase">Enterprise Node</div>
            </div>
          </div>

          <button
            onClick={onBackToLanding}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider border border-mint/10 hover:border-saffron/40 text-mint hover:text-saffron hover:bg-saffron/5 transition-all duration-150 text-left focus:outline-none"
            aria-label="Log out of application workspace and return to landing page"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Exit Workspace
          </button>
        </div>
      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Workspace Top Header Bar */}
        <header className="border-b border-mint/10 px-8 py-5 flex items-center justify-between bg-oceanic/40 backdrop-blur-md">
          <div>
            <span className="text-[10px] font-mono text-mint/40 uppercase tracking-widest">
              Automations / Production
            </span>
            <h2 className="font-mono text-base font-bold text-arctic uppercase mt-0.5">
              {navigation.find(nav => nav.id === activeTab)?.name}
            </h2>
          </div>

          {/* Engine Status indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-mint/10 bg-nocturnal/30">
            <span className="w-2 h-2 rounded-full bg-forsythia animate-pulse" />
            <span className="text-[10px] font-mono text-mint/60 uppercase tracking-wider font-semibold">
              All Engines Nominal
            </span>
          </div>
        </header>

        {/* Content Workspace Panel switcher */}
        <section className="flex-1 p-8 overflow-y-auto custom-scrollbar">
          {activeTab === 'workflows' && <NodeCanvas />}
          {activeTab === 'agents' && <AgentsPanel />}
          {activeTab === 'analytics' && <AnalyticsPanel />}
          {activeTab === 'queue' && <TaskQueue />}
        </section>
      </main>
    </div>
  );
};
