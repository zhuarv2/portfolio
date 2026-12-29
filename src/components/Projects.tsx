import { useState } from 'react';
import { ExternalLink, Smartphone, CheckCircle2, Calendar, Clock, Dumbbell } from 'lucide-react';
import { projects } from '../data/content';

export default function Projects() {
  const p = projects[0];

  return (
    <section
      id="projects"
      className="py-20 relative"
      style={{ backgroundColor: 'var(--sec-projects)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="section-label mb-3">Software Development</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Software Project
          </h2>
        </div>

        {/* Featured card (Static container, no hover effect) */}
        <div className="surface-card rounded-2xl border border-white/10 bg-navy-800/50 overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-0">
            {/* Interactive Mockup */}
            <div className="inner-panel lg:col-span-5 bg-navy-950/80 p-5 sm:p-7 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/5">
              <InteractiveAppMockup />
            </div>

            {/* Content Details */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-sm font-mono text-accent mb-4">{p.subtitle}</p>

                <p className="text-slate-muted leading-relaxed mb-6 text-sm sm:text-base">
                  {p.description}
                </p>

                {/* Features */}
                <div className="mb-6 space-y-2.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-muted/75 block">
                    Key Features
                  </span>
                  <ul className="grid sm:grid-cols-2 gap-2.5 text-xs text-slate-muted">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 size={13} className="text-accent shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* What I learned */}
                <div className="inner-panel p-4 rounded-xl bg-navy-900/70 border border-white/5 mb-6 space-y-1.5">
                  <p className="text-xs font-mono text-accent font-medium">
                    What I Learned
                  </p>
                  <p className="text-xs sm:text-sm text-slate-muted leading-relaxed">
                    {p.learned}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="space-y-2 mb-8">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-muted/70 block">
                    Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span key={s} className="tag text-xs font-mono">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/5">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-navy-900 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Open Live App
                  <ExternalLink size={14} />
                </a>
                <span className="text-xs font-mono text-slate-muted/70 flex items-center gap-1.5">
                  <Smartphone size={13} />
                  trainerapp.driveme.id
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InteractiveAppMockup() {
  const [activeTab, setActiveTab] = useState<'today' | 'planner' | 'history'>('today');

  return (
    <div className="w-full max-w-sm select-none">
      {/* Simple Browser Address Bar */}
      <div className="rounded-t-xl bg-[#161f32] border border-white/10 border-b-0 px-3.5 py-2 flex items-center justify-between">
        <div className="flex-1 bg-[#0b101d] rounded-md px-3 py-1 text-[11px] font-mono text-slate-400 text-center truncate border border-white/5">
          trainerapp.driveme.id
        </div>
      </div>

      {/* App Interface Preview (Always dark app UI) */}
      <div className="rounded-b-xl border border-white/10 bg-[#0d1424] p-4 sm:p-5 space-y-4 text-[#f1f5f9] min-h-[355px] flex flex-col justify-between">
        <div className="space-y-3.5">
          {/* App Navigation Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#ff7a14]" />
              <span className="font-semibold text-sm text-[#f1f5f9] tracking-tight">TrainerApp</span>
            </div>
            {/* Interactive Tab Buttons */}
            <div className="flex items-center gap-1 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setActiveTab('today')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  activeTab === 'today'
                    ? 'text-[#ff7a14] bg-[#ff7a14]/15 font-semibold'
                    : 'text-slate-400 hover:text-[#f1f5f9]'
                }`}
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('planner')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  activeTab === 'planner'
                    ? 'text-[#ff7a14] bg-[#ff7a14]/15 font-semibold'
                    : 'text-slate-400 hover:text-[#f1f5f9]'
                }`}
              >
                Planner
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('history')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  activeTab === 'history'
                    ? 'text-[#ff7a14] bg-[#ff7a14]/15 font-semibold'
                    : 'text-slate-400 hover:text-[#f1f5f9]'
                }`}
              >
                History
              </button>
            </div>
          </div>

          {/* TAB 1: TODAY'S SESSION */}
          {activeTab === 'today' && (
            <div className="space-y-3 animate-fade-in">
              <div className="flex items-baseline justify-between">
                <h4 className="text-sm font-semibold text-[#f1f5f9]">
                  Today, <span className="text-[#ff7a14] font-mono">Monday</span>
                </h4>
                <span className="text-[10px] font-mono text-slate-400">Week 44</span>
              </div>

              <div className="p-3 rounded-xl bg-[#151e32] border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#f1f5f9] tracking-wide uppercase font-mono flex items-center gap-1.5">
                    <Dumbbell size={12} className="text-[#ff7a14]" />
                    Upper Body Strength
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Active
                  </span>
                </div>

                <ol className="space-y-1.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2 p-1.5 rounded-lg bg-[#0d1424] border border-white/5">
                    <span className="w-4 h-4 rounded-full bg-[#ff7a14]/20 text-[#ff7a14] text-[10px] font-mono flex items-center justify-center font-bold">1</span>
                    <span className="text-[11px]">Barbell Bench Press (4 x 8)</span>
                  </li>
                  <li className="flex items-center gap-2 p-1.5 rounded-lg bg-[#0d1424] border border-white/5">
                    <span className="w-4 h-4 rounded-full bg-[#ff7a14]/20 text-[#ff7a14] text-[10px] font-mono flex items-center justify-center font-bold">2</span>
                    <span className="text-[11px]">Incline Dumbbell Flyes (3 x 12)</span>
                  </li>
                  <li className="flex items-center gap-2 p-1.5 rounded-lg bg-[#0d1424] border border-white/5">
                    <span className="w-4 h-4 rounded-full bg-[#ff7a14]/20 text-[#ff7a14] text-[10px] font-mono flex items-center justify-center font-bold">3</span>
                    <span className="text-[11px]">Standing Overhead Press (4 x 10)</span>
                  </li>
                </ol>

                <div className="pt-1.5 flex items-center justify-between">
                  <div className="h-6 px-2.5 rounded-md bg-[#ff7a14] text-[#ffffff] text-[11px] font-semibold flex items-center gap-1">
                    <CheckCircle2 size={11} />
                    <span>Complete Session</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">3 Exercises</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WEEKLY PLANNER */}
          {activeTab === 'planner' && (
            <div className="space-y-2.5 animate-fade-in">
              <div className="flex items-baseline justify-between">
                <h4 className="text-sm font-semibold text-[#f1f5f9] flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#ff7a14]" />
                  Weekly Schedule
                </h4>
                <span className="text-[10px] font-mono text-[#ff7a14]">7 Days</span>
              </div>

              <div className="space-y-1 text-xs font-mono">
                {[
                  { day: 'Monday', plan: 'Upper Body Strength', tag: 'Workout' },
                  { day: 'Tuesday', plan: 'Lower Body & Core', tag: 'Workout' },
                  { day: 'Wednesday', plan: 'Rest & Mobility', tag: 'Rest' },
                  { day: 'Thursday', plan: 'Push Hypertrophy', tag: 'Workout' },
                  { day: 'Friday', plan: 'Pull & Core', tag: 'Workout' },
                ].map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between p-1.5 rounded-lg bg-[#151e32] border border-white/5 text-[11px]"
                  >
                    <span className="text-[#f1f5f9] font-medium">{item.day}</span>
                    <span className="text-slate-300">{item.plan}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded ${
                        item.tag === 'Rest'
                          ? 'bg-slate-500/15 text-slate-400'
                          : 'bg-[#ff7a14]/15 text-[#ff7a14]'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SESSION HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-2.5 animate-fade-in">
              <div className="flex items-baseline justify-between">
                <h4 className="text-sm font-semibold text-[#f1f5f9] flex items-center gap-1.5">
                  <Clock size={13} className="text-[#ff7a14]" />
                  Completed Logs
                </h4>
                <span className="text-[10px] font-mono text-emerald-400">Logged</span>
              </div>

              <div className="space-y-1.5 text-xs font-mono">
                {[
                  { date: 'Yesterday', title: 'Lower Body & Core', note: 'Heavy squats 4x6, felt solid' },
                  { date: '3 days ago', title: 'Upper Body Push', note: 'Hit all target reps' },
                  { date: '5 days ago', title: 'Pull Day & Back', note: 'Weighted pullups done' },
                ].map((log) => (
                  <div key={log.date} className="p-2 rounded-lg bg-[#151e32] border border-white/5 space-y-0.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#f1f5f9] font-semibold flex items-center gap-1">
                        <CheckCircle2 size={10} className="text-emerald-400" />
                        {log.title}
                      </span>
                      <span className="text-[10px] text-slate-400">{log.date}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 italic truncate font-sans">&quot;{log.note}&quot;</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info inside app */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>Offline-ready PWA</span>
          <span>Farouq Hafizhuddin</span>
        </div>
      </div>
    </div>
  );
}
