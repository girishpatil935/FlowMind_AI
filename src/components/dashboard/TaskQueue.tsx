import React, { useState, useMemo, useCallback } from 'react';
import { Search, RotateCw } from 'lucide-react';

interface Task {
  id: string;
  flowName: string;
  records: number;
  durationMs: number;
  status: 'success' | 'failed' | 'running';
  time: string;
}

// Memoized table row for optimal catalog lists rendering
const TaskRow: React.FC<{ task: Task }> = React.memo(({ task }) => {
  return (
    <tr className="hover:bg-nocturnal/25 transition-colors duration-150">
      <td className="py-3.5 text-arctic font-bold">{task.id}</td>
      <td className="py-3.5 text-mint/80">{task.flowName}</td>
      <td className="py-3.5 text-right text-mint/80">{task.records.toLocaleString()}</td>
      <td className="py-3.5 text-right text-mint/60">{task.durationMs}ms</td>
      <td className="py-3.5 text-center">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider">
          {task.status === 'success' ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-forsythia" />
              <span className="text-forsythia">Completed</span>
            </>
          ) : task.status === 'failed' ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-saffron" />
              <span className="text-saffron">Failed</span>
            </>
          ) : (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-mint/50 animate-pulse" />
              <span className="text-mint/60">Running</span>
            </>
          )}
        </div>
      </td>
      <td className="py-3.5 text-right text-mint/40">{task.time}</td>
    </tr>
  );
});

TaskRow.displayName = 'TaskRow';

export const TaskQueue: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'success' | 'failed' | 'running'>('all');
  const [search, setSearch] = useState('');

  const [tasks, setTasks] = useState<Task[]>([
    { id: 'FM-9901', flowName: 'transaction_enrich_flow', records: 120, durationMs: 120, status: 'success', time: '17:36:12' },
    { id: 'FM-9900', flowName: 'transaction_enrich_flow', records: 450, durationMs: 180, status: 'success', time: '17:35:45' },
    { id: 'FM-9899', flowName: 'index_optimize_sweep', records: 0, durationMs: 4200, status: 'success', time: '17:34:02' },
    { id: 'FM-9898', flowName: 'webhook_stripe_capture', records: 1, durationMs: 45, status: 'failed', time: '17:30:15' },
    { id: 'FM-9897', flowName: 'sync_postgres_tables', records: 5000, durationMs: 850, status: 'success', time: '17:28:44' },
    { id: 'FM-9896', flowName: 'transaction_enrich_flow', records: 80, durationMs: 95, status: 'running', time: '17:27:10' }
  ]);

  // Memoize search & filtering results to avoid running loops on every render tick
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesFilter = filter === 'all' || task.status === filter;
      const matchesSearch = task.flowName.toLowerCase().includes(search.toLowerCase()) || task.id.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  const refreshQueue = useCallback(() => {
    setTasks(prev => {
      const newEntry: Task = {
        id: `FM-${Math.floor(Math.random() * 1000) + 10000}`,
        flowName: Math.random() > 0.5 ? 'transaction_enrich_flow' : 'sync_postgres_tables',
        records: Math.floor(Math.random() * 200) + 10,
        durationMs: Math.floor(Math.random() * 150) + 20,
        status: Math.random() > 0.25 ? 'success' : 'failed',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };
      return [newEntry, ...prev];
    });
  }, []);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }, []);

  return (
    <div className="glass rounded-3xl p-6 border border-mint/10 bg-oceanic/70 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0 pointer-events-none" />

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-mint/5 pb-6 mb-6 z-10 relative">
        <div className="flex items-center gap-3">
          <h3 className="font-mono text-sm font-bold text-arctic uppercase tracking-widest">
            Audit Task Queue
          </h3>
          <button 
            onClick={refreshQueue}
            className="p-1.5 rounded-lg border border-mint/10 hover:bg-nocturnal/45 text-mint/60 hover:text-arctic transition-colors duration-150 focus:outline-none"
            title="Force Queue Poll"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={handleSearchChange}
              className="bg-nocturnal border border-mint/10 rounded-xl px-3 py-1.5 pl-8 text-xs font-mono text-arctic placeholder-mint/35 focus:outline-none focus:border-forsythia w-full md:w-[180px]"
            />
            <Search className="w-3.5 h-3.5 text-mint/35 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex items-center glass p-1 rounded-xl border-mint/10">
            {(['all', 'running', 'success', 'failed'] as const).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase transition-colors duration-150 focus:outline-none ${
                  filter === item
                    ? 'bg-nocturnal border border-mint/20 text-forsythia'
                    : 'text-mint/60 hover:text-arctic'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks Table */}
      <div className="overflow-x-auto custom-scrollbar relative z-10">
        <table className="w-full text-left font-mono text-xs border-collapse">
          <thead>
            <tr className="border-b border-mint/10 text-mint/50">
              <th className="pb-3 font-semibold uppercase tracking-wider">Task ID</th>
              <th className="pb-3 font-semibold uppercase tracking-wider">Workflow Flow</th>
              <th className="pb-3 font-semibold uppercase tracking-wider text-right">Records</th>
              <th className="pb-3 font-semibold uppercase tracking-wider text-right">Duration</th>
              <th className="pb-3 font-semibold uppercase tracking-wider text-center">Status</th>
              <th className="pb-3 font-semibold uppercase tracking-wider text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mint/5">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <TaskRow key={task.id} task={task} />
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-12 text-center text-mint/40 italic">
                  No execution tasks match filter conditions.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
