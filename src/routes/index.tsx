import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/orlay/Navbar";
import { CustomCursor } from "@/components/orlay/CustomCursor";
import { DashboardMockup } from "@/components/orlay/DashboardMockup";
import { EventMap } from "@/components/orlay/EventMap";
import { useScrollAnimations } from "@/components/orlay/useScrollAnimations";
import logo from "@/assets/orlay-logo.png";
import { ArrowUpRight, Zap, LayoutGrid, Sparkles, MapPin, Activity, Package, Lightbulb, Lock } from "lucide-react";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  useScrollAnimations();
  return (
    <div id="top" className="bg-white text-ink overflow-x-hidden">
      <CustomCursor />
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="absolute inset-0 dot-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_70%)]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-[1.05fr_1fr] gap-14 items-center">
          <div>
            <div className="eyebrow reveal-x">Continuità di vendita per eventi live ad alta affluenza</div>
            <h1 className="mt-5 font-extrabold tracking-tight text-ink leading-[1.02]" style={{ fontSize: "clamp(40px, 7vw, 72px)" }}>
              {"Il pubblico è già lì.".split(" ").map((w, i) => (
                <span key={i} data-hero-word className="inline-block mr-3">{w}</span>
              ))}
              <br />
              {"Non perdere vendite".split(" ").map((w, i) => (
                <span key={i} data-hero-word className="inline-block mr-3">{w}</span>
              ))}
              <br />
              {"nei momenti di picco.".split(" ").map((w, i) => (
                <span key={i} data-hero-word className="inline-block mr-3 text-brand">{w}</span>
              ))}
            </h1>
            <p data-hero-sub className="mt-6 text-lg text-ink-soft max-w-xl leading-relaxed">
              Orlay Pay aiuta organizzatori, venue e operatori food &amp; beverage a rendere ordine, incasso e ritiro più fluidi: meno code, meno rinunce, più controllo operativo.
            </p>
            <div data-hero-cta className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#demo" className="pulse-cta inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-white hover:opacity-90 transition">
                Richiedi una demo <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#problema" className="text-sm font-semibold text-ink hover:text-brand transition">Scopri come funziona →</a>
            </div>
            <div className="mt-10 text-xs text-ink-soft">
              Food &amp; beverage · Hospitality · Aree VIP · Punti bar · Merchandising
            </div>
          </div>
          <div data-hero-mock className="relative">
            <div className="absolute -inset-8 bg-brand/5 rounded-[40px] blur-2xl -z-10" />
            <DashboardMockup variant="hero" />
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="border-y border-[var(--color-border)] bg-surface/60">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { v: "−42%", l: "tempo medio in coda" },
            { v: "+28%", l: "ordini completati nei picchi" },
            { v: "<2s", l: "checkout end-to-end" },
            { v: "100%", l: "visibilità per zona" },
          ].map((s, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-extrabold text-ink tabular-nums">{s.v}</div>
              <div className="mt-1 text-xs md:text-sm text-ink-soft">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEMA */}
      <section id="problema" className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="eyebrow reveal-x">Il problema</div>
            <h2 data-clip className="mt-4 font-bold text-ink leading-tight" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
              La vendita si perde prima del pagamento.
            </h2>
            <p className="reveal mt-6 text-lg text-ink-soft">
              Quando l'affluenza cresce, il punto di servizio diventa il collo di bottiglia: il pubblico aspetta, ordina meno o rinuncia. Lo staff gestisce confusione invece di servire. L'organizzatore vede i dati quando è troppo tardi.
            </p>
          </div>

          <div className="mt-16 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
            <div className="reveal rounded-2xl border-subtle bg-gradient-to-br from-white to-surface p-6 shadow-card relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-ink-soft font-semibold">Sabato · 22:14</div>
                  <div className="text-sm font-bold text-ink">Bar Central · coda stimata</div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" /> CRITICO
                </span>
              </div>
              <svg viewBox="0 0 400 220" className="w-full">
                <defs>
                  <linearGradient id="qg" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#29ABE2" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#29ABE2" stopOpacity="0" />
                  </linearGradient>
                  <path id="flow" d="M40 180 C 110 130, 180 200, 250 110 L 360 80" fill="none" />
                </defs>
                <path d="M40 180 C 110 130, 180 200, 250 110 L 360 80 L 360 200 L 40 200 Z" fill="url(#qg)" />
                <use href="#flow" stroke="#29ABE2" strokeWidth="2.5" fill="none" />
                {[40,110,180,250,320].map((x,i)=>(
                  <g key={i}>
                    <circle cx={x} cy={[180,150,170,120,90][i]} r="3.5" fill="#29ABE2" />
                    <text x={x} y="215" textAnchor="middle" fontSize="9" fill="#94A3B8">{["20:00","20:30","21:00","21:30","22:00"][i]}</text>
                  </g>
                ))}
                <circle r="5" fill="#EF4444"><animateMotion dur="3s" repeatCount="indefinite"><mpath href="#flow" /></animateMotion></circle>
              </svg>
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-[var(--color-border)]">
                <div><div className="text-[10px] text-ink-soft font-semibold">Tempo coda</div><div className="text-base font-bold text-ink">8 min</div></div>
                <div><div className="text-[10px] text-ink-soft font-semibold">Rinunce</div><div className="text-base font-bold text-red-500">−14%</div></div>
                <div><div className="text-[10px] text-ink-soft font-semibold">Domanda</div><div className="text-base font-bold text-ink">+38%</div></div>
              </div>
            </div>
            <div data-stagger className="grid sm:grid-cols-2 gap-5">
              {[
                { n: "01", t: "Code e doppia attesa", d: "Il fan perde tempo tra scelta, pagamento e ritiro." },
                { n: "02", t: "Staff sotto pressione", d: "Il banco rallenta quando deve ricostruire ordini, importi e prossime azioni." },
                { n: "03", t: "Dati frammentati", d: "A fine evento è difficile capire dove si è persa domanda." },
              ].map((c) => (
                <div key={c.n} data-stagger-item className="group relative rounded-2xl border-subtle bg-white p-7 shadow-card hover:-translate-y-1.5 hover:shadow-card-lg transition-all duration-300">
                  <span className="absolute left-0 top-6 bottom-6 w-[3px] rounded-full bg-brand opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="text-xs font-bold text-brand">{c.n}</div>
                  <h3 className="mt-3 text-lg font-bold text-ink">{c.t}</h3>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed">{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOLUZIONE */}
      <section id="soluzione" className="py-20 md:py-24 bg-surface">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-[1fr_1.1fr] gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <div className="eyebrow reveal-x">La soluzione</div>
            <h2 data-clip className="mt-4 font-bold text-ink leading-tight" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
              Una regia unica per trasformare il servizio in ricavo.
            </h2>
            <p className="reveal mt-6 text-lg text-ink-soft max-w-md">
              Orlay Pay rende più leggibile il percorso del fan, più veloce il lavoro dello staff e più chiaro il controllo dell'organizzatore. Il risultato è un evento più ordinato nei momenti critici.
            </p>
          </div>
          <div data-stagger className="grid sm:grid-cols-2 gap-5">
            {[
              { I: ArrowUpRight, t: "Più ordini completati", d: "Soprattutto nelle finestre di massima domanda." },
              { I: Zap, t: "Più velocità al banco", d: "Meno passaggi manuali, meno errori, meno improvvisazione." },
              { I: LayoutGrid, t: "Più controllo per zona", d: "Ordini, incassi, ritiri e performance leggibili per area." },
              { I: Sparkles, t: "Più valore post-evento", d: "Dati utili per decidere pricing, staffing e layout successivi." },
            ].map((c, i) => (
              <div key={i} data-stagger-item className="group rounded-2xl border-subtle bg-white p-7 shadow-card hover:bg-[rgba(41,171,226,0.04)] transition-colors">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-transform group-hover:rotate-6 group-hover:scale-110">
                  <c.I className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{c.t}</h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSOLE */}
      <section id="console" className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="eyebrow reveal-x flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Regia · Organizer console
            </div>
            <h2 data-clip className="mt-4 font-bold text-ink leading-tight" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
              Controllo live dell'evento.
            </h2>
            <p className="reveal mt-6 text-lg text-ink-soft">
              Monitora ordini, incassi, ritiri, punti di servizio e aree critiche da una sola vista operativa.
            </p>
            <p className="reveal mt-4 text-sm text-ink-soft">
              Capisci dove la domanda cresce, dove il servizio rallenta e cosa correggere durante l'evento.
            </p>
          </div>
          <div className="reveal">
            <DashboardMockup variant="console" animate />
          </div>
        </div>
      </section>

      {/* MAPPA */}
      <section id="mappa" className="py-20 md:py-24 bg-surface">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <div data-map-tilt className="reveal will-change-transform">
            <EventMap />
          </div>
          <div>
            <div className="eyebrow reveal-x">Mappa · Map, area, and routes</div>
            <h2 data-clip className="mt-4 font-bold text-ink leading-tight" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
              L'evento diventa più leggibile.
            </h2>
            <p className="reveal mt-6 text-lg text-ink-soft">
              Mappe, informazioni e percorsi aiutano il pubblico a capire dove andare e riducono domande ripetitive allo staff.
            </p>
            <p className="reveal mt-4 text-sm text-ink-soft">
              Utile per food court, bar, hospitality, VIP, merch e punti di ritiro dedicati.
            </p>
            <div className="reveal mt-7 flex gap-3">
              <button className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white">Zone attive</button>
              <button className="rounded-full border-subtle bg-white px-5 py-2.5 text-sm font-semibold text-brand border-2 border-[#29ABE2]">Percorso</button>
            </div>
          </div>
        </div>
      </section>

      {/* PER CHI È */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-6 md:px-10 text-center">
          <div className="eyebrow reveal-x inline-block">Per chi è</div>
          <h2 data-clip className="mt-4 font-bold text-ink leading-tight" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
            Pensato per eventi dove ogni minuto di coda costa ricavo.
          </h2>
          <p className="reveal mt-6 text-lg text-ink-soft max-w-2xl mx-auto">
            Orlay Pay è adatto a contesti con alta densità di pubblico, più punti di servizio e domanda concentrata in finestre brevi.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {["Festival", "Concerti", "Stadi e palazzetti", "Food Court", "Hospitality", "Aree VIP", "Merchandising", "Eventi Corporate"].map((c, i) => (
              <span key={c} data-chip className={`group cursor-default rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${i % 2 === 0 ? "bg-brand text-white" : "bg-white text-brand border-2 border-[#29ABE2]"} hover:!bg-brand hover:!text-white`}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ANALYTICS */}
      <section id="analytics" className="py-20 md:py-24 bg-surface">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-[1fr_1.1fr] gap-14 items-start">
          <div>
            <div className="eyebrow reveal-x">Analytics · Post-evento</div>
            <h2 data-clip className="mt-4 font-bold text-ink leading-tight" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
              Il valore non finisce a fine serata.
            </h2>
            <p className="reveal mt-6 text-lg text-ink-soft max-w-md">
              Leggi cosa converte, cosa rallenta e dove si perde domanda. Usa i dati per migliorare pricing, staffing, layout e offerta del prossimo evento.
            </p>
          </div>
          <div className="space-y-6">
            <div data-stagger className="grid sm:grid-cols-2 gap-5">
              {[
                { I: MapPin, t: "Performance per area", d: "Quali zone vendono e quali rallentano." },
                { I: Activity, t: "Picchi reali", d: "Quando la domanda cresce davvero." },
                { I: Package, t: "Mix prodotti", d: "Cosa viene scelto, cosa resta indietro." },
                { I: Lightbulb, t: "Decisioni migliori", d: "Meno percezioni, più evidenze operative." },
              ].map((c, i) => (
                <div key={i} data-stagger-item className="rounded-2xl border-subtle bg-white p-6 shadow-card">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <c.I className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink">{c.t}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft">{c.d}</p>
                </div>
              ))}
            </div>
            <div className="reveal rounded-2xl border-subtle bg-white p-6 shadow-card">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="text-xs text-ink-soft">21:15 · VIP Lounge</div>
                  <div className="text-base font-bold text-ink">Revenue rhythm</div>
                </div>
                <div className="text-sm font-bold text-red-500">▼ −8%</div>
              </div>
              <div className="flex items-end gap-2 h-32">
                {[40, 65, 50, 80, 95, 70, 88, 60, 75, 92, 68, 55].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-md bg-brand/80 transition-all duration-700" style={{ height: `${h}%`, animation: `growBar 1s ease-out ${i * 0.05}s both` }} />
                ))}
              </div>
              <style>{`@keyframes growBar { from { transform: scaleY(0); transform-origin: bottom; } to { transform: scaleY(1); } }`}</style>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + FORM */}
      <section id="demo" className="py-20 md:py-24 bg-[var(--color-navy)] text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="text-[12px] uppercase tracking-[0.15em] font-semibold text-brand reveal-x">Final · CTA</div>
            <h2 data-clip className="mt-4 font-bold leading-tight" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>
              Vuoi capire dove il tuo evento sta perdendo vendite?
            </h2>
            <p className="reveal mt-6 text-lg text-white/70 max-w-md">
              Prenota una demo: analizziamo insieme flussi, punti bar, aree critiche e opportunità di ricavo.
            </p>
          </div>
          <form className="reveal rounded-3xl bg-white text-ink p-7 md:p-9 shadow-card-lg" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nome" />
              <Field label="Cognome" />
              <Field label="Azienda / venue" />
              <Field label="Tipo di evento" as="select">
                <option>Festival</option><option>Concerto</option><option>Stadio</option>
                <option>Corporate</option><option>Hospitality</option>
              </Field>
              <Field label="Email" type="email" />
              <Field label="Telefono" type="tel" />
              <div className="sm:col-span-2">
                <Field label="Messaggio (opzionale)" as="textarea" />
              </div>
            </div>
            <button className="mt-6 w-full rounded-full bg-brand px-6 py-4 text-base font-semibold text-white hover:opacity-90 transition shadow-[0_10px_30px_-10px_rgba(41,171,226,0.6)]">
              Richiedi una demo
            </button>
            <p className="mt-4 flex items-start gap-2 text-xs text-ink-soft">
              <Lock className="h-3.5 w-3.5 mt-0.5 shrink-0" />
              Ti ricontattiamo solo per valutare il progetto Orlay Pay. Nessuno spam, nessuna cessione dati a terzi.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[var(--color-navy)] text-white/70 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2 lg:col-span-2">
            <img src={logo} alt="Orlay Pay" className="h-14 brightness-0 invert" />
            <p className="mt-5 text-sm max-w-md leading-relaxed">Continuità di vendita per eventi live ad alta affluenza. Una regia unica per ordine, incasso e ritiro: meno code, meno rinunce, più controllo.</p>
            <div className="mt-5 flex flex-wrap gap-2 text-[11px]">
              {["Festival","Stadi","Hospitality","VIP","Merch"].map(t => (
                <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-white/60">{t}</span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.15em] font-semibold text-white mb-4">Prodotto</div>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#soluzione" className="hover:text-white transition">Soluzione</a></li>
              <li><a href="#console" className="hover:text-white transition">Console</a></li>
              <li><a href="#mappa" className="hover:text-white transition">Mappa evento</a></li>
              <li><a href="#analytics" className="hover:text-white transition">Analytics</a></li>
            </ul>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.15em] font-semibold text-white mb-4">Azienda</div>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#problema" className="hover:text-white transition">Perché Orlay</a></li>
              <li><a href="#demo" className="hover:text-white transition">Richiedi demo</a></li>
              <li><a href="mailto:hello@orlaypay.com" className="hover:text-white transition">hello@orlaypay.com</a></li>
              <li><span className="text-white/40">Milano, Italia</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5">
          <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 text-xs text-white/50">
            © 2026 Orlay Pay. Tutti i diritti riservati.
          </div>
        </div>
      </footer>
    </div>
  );
}

function Field({ label, type = "text", as, children }: { label: string; type?: string; as?: "select" | "textarea"; children?: React.ReactNode }) {
  const cls = "w-full rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-ink placeholder-ink-soft transition focus:outline-none focus:border-brand focus:shadow-[0_0_0_4px_rgba(41,171,226,0.15)]";
  return (
    <label className="block">
      <span className="text-xs font-semibold text-ink-soft">{label}</span>
      <div className="mt-1.5">
        {as === "select" ? <select className={cls}>{children}</select>
          : as === "textarea" ? <textarea rows={3} className={cls} />
          : <input type={type} className={cls} />}
      </div>
    </label>
  );
}
