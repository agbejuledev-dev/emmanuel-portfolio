"use client";
import { useEffect, useRef } from "react";

// Pointer and touch effects, attached once with delegated listeners.
// Desktop (fine pointer): custom cursor, magnetic buttons, 3D tilt cards, hero shift.
// Touch: tap ripples and a gentle scroll tilt on cards.
// Everything is skipped when the visitor prefers reduced motion.

const TILT = ".card, .gcf-badge";
const MAGNET = ".btn";
const LINKISH = "a, button";
const PHOTO = ".media, .hero-img";

export default function Interactions() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(t, f, o);
      off.push(() => window.removeEventListener(t, f, o));
    };

    // tap / click ripple (all devices)
    on("pointerdown", (e) => {
      const el = (e.target as Element).closest<HTMLElement>(".btn, .card, .gcf-badge");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const s = document.createElement("span");
      s.className = "ripple";
      s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      el.appendChild(s);
      setTimeout(() => s.remove(), 700);
    });

    if (fine) {
      document.documentElement.classList.add("has-cursor");
      off.push(() => document.documentElement.classList.remove("has-cursor"));

      let mx = -100, my = -100, rx = -100, ry = -100, raf = 0;
      const loop = () => {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        if (dot.current) dot.current.style.transform = `translate3d(${mx}px,${my}px,0)`;
        if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      off.push(() => cancelAnimationFrame(raf));

      let tilted: HTMLElement | null = null;
      let magnet: HTMLElement | null = null;
      const hero = document.querySelector<HTMLElement>(".hero");
      const heroImg = document.querySelector<HTMLElement>(".hero-img");

      const resetTilt = () => {
        if (!tilted) return;
        tilted.style.transition = "transform .7s cubic-bezier(.16,1,.3,1), translate .45s cubic-bezier(.16,1,.3,1), border-color .35s, box-shadow .45s";
        tilted.style.setProperty("--rx", "0deg");
        tilted.style.setProperty("--ry", "0deg");
        tilted.classList.remove("tilting");
        tilted = null;
      };
      const resetMagnet = () => {
        if (!magnet) return;
        magnet.style.setProperty("--mx", "0px");
        magnet.style.setProperty("--my", "0px");
        magnet = null;
      };

      on("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        mx = e.clientX;
        my = e.clientY;
        const t = e.target as Element;
        document.body.classList.remove("cursor-out");

        // cursor states
        const c = ring.current;
        if (c) {
          c.classList.toggle("on-link", !!t.closest(LINKISH));
          c.classList.toggle("on-photo", !t.closest(LINKISH) && !!t.closest(PHOTO));
        }

        // 3D tilt with glare
        const card = t.closest<HTMLElement>(TILT);
        if (card !== tilted) resetTilt();
        if (card) {
          if (!tilted) {
            card.style.transition = "transform .15s ease-out, translate .45s cubic-bezier(.16,1,.3,1), border-color .35s, box-shadow .45s";
            card.classList.add("tilting");
            tilted = card;
          }
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--rx", `${(0.5 - py) * 10}deg`);
          card.style.setProperty("--ry", `${(px - 0.5) * 12}deg`);
          card.style.setProperty("--gx", `${px * 100}%`);
          card.style.setProperty("--gy", `${py * 100}%`);
        }

        // magnetic buttons
        const btn = t.closest<HTMLElement>(MAGNET);
        if (btn !== magnet) resetMagnet();
        if (btn) {
          magnet = btn;
          const r = btn.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          btn.style.setProperty("--mx", `${Math.max(-8, Math.min(8, dx * 0.25))}px`);
          btn.style.setProperty("--my", `${Math.max(-6, Math.min(6, dy * 0.3))}px`);
        }

        // hero portrait follows the pointer slightly
        if (hero && heroImg) {
          const r = hero.getBoundingClientRect();
          if (e.clientY < r.bottom) {
            heroImg.style.setProperty("--hx", `${((e.clientX / window.innerWidth) - 0.5) * -14}px`);
            heroImg.style.setProperty("--hy", `${((e.clientY - r.top) / r.height - 0.5) * -10}px`);
          }
        }
      }, { passive: true });

      const leave = () => {
        document.body.classList.add("cursor-out");
        resetTilt();
        resetMagnet();
      };
      document.documentElement.addEventListener("mouseleave", leave);
      off.push(() => document.documentElement.removeEventListener("mouseleave", leave));
      // after a scroll the element under a still pointer changes, so drop hover states
      on("scroll", () => { ring.current?.classList.remove("on-link", "on-photo"); resetTilt(); resetMagnet(); }, { passive: true });
      on("mousedown", () => ring.current?.classList.add("pressed"));
      on("mouseup", () => ring.current?.classList.remove("pressed"));
    } else {
      // touch: cards tilt gently with scroll and settle flat at the centre of the screen
      let raf = 0;
      const update = () => {
        raf = 0;
        const vh = window.innerHeight;
        document.querySelectorAll<HTMLElement>(TILT).forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2)));
          el.style.rotate = `x ${(p * 9).toFixed(2)}deg`;
        });
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
      on("scroll", onScroll, { passive: true });
      on("resize", onScroll);
      update();
      off.push(() => cancelAnimationFrame(raf));
    }

    return () => off.forEach((f) => f());
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} aria-hidden="true" />
    </>
  );
}
