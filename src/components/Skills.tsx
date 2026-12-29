import { skills } from '../data/content';

const categories = [
  { key: 'programming' as const, label: 'Programming Languages' },
  { key: 'ml' as const, label: 'Machine Learning' },
  { key: 'frameworks' as const, label: 'Libraries & Tools' },
  { key: 'concepts' as const, label: 'Core Concepts' },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 relative"
      style={{ backgroundColor: 'var(--sec-skills)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="section-label mb-3">Skills</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Technical Skills
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {categories.map(({ key, label }) => (
            <div
              key={key}
              className="surface-card p-6 rounded-xl border border-white/10 bg-navy-800/45"
            >
              <h3 className="font-serif font-semibold text-white mb-4 text-base">{label}</h3>
              <div className="space-y-3">
                {skills[key].map(({ name, note: skillNote }) => (
                  <div key={name} className="flex flex-col gap-0.5">
                    <span className="text-sm text-slate-text font-medium">{name}</span>
                    <span className="text-xs text-slate-muted/80 leading-relaxed">{skillNote}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
