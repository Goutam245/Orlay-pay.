import { useEffect, useRef, useState } from "react";
import logo from "@/assets/orlay-logo.png";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#problema", label: "Problema" },
  { href: "#soluzione", label: "Soluzione" },
  { href: "#console", label: "Console" },
  { href: "#mappa", label: "Mappa" },
  { href: "#analytics", label: "Analytics" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = btnRef.current; if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.25}px)`;
    };
    const onLeave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => { el.removeEventListener("mousemove", onMove); el.removeEventListener("mouseleave", onLeave); };
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/85 backdrop-blur-xl shadow-[0_1px_0_rgba(15,23,42,0.06)] h-[76px]" : "bg-white/40 backdrop-blur-md h-[92px]"}`}>
        <div className={`mx-auto max-w-7xl px-6 md:px-10 h-full flex items-center justify-between transition-all duration-300`}>
          <a href="#top" className="flex items-center group" aria-label="Orlay Pay">
            <img src={logo} alt="Orlay Pay" className={`w-auto transition-all duration-300 group-hover:scale-[1.03] ${scrolled ? "h-12" : "h-14 md:h-16"}`} />
          </a>
          <nav className="hidden md:flex items-center gap-9">
            {links.map(l => (
              <a key={l.href} href={l.href} className="relative text-sm font-medium text-ink-soft hover:text-ink transition-colors group">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-brand transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <a ref={btnRef} href="#demo" className="hidden md:inline-flex magnetic items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition">
            Richiedi una demo
          </a>
          <button className="md:hidden p-2" aria-label="Menu" onClick={() => setOpen(true)}>
            <Menu className="h-6 w-6 text-ink" />
          </button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-[60] bg-white animate-fade-in md:hidden">
          <div className="flex items-center justify-between h-20 px-6">
            <img src={logo} alt="Orlay Pay" className="h-12" />
            <button onClick={() => setOpen(false)} aria-label="Chiudi"><X className="h-6 w-6" /></button>
          </div>
          <nav className="flex flex-col gap-6 px-6 mt-8">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-2xl font-semibold text-ink">{l.label}</a>
            ))}
            <a href="#demo" onClick={() => setOpen(false)} className="mt-4 inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-base font-semibold text-white">Richiedi una demo</a>
          </nav>
        </div>
      )}
    </>
  );
}
