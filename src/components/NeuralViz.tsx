export default function NeuralViz() {
  const layers = [
    { x: 55, nodes: 3, label: 'Input' },
    { x: 150, nodes: 5, label: 'Conv2D' },
    { x: 245, nodes: 5, label: 'ResBlock' },
    { x: 340, nodes: 4, label: 'Attention' },
    { x: 435, nodes: 2, label: 'Output' },
  ];

  const nodeRadius = 6.5;
  const svgHeight = 240;

  // Compute node positions
  const nodePositions = layers.map((layer) => {
    const positions = [];
    const spread = (layer.nodes - 1) * 35;
    const startY = (svgHeight - 16 - spread) / 2;
    for (let i = 0; i < layer.nodes; i++) {
      positions.push({ x: layer.x, y: startY + i * 35 });
    }
    return positions;
  });

  // Connections between consecutive layers
  const connections: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let l = 0; l < nodePositions.length - 1; l++) {
    for (const a of nodePositions[l]) {
      for (const b of nodePositions[l + 1]) {
        connections.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
      }
    }
  }

  // Highlighted path through the network
  const activePath = [
    { layer: 0, node: 1 },
    { layer: 1, node: 2 },
    { layer: 2, node: 2 },
    { layer: 3, node: 1 },
    { layer: 4, node: 0 },
  ];

  return (
    <div className="w-full max-w-[490px] select-none">
      <div className="surface-card rounded-xl border border-white/10 bg-navy-800/70 p-5 sm:p-6">
        {/* Simple header */}
        <div className="text-xs font-mono mb-4 flex items-center justify-between pb-3 border-b border-white/5">
          <span className="text-slate-muted font-medium">resunet_model.py</span>
          <span className="text-accent text-[11px]">CVC-ClinicDB · 90.27% IoU</span>
        </div>

        {/* Neural Network SVG Diagram */}
        <svg
          viewBox="0 0 490 240"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full overflow-visible"
          aria-label="Neural network diagram"
          role="img"
        >
          {/* Base connections */}
          <g className="stroke-slate-muted/20" strokeWidth="0.8">
            {connections.map((c, i) => (
              <line key={i} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2} />
            ))}
          </g>

          {/* Highlighted forward path */}
          {activePath.slice(0, -1).map((step, idx) => {
            const next = activePath[idx + 1];
            const a = nodePositions[step.layer][step.node];
            const b = nodePositions[next.layer][next.node];
            return (
              <line
                key={`active-${idx}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className="stroke-accent"
                strokeWidth="1.6"
                strokeOpacity="0.85"
              />
            );
          })}

          {/* Nodes */}
          {nodePositions.map((layer, li) =>
            layer.map((node, ni) => {
              const isActive = activePath.some((p) => p.layer === li && p.node === ni);

              return (
                <circle
                  key={`${li}-${ni}`}
                  cx={node.x}
                  cy={node.y}
                  r={nodeRadius}
                  className={
                    isActive
                      ? 'fill-accent stroke-accent'
                      : 'fill-navy-900 stroke-slate-muted/40'
                  }
                  strokeWidth={isActive ? '1.5' : '1.1'}
                />
              );
            })
          )}

          {/* Layer labels */}
          {layers.map((layer, i) => (
            <text
              key={layer.label + i}
              x={layer.x}
              y={svgHeight - 4}
              textAnchor="middle"
              className="fill-slate-muted font-mono text-[10px]"
            >
              {layer.label}
            </text>
          ))}
        </svg>

        {/* Code snippet */}
        <div className="inner-panel mt-4 p-3 rounded-lg bg-navy-950/70 border border-white/5 text-xs font-mono space-y-1">
          <p className="text-[11px]">
            <span className="text-accent font-medium">y_pred</span>{' '}
            <span className="text-slate-muted">=</span>{' '}
            <span className="text-slate-text">model(x_batch)</span>
          </p>
          <p className="text-[11px]">
            <span className="text-accent font-medium">loss</span>{' '}
            <span className="text-slate-muted">=</span>{' '}
            <span className="text-slate-muted">criterion(y_pred, y_true)</span>
          </p>
          <p className="text-[11px] text-slate-muted/75">
            loss.backward(); optimizer.step()
          </p>
        </div>
      </div>
    </div>
  );
}
