"use client";
import { useEffect, useRef, useState, ReactNode, Children, isValidElement, cloneElement, CSSProperties, ReactElement } from "react";

type Variant = "up" | "left" | "right" | "fade" | "mask" | "mask-rev";

export default function Reveal({
  children,
  className = "",
  variant = "up",
  delay = 0,
  stagger = false,
}: {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  delay?: number;
  stagger?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const small = window.matchMedia("(max-width: 820px)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: small ? 0.05 : 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const kids = stagger
    ? Children.map(children, (c, i) => {
        if (!isValidElement(c)) return c;
        const el = c as ReactElement<{ style?: CSSProperties }>;
        return cloneElement(el, { style: { ...(el.props.style ?? {}), ["--i" as string]: i } });
      })
    : children;

  return (
    <div
      ref={ref}
      className={`reveal ${variant} ${stagger ? "stagger" : ""} ${on ? "in" : ""} ${className}`}
      style={delay ? ({ ["--d" as string]: `${delay}ms` } as CSSProperties) : undefined}
    >
      {kids}
    </div>
  );
}
