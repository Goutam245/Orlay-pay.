const zones = [
  { name: "Food Court", color: "#F59E0B", x: 22, y: 32 },
  { name: "Bar", color: "#29ABE2", x: 48, y: 22 },
  { name: "Hospitality", color: "#A855F7", x: 72, y: 30 },
  { name: "Merch", color: "#10B981", x: 30, y: 68 },
  { name: "Pickup", color: "#EF4444", x: 60, y: 70 },
  { name: "POI", color: "#F97316", x: 80, y: 60 },
];

export function EventMap() {
  return (
    <div className="rounded-2xl border-subtle bg-white shadow-card-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--color-border)] bg-white">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="ml-3 flex-1 flex items-center gap-2 text-xs">
          <span className="font-semibold text-ink">Mappa evento</span>
          <span className="text-ink-soft">·</span>
          <span className="text-ink-soft">Rock Fest</span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">Published</span>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_140px] gap-0">
        <div className="relative h-[340px] bg-surface">
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <defs>
              <pattern id="g" width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M6 0H0V6" fill="none" stroke="rgba(15,23,42,0.04)" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#g)" />
            <path d="M10 50 Q 30 20, 50 40 T 90 55" stroke="#29ABE2" strokeWidth="0.6" fill="none" strokeDasharray="2 2" opacity="0.6" />
          </svg>
          {zones.map((z, i) => (
            <div key={i} className="map-zone absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5" style={{ left: `${z.x}%`, top: `${z.y}%` }}>
              <span className="h-3.5 w-3.5 rounded-full ring-4 ring-white shadow-md" style={{ background: z.color }} />
              <span className="text-[10px] font-semibold text-ink bg-white/90 backdrop-blur px-1.5 py-0.5 rounded-md shadow-sm">{z.name}</span>
            </div>
          ))}
        </div>
        <aside className="border-l border-[var(--color-border)] bg-white p-3">
          <div className="text-[10px] uppercase tracking-wider text-ink-soft font-semibold mb-2">Legenda</div>
          <ul className="space-y-1.5">
            {zones.map((z, i) => (
              <li key={i} className="flex items-center gap-2 text-[11px] text-ink">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: z.color }} />
                {z.name}
              </li>
            ))}
          </ul>
          <div className="mt-3 rounded-lg bg-surface p-2.5">
            <div className="text-[10px] text-ink-soft">Zone attive</div>
            <div className="text-base font-bold text-ink">5<span className="text-ink-soft text-sm">/6</span></div>
          </div>
          <div className="mt-2 rounded-lg bg-surface p-2.5">
            <div className="text-[10px] text-ink-soft">Affluenza live</div>
            <div className="text-base font-bold text-ink">14.2k</div>
            <div className="mt-1 h-1 rounded-full bg-white overflow-hidden"><div className="h-full bg-brand" style={{ width: "72%" }} /></div>
          </div>
          <label className="mt-3 flex items-center gap-2 text-[11px] text-ink-soft">
            <input type="checkbox" defaultChecked className="accent-[#29ABE2]" /> Percorso consigliato
          </label>
          <label className="mt-1.5 flex items-center gap-2 text-[11px] text-ink-soft">
            <input type="checkbox" defaultChecked className="accent-[#29ABE2]" /> Heatmap affluenza
          </label>
        </aside>
      </div>
    </div>
  );
}
