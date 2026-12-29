import { GraduationCap, Award } from 'lucide-react';
import { personal } from '../data/content';

export default function Education() {
  return (
    <section
      id="education"
      className="py-16 relative"
      style={{ backgroundColor: 'var(--sec-education)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <p className="section-label mb-6">Education</p>

        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
          {/* School (Static card) */}
          <div className="surface-card p-5 rounded-xl border border-white/10 bg-navy-800/45">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent mt-0.5">
                <GraduationCap size={15} />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm leading-snug mb-1">
                  {personal.school}
                </h3>
                <p className="text-xs text-slate-muted/80">{personal.location}</p>
                <p className="text-xs text-slate-muted/60 mt-1 font-mono">
                  Anadolu İHL, High school
                </p>
              </div>
            </div>
          </div>

          {/* Scholarship (Static card) */}
          <div className="surface-card p-5 rounded-xl border border-white/10 bg-navy-800/45">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent mt-0.5">
                <Award size={15} />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm mb-1">
                  {personal.scholarship}
                </h3>
                <p className="text-xs text-slate-muted/80">Türkiye Diyanet Vakfı (TDV)</p>
                <p className="text-xs text-slate-muted/60 mt-1">
                  High school scholarship program
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
