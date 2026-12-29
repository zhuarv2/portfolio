import { Search, Wrench, BookOpen } from 'lucide-react';
import { personal } from '../data/content';

const pillars = [
  {
    icon: Search,
    title: 'Research',
    body: 'Reading papers, comparing model architectures on public datasets, and documenting what actually works.',
  },
  {
    icon: Wrench,
    title: 'Engineering',
    body: 'Writing PyTorch training scripts, preprocessing pipelines, and web applications that people can open and use.',
  },
  {
    icon: BookOpen,
    title: 'Learning',
    body: 'Building a stronger base in math, Python, and machine learning through self-study and team competitions.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 relative"
      style={{ backgroundColor: 'var(--sec-about)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 items-start">
          {/* Left: Bio & Profile */}
          <div>
            <p className="section-label mb-4">About</p>

            <div className="flex flex-col sm:flex-row items-start gap-5 mb-6">
              <div className="shrink-0">
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover border border-white/10"
                />
              </div>
              <div>
                <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight mb-2 leading-snug text-white">
                  A bit about me.
                </h2>
                <p className="text-xs font-mono text-accent">
                  {personal.location} · {personal.scholarship}
                </p>
              </div>
            </div>

            <div className="space-y-3.5 text-slate-muted leading-relaxed text-sm sm:text-base">
              <p>
                I&apos;m <span className="text-white font-medium">{personal.name}</span>, a high school student at{' '}
                <span className="text-white">{personal.school}</span>, studying on a{' '}
                <span className="text-white">{personal.scholarship}</span>.
              </p>
              <p>
                Outside of school, I work on medical AI projects for TEKNOFEST and build web software like Trainer App. Right now I am focused on strengthening my math fundamentals and writing cleaner models and code.
              </p>
            </div>
          </div>

          {/* Right: Pillars (Static cards, no hover effect) */}
          <div className="space-y-4">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="surface-card p-5 rounded-xl border border-white/5 bg-navy-800/50"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 p-2 rounded-lg bg-accent/10 text-accent">
                    <Icon size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1 text-sm">{title}</h3>
                    <p className="text-sm text-slate-muted leading-relaxed">{body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
