import { ArrowDown, ExternalLink, Mail } from 'lucide-react';
import { personal } from '../data/content';
import NeuralViz from './NeuralViz';
import { scrollToSection } from '../utils/scroll';

export default function Hero() {
  return (
    <section
      className="relative min-h-[88vh] flex items-center pt-20 pb-12"
      style={{ backgroundColor: 'var(--sec-hero)' }}
    >
      <div className="max-w-6xl mx-auto px-6 w-full py-14">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Left: Text */}
          <div className="animate-slide-up">
            <p className="section-label mb-5">STUDENT · MACHINE LEARNING · SOFTWARE</p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.18] tracking-tight mb-6 text-white">
              Hi, I&apos;m Farouq. I work on{' '}
              <span className="text-accent">machine learning</span> and web software.
            </h1>

            <p className="text-slate-muted text-base leading-relaxed max-w-lg mb-8">
              I&apos;m a high school student in Kayseri, Türkiye. Most of my time goes into
              training deep learning models for medical imaging and ECG signals for TEKNOFEST,
              along with building and hosting web apps from scratch.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#research"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('research');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-navy-900 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                View Projects
                <ArrowDown size={14} />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/15 text-slate-text rounded-lg font-semibold text-sm hover:border-accent/50 hover:text-accent transition-colors"
              >
                Contact Me
                <Mail size={14} />
              </a>
              <a
                href="https://trainerapp.driveme.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-slate-muted text-sm hover:text-white transition-colors"
              >
                Trainer App
                <ExternalLink size={12} />
              </a>
            </div>

            {/* Identity line */}
            <div className="flex items-center gap-3 text-xs text-slate-muted/70 font-mono">
              <span className="w-6 h-px bg-white/15" />
              <span>{personal.name}</span>
              <span>·</span>
              <span>{personal.location}</span>
            </div>
          </div>

          {/* Right: Neural viz */}
          <div className="hidden md:flex items-center justify-center">
            <NeuralViz />
          </div>
        </div>
      </div>
    </section>
  );
}
