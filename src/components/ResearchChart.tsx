interface ResearchChartProps {
  projectId: string;
}

export default function ResearchChart({ projectId }: ResearchChartProps) {
  if (projectId === 'polyp-segmentation') {
    return <PolypSegmentationChart />;
  }

  if (projectId === 'ctr-regression') {
    return <CtrRegressionChart />;
  }

  if (projectId === 'ecg-classification-design') {
    return <EcgDesignChart />;
  }

  if (projectId === 'ecg-classification-detail') {
    return <EcgDetailChart />;
  }

  return null;
}

function PolypSegmentationChart() {
  const models = [
    { name: 'ResUNet++ (Final Model)', score: 90.27, isOurs: true, desc: 'ResNet encoder, SE units, ASPP, and attention blocks' },
    { name: 'DeepLabV3+ (Reference)', score: 89.00, isOurs: false, desc: 'Atrous spatial pyramid pooling' },
    { name: 'AttentionU-Net (Reference)', score: 88.40, isOurs: false, desc: 'Additive attention gates' },
    { name: 'TransFuse (Reference)', score: 86.80, isOurs: false, desc: 'CNN and Transformer fusion' },
    { name: 'Mask R-CNN ResNet50 (Reference)', score: 63.90, isOurs: false, desc: 'Instance segmentation' },
  ];

  return (
    <div className="inner-panel p-4 rounded-xl bg-navy-800/40 border border-white/10 space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-white/5">
        <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
          Validation IoU (%) on CVC-ClinicDB
        </span>
        <span className="text-[11px] font-mono text-slate-muted/70">Model Comparison</span>
      </div>

      <div className="space-y-3 pt-1">
        {models.map((m) => (
          <div key={m.name} className="space-y-1">
            <div className="flex items-baseline justify-between text-xs">
              <span className={`font-mono ${m.isOurs ? 'text-accent font-bold' : 'text-slate-text'}`}>
                {m.name}
              </span>
              <span className={`font-mono font-semibold ${m.isOurs ? 'text-accent' : 'text-slate-muted'}`}>
                {m.score.toFixed(2)}%
              </span>
            </div>
            <div className="h-2 w-full bg-navy-950/80 rounded-full overflow-hidden border border-white/5">
              <div
                className={`h-full rounded-full ${
                  m.isOurs ? 'bg-accent' : 'bg-slate-500/40'
                }`}
                style={{ width: `${m.score}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-muted/70 font-mono">{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CtrRegressionChart() {
  return (
    <div className="inner-panel p-4 rounded-xl bg-navy-800/40 border border-white/10 space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-white/5">
        <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
          Cardiothoracic Ratio (CTR) Landmarks
        </span>
        <span className="text-[11px] font-mono text-slate-muted/70">6 Coordinate Pairs (12 values)</span>
      </div>

      {/* Schematic SVG of Chest Radiograph CTR Calculation */}
      <div className="p-4 rounded-lg bg-navy-950/70 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <svg viewBox="0 0 340 160" className="w-full max-w-[320px] h-auto select-none" aria-label="CTR Landmark Diagram">
          {/* Thoracic Cavity Outline */}
          <path
            d="M 50 20 C 50 70, 40 120, 40 140 L 300 140 C 300 120, 290 70, 290 20"
            fill="none"
            className="stroke-slate-muted/40"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Heart Silhouette */}
          <path
            d="M 170 40 C 130 50, 110 80, 110 110 C 110 135, 150 140, 195 135 C 230 130, 245 105, 230 80 C 215 55, 190 40, 170 40 Z"
            className="fill-accent/10 stroke-accent"
            strokeWidth="1.5"
          />

          {/* Midline */}
          <line x1="170" y1="15" x2="170" y2="145" className="stroke-slate-muted/30" strokeWidth="1" strokeDasharray="2 2" />

          {/* Dimension A: Midline to Right Atrial Border */}
          <line x1="110" y1="95" x2="170" y2="95" className="stroke-accent" strokeWidth="2" />
          <circle cx="110" cy="95" r="3" className="fill-accent" />
          <circle cx="170" cy="95" r="2" className="fill-accent" />
          <text x="135" y="90" className="fill-accent font-mono" fontSize="10" textAnchor="middle">A</text>

          {/* Dimension B: Midline to Left Ventricular Apex */}
          <line x1="170" y1="115" x2="235" y2="115" className="stroke-accent" strokeWidth="2" />
          <circle cx="235" cy="115" r="3" className="fill-accent" />
          <circle cx="170" cy="115" r="2" className="fill-accent" />
          <text x="205" y="110" className="fill-accent font-mono" fontSize="10" textAnchor="middle">B</text>

          {/* Dimension C: Transverse Thoracic Diameter */}
          <line x1="40" y1="140" x2="300" y2="140" className="stroke-slate-text" strokeWidth="1.5" />
          <circle cx="40" cy="140" r="3" className="fill-slate-text" />
          <circle cx="300" cy="140" r="3" className="fill-slate-text" />
          <text x="170" y="154" className="fill-slate-text font-mono" fontSize="10" textAnchor="middle">C (Thoracic Width)</text>
        </svg>

        {/* Formula & Threshold */}
        <div className="space-y-2 text-xs font-mono">
          <div className="p-2.5 rounded bg-navy-900 border border-white/5">
            <span className="text-slate-muted/70 block text-[10px]">CTR Formula</span>
            <span className="text-accent text-sm font-bold">CTR = [(A + B) / C] x 100%</span>
          </div>
          <div className="p-2.5 rounded bg-navy-900 border border-white/5">
            <span className="text-slate-muted/70 block text-[10px]">Threshold</span>
            <span className="text-rose-500 font-semibold">CTR &gt; 50%</span>
            <span className="text-slate-muted text-[11px] block">Indicates cardiomegaly (enlarged heart)</span>
          </div>
          <p className="text-[10px] text-slate-muted/70 leading-relaxed">
            MobileNetV2 predicts all 12 normalized coordinates directly using Smooth L1 Loss.
          </p>
        </div>
      </div>
    </div>
  );
}

function EcgDesignChart() {
  const classes = [
    { name: 'Normal Sinus Rhythm (NORM/SR)', pct: 59.4, color: 'bg-emerald-500' },
    { name: 'Cardiac Arrhythmias (AFIB, AFL, SVT)', pct: 23.5, color: 'bg-accent' },
    { name: 'Conduction Disorders (LBBB, RBBB, AV Block)', pct: 17.1, color: 'bg-amber-500' },
  ];

  return (
    <div className="inner-panel p-4 rounded-xl bg-navy-800/40 border border-white/10 space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-white/5">
        <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
          PTB-XL Class Distribution (21,799 Records)
        </span>
        <span className="text-[11px] font-mono text-slate-muted/70">PhysioNet</span>
      </div>

      <div className="space-y-2">
        <div className="flex h-3 w-full rounded-full overflow-hidden bg-navy-950 border border-white/5">
          {classes.map((c) => (
            <div
              key={c.name}
              className={`h-full ${c.color}`}
              style={{ width: `${c.pct}%` }}
              title={`${c.name}: ${c.pct}%`}
            />
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-2 pt-2">
          {classes.map((c) => (
            <div key={c.name} className="p-2.5 rounded-lg bg-navy-900/60 border border-white/5 space-y-1">
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${c.color}`} />
                <span className="text-xs font-mono font-bold text-white">{c.pct}%</span>
              </div>
              <p className="text-[10px] font-mono text-slate-muted/80 leading-snug">{c.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-lg bg-navy-950/70 border border-white/5 text-xs text-slate-muted space-y-1 font-mono">
        <span className="text-accent text-[11px] font-semibold block">Signal Pipeline:</span>
        <p className="text-[11px] leading-relaxed">
          500 Hz Resampling → 4th-Order Butterworth Filter (0.5 to 40 Hz) → Per-lead Z-Score Normalization → Temporal Attention Pooling (+2.0% Macro F1).
        </p>
      </div>
    </div>
  );
}

function EcgDetailChart() {
  const classes = [
    { label: 'Normal', precision: '90.63%', recall: '96.67%', f1: 93.55, color: '#10b981' },
    { label: 'LBBB', precision: '88.75%', recall: '94.67%', f1: 91.61, color: '#0ea5e9' },
    { label: 'RBBB', precision: '88.89%', recall: '90.67%', f1: 89.77, color: '#6366f1' },
    { label: 'AFIB', precision: '66.86%', recall: '75.33%', f1: 70.85, color: '#f59e0b' },
    { label: 'AFL', precision: '72.22%', recall: '52.00%', f1: 60.47, color: '#ef4444' },
  ];

  return (
    <div className="inner-panel p-4 rounded-xl bg-navy-800/40 border border-white/10 space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-white/5">
        <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
          5-Class Test Set F1 Scores (750 Samples)
        </span>
        <span className="text-[11px] font-mono text-accent font-bold">Macro F1: 81.25%</span>
      </div>

      {/* Classwise F1 Bar Comparison */}
      <div className="space-y-2.5">
        {classes.map((c) => (
          <div key={c.label} className="space-y-1">
            <div className="flex items-baseline justify-between text-xs font-mono">
              <span className="text-white font-medium">{c.label}</span>
              <div className="flex gap-3 text-[11px]">
                <span className="text-slate-muted/70">P: {c.precision}</span>
                <span className="text-slate-muted/70">R: {c.recall}</span>
                <span className="font-bold text-accent">{c.f1.toFixed(2)}% F1</span>
              </div>
            </div>
            <div className="h-2 w-full bg-navy-950/80 rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full rounded-full"
                style={{ width: `${c.f1}%`, backgroundColor: c.color }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Error Breakdown */}
      <div className="p-3 rounded-lg bg-navy-950/80 border border-white/5 space-y-2 text-xs font-mono">
        <span className="text-amber-500 font-semibold block text-[11px]">
          Confusion Matrix Notes:
        </span>
        <p className="text-slate-muted text-[11px] leading-relaxed">
          Most mistakes happened between AFIB and AFL:
          <span className="text-white font-medium"> 54 AFL samples were predicted as AFIB</span>, and
          <span className="text-white font-medium"> 25 AFIB samples were predicted as AFL</span>.
          Conduction blocks (<span className="text-accent font-medium">LBBB 91.61%</span> and <span className="text-accent font-medium">RBBB 89.77%</span>) were much easier for the model to separate due to clear QRS widening.
        </p>
      </div>
    </div>
  );
}
