import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Activity, 
  Zap, 
  Cpu, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

export default function Analytics() {
  const reports = [
    { name: 'CEO Advisor Queries', value: '42', max: 60, pct: '70%', color: 'bg-cyan-500' },
    { name: 'Marketing Expert Queries', value: '56', max: 60, pct: '93%', color: 'bg-emerald-500' },
    { name: 'Hiring Assistant Queries', value: '28', max: 60, pct: '46%', color: 'bg-purple-500' },
    { name: 'Legal Advisor Queries', value: '16', max: 60, pct: '26%', color: 'bg-rose-500' }
  ];

  const milestones = [
    { title: 'SWOT Blueprint generated', date: 'Jul 12, 2026', impact: 'Strategic Alignment Lock' },
    { title: 'Marketing Content Calendar ready', date: 'Jul 10, 2026', impact: 'Campaign ready for rollout' },
    { title: 'NDA Drafted & Formatted', date: 'Jul 08, 2026', impact: 'Legal compliance checks complete' },
    { title: 'React Dev Recruitment template ready', date: 'Jul 04, 2026', impact: 'Hiring pipeline initialized' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top statistics overview card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6 border border-white/5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Operations Status</span>
            <Activity className="w-5 h-5 text-emerald-400" />
          </div>
          <h4 className="font-display font-extrabold text-3xl text-white mb-2">99.8%</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Gemini Flash engine response rate. Average response time: <strong className="text-brand-cyan">1.2s</strong>.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-white/5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Value Multiplier</span>
            <TrendingUp className="w-5 h-5 text-brand-cyan" />
          </div>
          <h4 className="font-display font-extrabold text-3xl text-white mb-2">6.2x</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Calculated value compared to outsourcing equivalent legal/strategic hours.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-white/5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Estimated Cost Saved</span>
            <Zap className="w-5 h-5 text-brand-violet" />
          </div>
          <h4 className="font-display font-extrabold text-3xl text-white mb-2">$1,925</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Calculated based on average consult hours saved ($50/hr strategic, $150/hr legal).
          </p>
        </div>
      </div>

      {/* Graphs and Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Usage Chart (Left column) */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-white/5 space-y-6">
          <div>
            <h3 className="font-display font-bold text-lg text-white">Monthly Advisor Engagement</h3>
            <p className="text-xs text-slate-500 mt-0.5">Distribution of generated queries per agent page.</p>
          </div>

          <div className="space-y-5">
            {reports.map((report, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-300">{report.name}</span>
                  <span className="text-slate-400 font-mono">{report.value} / {report.max} queries</span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5 p-[1px]">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${report.color} shadow-sm`}
                    style={{ width: report.pct }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Simple custom CSS Bar chart */}
          <div className="pt-6 border-t border-white/5 space-y-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Weekly Traffic Volume</span>
            <div className="flex items-end justify-between h-36 pt-4 font-mono text-[10px] text-slate-500">
              <div className="flex flex-col items-center gap-2 w-full">
                <div className="w-8 bg-gradient-to-t from-brand-cyan/20 to-brand-cyan rounded-t h-16 shadow-indigo-glow" />
                <span>Mon</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full">
                <div className="w-8 bg-gradient-to-t from-brand-cyan/20 to-brand-cyan rounded-t h-20 shadow-indigo-glow" />
                <span>Tue</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full">
                <div className="w-8 bg-gradient-to-t from-brand-cyan/20 to-brand-cyan rounded-t h-12 shadow-indigo-glow" />
                <span>Wed</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full">
                <div className="w-8 bg-gradient-to-t from-brand-cyan/20 to-brand-cyan rounded-t h-24 shadow-indigo-glow" />
                <span>Thu</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full">
                <div className="w-8 bg-gradient-to-t from-brand-cyan/20 to-brand-cyan rounded-t h-28 shadow-indigo-glow" />
                <span>Fri</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full">
                <div className="w-8 bg-gradient-to-t from-brand-cyan/20 to-brand-cyan rounded-t h-8 shadow-indigo-glow" />
                <span>Sat</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full">
                <div className="w-8 bg-gradient-to-t from-brand-cyan/20 to-brand-cyan rounded-t h-14 shadow-indigo-glow" />
                <span>Sun</span>
              </div>
            </div>
          </div>
        </div>

        {/* Milestone logs (Right Column) */}
        <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
          <div>
            <h3 className="font-display font-bold text-lg text-white">Impact Log</h3>
            <p className="text-xs text-slate-500 mt-0.5">Critical business assets generated via AI.</p>
          </div>

          <div className="relative border-l border-white/5 pl-4 ml-2 space-y-6 font-sans">
            {milestones.map((ms, i) => (
              <div key={i} className="relative">
                {/* Timeline node */}
                <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-brand-cyan ring-4 ring-slate-900 border border-white/10" />
                
                <span className="text-[10px] font-mono text-slate-500">{ms.date}</span>
                <h4 className="text-sm font-semibold text-slate-200 mt-0.5">{ms.title}</h4>
                <p className="text-xs text-slate-400 mt-1 font-mono text-brand-cyan flex items-center gap-1">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  {ms.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
