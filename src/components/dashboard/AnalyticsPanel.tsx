import React, { useState, useMemo, useCallback } from 'react';
import { BarChart3, LineChart, TrendingUp, Cpu, Activity } from 'lucide-react';

interface DataPoint {
  day: string;
  records: number;
  latency: number;
}

// Memoized individual metric card
const MetricCard: React.FC<{
  title: string;
  value: string;
  change: string;
  icon: React.ComponentType<any>;
  iconColor: string;
}> = React.memo(({ title, value, change, icon: Icon, iconColor }) => {
  return (
    <div className="glass rounded-2xl p-6 border border-mint/10 bg-oceanic/40 flex items-center justify-between">
      <div>
        <span className="text-[10px] font-mono text-mint/50 uppercase tracking-widest block mb-1">
          {title}
        </span>
        <span className="text-3xl font-mono font-bold text-gradient">
          {value}
        </span>
        <span className={`text-[10px] font-mono block mt-1 ${iconColor.includes('forsythia') ? 'text-forsythia' : 'text-mint/40'}`}>
          {change}
        </span>
      </div>
      <div className="w-10 h-10 rounded-xl bg-nocturnal border border-mint/10 flex items-center justify-center">
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
    </div>
  );
});

MetricCard.displayName = 'MetricCard';

// Memoized individual progress bar for latency
const LatencyBar: React.FC<{
  day: string;
  latency: number;
  maxLatency: number;
}> = React.memo(({ day, latency, maxLatency }) => {
  const percentWidth = useMemo(() => (latency / maxLatency) * 100, [latency, maxLatency]);
  return (
    <div className="flex items-center gap-4">
      <span className="w-8 font-mono text-[10px] text-mint/50 uppercase">
        {day}
      </span>
      <div className="flex-1 h-3 bg-nocturnal rounded-full overflow-hidden border border-mint/5">
        <div 
          style={{ width: `${percentWidth}%` }}
          className="h-full bg-saffron transition-all duration-500 rounded-full"
        />
      </div>
      <span className="w-12 font-mono text-[10px] text-arctic text-right font-semibold">
        {latency.toFixed(1)} ms
      </span>
    </div>
  );
});

LatencyBar.displayName = 'LatencyBar';

