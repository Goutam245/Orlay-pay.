import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const dot = dotRef.current!;
    let x = 0, y = 0, tx = 0, ty = 0;
    let scale = 1, tScale = 1;
    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      tScale = t.closest("a,button,[data-cursor]") ? 4 : 1;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    let raf = 0;
    const loop = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18; scale += (tScale - scale) * 0.18;
      dot.style.transform = `translate(${x - 5}px, ${y - 5}px) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseover", onOver); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={dotRef} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[9999] h-[10px] w-[10px] rounded-full hidden md:block" style={{ background: "#29ABE2", mixBlendMode: "difference" }} />
  );
}
