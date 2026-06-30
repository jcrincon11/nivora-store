"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let raf: number;
    let hovering = false;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const onEnter = () => { hovering = true; };
    const onLeave = () => { hovering = false; };

    const addHoverListeners = () => {
      document.querySelectorAll("a,button,[data-cursor]").forEach(el => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);

      if (dot.current) {
        dot.current.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
      }
      if (ring.current) {
        const size = hovering ? 56 : 36;
        ring.current.style.width = size + "px";
        ring.current.style.height = size + "px";
        ring.current.style.transform = `translate(${rx - size / 2}px, ${ry - size / 2}px)`;
        ring.current.style.borderColor = hovering ? "rgba(0,210,255,0.8)" : "rgba(0,0,0,0.5)";
        ring.current.style.mixBlendMode = hovering ? "difference" : "normal";
      }
      raf = requestAnimationFrame(animate);
    };

    // Only enable on desktop
    if (window.matchMedia("(pointer:fine)").matches) {
      document.documentElement.style.cursor = "none";
      window.addEventListener("mousemove", onMove);
      addHoverListeners();
      // Re-add on navigation
      const observer = new MutationObserver(addHoverListeners);
      observer.observe(document.body, { childList: true, subtree: true });
      raf = requestAnimationFrame(animate);
      return () => {
        document.documentElement.style.cursor = "";
        window.removeEventListener("mousemove", onMove);
        cancelAnimationFrame(raf);
        observer.disconnect();
      };
    }
  }, []);

  return (
    <>
      {/* Dot */}
      <div ref={dot} className="fixed top-0 left-0 z-[9999] pointer-events-none w-1.5 h-1.5 rounded-full bg-black"
        style={{ willChange: "transform" }} />
      {/* Ring */}
      <div ref={ring} className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full border border-black transition-[width,height,border-color] duration-200"
        style={{ willChange: "transform", width: 36, height: 36 }} />
    </>
  );
}
