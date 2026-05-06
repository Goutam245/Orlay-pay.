import { useEffect, useRef, useState } from "react";
import icon from "@/assets/orlay-icon.png";

function useCountUp(end: number, durationMs: number, start: boolean, decimals = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0; const t0 = performance.now();
    const loop = (t: number) => {
      const p = Math.min(1, (t - t0) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(end * eased);
      if (p < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [end, durationMs, start]);
  return decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString("it-IT");
}

const Sparkline = ({ animate, color = "#29ABE2" }: { animate: boolean; color?: string }) => {
  const ref = useRef<SVGPathElement>(null);
  useEffect(() => {
    if (!animate || !ref.current) return;
    const p = ref.current; const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`; p.style.strokeDashoffset = `${len}`;
    p.getBoundingClientRect();
    p.style.transition = "stroke-dashoffset 1.4s ease-out";
    p.style.strokeDashoffset = "0";
  }, [animate]);
  return (
    <svg viewBox="0 0 120 32" className="w-full h-8">
      <path ref={ref} d="M0,24 C15,20 25,12 40,14 C55,16 65,8 80,6 C95,4 110,12 120,8" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export function DashboardMockup({ animate = true, variant = "hero" }: { animate?: boolean; variant?: "hero" | "console" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    if (!animate) { setStart(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStart(true); io.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [animate]);

  const incassato = useCountUp(128540, 1500, start);
  const ordini = useCountUp(2734, 1200, start);
  const ticket = useCountUp(12.80, 1300, start, 2);
  const live = useCountUp(186, 1000, start);

  const bars = [
    { name: "Bar Control", val: 92 },
    { name: "Food Court", val: 78 },
    { name: "Bar Central", val: 65 },
    { name: "Service Closing", val: 48 },
  ];

  return (
    <div ref={ref} className={`relative w-full ${variant === "hero" ? "float-slow" : ""}`}>
      <div className="rounded-2xl border-subtle bg-white shadow-card-lg p-5 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <img src={icon} alt="" className="h-6 w-6 rounded-md" />
            <span className="text-sm font-semibold text-ink">Organizer overview</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> LIVE · Rock Fest
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Incassato", val: `€${incassato}`, spark: true },
            { label: "Ordini", val: ordini, spark: true },
            { label: "Ticket medio", val: `€${ticket}` },
            { label: "Live Hotel", val: live },
          ].map((k, i) => (
            <div key={i} className="rounded-xl border-subtle bg-white p-3">
              <div className="text-[10px] uppercase tracking-wider text-ink-soft font-semibold">{k.label}</div>
              <div className="mt-1 text-lg md:text-xl font-bold text-ink tabular-nums">{k.val}</div>
              {k.spark && <Sparkline animate={start} />}
            </div>
          ))}
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-ink">Performance per area</span>
            <span className="text-[10px] text-ink-soft">ultime 2h</span>
          </div>
          <div className="space-y-2">
            {bars.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-24 text-[11px] text-ink-soft">{b.name}</span>
                <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full bg-brand transition-[width] duration-[1400ms] ease-out" style={{ width: start ? `${b.val}%` : "0%" }} />
                </div>
                <span className="w-8 text-right text-[11px] font-semibold text-ink tabular-nums">{b.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-surface p-3">
          <div className="text-[10px] uppercase tracking-wider text-brand font-semibold mb-1.5">Peak pressure</div>
          <ul className="space-y-1 text-[11px] text-ink-soft">
            <li className="flex justify-between"><span>VIP Lounge</span><span className="text-ink font-semibold">+22%</span></li>
            <li className="flex justify-between"><span>Bar Central</span><span className="text-ink font-semibold">+14%</span></li>
            <li className="flex justify-between"><span>Merch booth</span><span className="text-ink font-semibold">+9%</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
