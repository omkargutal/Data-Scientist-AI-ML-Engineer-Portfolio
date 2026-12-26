"use client";

import { useEffect, useRef } from "react";
import rough from "roughjs";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** "box" draws an outline, "underline" a single stroke below the content */
  shape?: "box" | "underline";
  fill?: string;
  stroke?: string;
};

export default function RoughBox({ children, className = "", shape = "box", fill, stroke = "var(--color-ink)" }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = host.current!;
    const canvas = svg.current!;
    const draw = () => {
      const { offsetWidth: w, offsetHeight: h } = el;
      const rc = rough.svg(canvas);
      // A fixed seed keeps the same hand-drawn line across redraws
      const options = { seed: 7, roughness: 1.2, stroke, strokeWidth: 1.5 };
      canvas.replaceChildren(
        shape === "underline"
          ? rc.line(2, h - 2, w - 2, h - 3, { ...options, strokeWidth: 2.5 })
          : rc.rectangle(2, 2, w - 4, h - 4, { ...options, fill, fillStyle: "solid" })
      );
    };
    const observer = new ResizeObserver(draw);
    observer.observe(el);
    return () => observer.disconnect();
  }, [shape, fill, stroke]);

  return (
    <div ref={host} className={`relative isolate ${className}`}>
      <svg ref={svg} aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full overflow-visible pointer-events-none" />
      {children}
    </div>
  );
}
