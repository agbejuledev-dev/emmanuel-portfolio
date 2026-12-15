"use client";
import { useEffect, useRef, useState } from "react";

const links = [
  { id: "story", label: "Story" },
  { id: "consulting", label: "Consulting" },
  { id: "leadership", label: "Leadership" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const openRef = useRef(open);
  openRef.current = open;

  // solid background after leaving the top; hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      // active section: the last one whose top has passed the upper third of the viewport
      const line = window.innerHeight * 0.35;
      let cur = "";
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) cur = els[els.length - 1]?.id ?? cur;
      setActive(cur);
      setScrolled(y > 40);
      if (!openRef.current) {
        if (y > last + 6 && y > 160) setHidden(true);
        else if (y < last - 6 || y <= 160) setHidden(false);
      }
      last = y;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  // mobile menu: lock scroll, close on Escape or when resizing to desktop
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 821px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""} ${hidden ? "hide" : ""} ${open ? "open" : ""}`}>
      <a className="nav-logo" href="#top" onClick={() => setOpen(false)} aria-label="Emmanuel Fadeyi, back to top">
        <span>EF</span>
        <em>Emmanuel Fadeyi</em>
      </a>
      <nav id="nav-links" className="nav-links" aria-label="Main">
        {links.map((l, i) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={active === l.id ? "active" : ""}
            aria-current={active === l.id ? "true" : undefined}
            style={{ ["--i" as string]: i }}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