export const AnalyticsPanel: React.FC = () => {
  const [hoveredPointIdx, setHoveredPointIdx] = useState<number | null>(null);

  const dataset: DataPoint[] = useMemo(() => [
    { day: 'Mon', records: 120000, latency: 15.2 },
    { day: 'Tue', records: 154000, latency: 14.8 },
    { day: 'Wed', records: 198000, latency: 12.1 },
    { day: 'Thu', records: 165000, latency: 13.5 },
    { day: 'Fri', records: 285000, latency: 11.2 },
    { day: 'Sat', records: 320000, latency: 9.8 },
    { day: 'Sun', records: 450000, latency: 8.5 }
  ], []);

  // SVG dimensions
  const width = 600;
  const height = 240;
  const padding = 40;

  // Memoize all SVG path coordinate calculations to optimize CPU performance
  const chartGeometry = useMemo(() => {
    const maxRecords = Math.max(...dataset.map(d => d.records));
    const points = dataset.map((d, index) => {
      const x = padding + (index * (width - 2 * padding)) / (dataset.length - 1);
      const y = height - padding - (d.records * (height - 2 * padding)) / maxRecords;
      return { x, y, data: d };
    });

    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

    return { points, linePath, areaPath, maxRecords };
  }, [dataset, width, height, padding]);

  const maxLatency = useMemo(() => Math.max(...dataset.map(item => item.latency)), [dataset]);

  const handleMouseEnterPoint = useCallback((idx: number) => {
    setHoveredPointIdx(idx);
  }, []);

  const handleMouseLeavePoint = useCallback(() => {
    setHoveredPointIdx(null);
  }, []);

  return (
    <div className="space-y-6">
      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Data Throughput"
          value="1.69M"
          change="+28% vs last week"
          icon={TrendingUp}
          iconColor="text-forsythia"
        />
        <MetricCard
          title="Avg Engine Latency"
          value="11.2ms"
          change="-4.2ms optimization"
          icon={Activity}
          iconColor="text-forsythia"
        />
        <MetricCard
          title="Agent Success Rate"
          value="99.98%"
          change="0 pipeline breakdowns"
          icon={Cpu}
          iconColor="text-mint"
        />
      </div>

      {/* Main Charts area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <div className="lg:col-span-2 glass rounded-3xl p-6 border border-mint/10 bg-oceanic/70 relative">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-mint/5">
            <div className="flex items-center gap-2">
              <LineChart className="w-4.5 h-4.5 text-forsythia" />
              <h3 className="font-mono text-xs font-bold text-arctic uppercase tracking-widest">
                Throughput Logs (Record Counts)
              </h3>
            </div>
            {hoveredPointIdx !== null && (
              <span className="font-mono text-[10px] text-forsythia bg-nocturnal border border-forsythia/35 px-2 py-0.5 rounded-md">
                {dataset[hoveredPointIdx].day}: {dataset[hoveredPointIdx].records.toLocaleString()} rows
              </span>
            )}
          </div>

          <div className="w-full overflow-hidden">
            <svg 
              viewBox={`0 0 ${width} ${height}`} 
              className="w-full h-auto overflow-visible"
              aria-label="Interactive Line Graph of data throughput"
            >
              {/* Grids and Axes */}
              <line 
                x1={padding} y1={height - padding} 
                x2={width - padding} y2={height - padding} 
                stroke="rgba(217, 232, 226, 0.08)" 
                strokeWidth="2" 
              />
              <line 
                x1={padding} y1={padding} 
                x2={padding} y2={height - padding} 
                stroke="rgba(217, 232, 226, 0.08)" 
                strokeWidth="2" 
              />

              {/* Area under line */}
              <path
                d={chartGeometry.areaPath}
                fill="url(#chart-gradient)"
                opacity="0.15"
              />

              {/* Glowing Line */}
              <path
                d={chartGeometry.linePath}
                fill="none"
                stroke="#FFC801"
                strokeWidth="2.5"
              />

              {/* Gradient definition */}
              <defs>
                <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFC801" />
                  <stop offset="100%" stopColor="#172B36" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Nodes / Dots */}
              {chartGeometry.points.map((p, idx) => (
                <g 
                  key={idx}
                  onMouseEnter={() => handleMouseEnterPoint(idx)}
                  onMouseLeave={handleMouseLeavePoint}
                  className="cursor-pointer"
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={hoveredPointIdx === idx ? 6 : 4}
                    fill={hoveredPointIdx === idx ? '#FFC801' : '#172B36'}
                    stroke="#FFC801"
                    strokeWidth="2"
                    className="transition-all duration-150"
                  />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="15"
                    fill="transparent"
                  />
                </g>
              ))}

              {/* Labels */}
              {dataset.map((d, index) => {
                const x = padding + (index * (width - 2 * padding)) / (dataset.length - 1);
                return (
                  <text
                    key={index}
                    x={x}
                    y={height - 15}
                    textAnchor="middle"
                    fill="rgba(217, 232, 226, 0.4)"
                    fontSize="9px"
                    fontFamily="JetBrains Mono"
                  >
                    {d.day}
                  </text>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Latency Bar Chart */}
        <div className="lg:col-span-1 glass rounded-3xl p-6 border border-mint/10 bg-oceanic/70">
          <div className="flex items-center gap-2 mb-6 pb-3 border-b border-mint/5">
            <BarChart3 className="w-4.5 h-4.5 text-saffron" />
            <h3 className="font-mono text-xs font-bold text-arctic uppercase tracking-widest">
              Execution Latency (ms)
            </h3>
          </div>

          <div className="space-y-4">
            {dataset.map((d, idx) => (
              <LatencyBar
                key={idx}
                day={d.day}
                latency={d.latency}
                maxLatency={maxLatency}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
