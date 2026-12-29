import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { personal } from '../data/content';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 relative"
      style={{ backgroundColor: 'var(--sec-contact)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="section-label mb-3">Contact</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight mb-8 text-white">
            Get in Touch
          </h2>

          <div className="flex flex-col gap-4">
            {/* Email (Clickable link) */}
            <a
              href={`mailto:${personal.email}`}
              className="surface-card interactive-card group flex items-center justify-between p-5 rounded-xl border border-white/10 bg-navy-800/50 hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-muted/70 uppercase">Email</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-accent transition-colors">
                    {personal.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-slate-muted group-hover:text-accent transition-colors" />
            </a>

            {/* GitHub (Clickable link) */}
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card interactive-card group flex items-center justify-between p-5 rounded-xl border border-white/10 bg-navy-800/50 hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
                  <Github size={18} />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-muted/70 uppercase">GitHub</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-accent transition-colors">
                    github.com/zhuarv2
                  </p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-slate-muted group-hover:text-accent transition-colors" />
            </a>

            {/* LinkedIn (Clickable link) */}
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card interactive-card group flex items-center justify-between p-5 rounded-xl border border-white/10 bg-navy-800/50 hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
                  <Linkedin size={18} />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-muted/70 uppercase">LinkedIn</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-accent transition-colors">
                    farouq-hafizhuddin
                  </p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-slate-muted group-hover:text-accent transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
