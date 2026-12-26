"use client";

import { useEffect, useRef } from "react";

const W = 560;
const H = 440;

// p5.brush keeps one global WebGL context, so paint once and reuse the canvas
let painting: Promise<HTMLCanvasElement> | undefined;

async function paint() {
  const brush = await import("p5.brush/standalone");
  const canvas: HTMLCanvasElement = brush.createCanvas(W, H, {
    pixelDensity: Math.min(window.devicePixelRatio, 2),
  });
  brush.seed(24);
  brush.noiseSeed(24);
  brush.scaleBrushes(2.2);
  // Match the page background so the canvas has no visible edge
  brush.clear(getComputedStyle(document.documentElement).getPropertyValue("--color-paper").trim());
  brush.push();
  brush.translate(-W / 2, -H / 2);

  // Watercolour washes behind the plot
  brush.noStroke();
  brush.fillBleed(0.18, "out");
  brush.fill("#1d4ed8", 55);
  brush.circle(360, 190, 120);
  brush.fill("#d98e04", 75);
  brush.circle(190, 280, 92);
  brush.noFill();

  // Axes
  brush.set("2B", "#182320", 1);
  brush.line(60, 40, 60, 385);
  brush.line(60, 385, 525, 385);

  // Observed points scattered around a fitted curve
  const fit = [[75, 340], [150, 300], [220, 285], [290, 220], [360, 205]];
  const points = [[88, 352], [112, 305], [138, 318], [168, 272], [196, 310], [228, 262], [252, 280], [276, 212], [304, 238], [332, 180], [356, 228]];
  brush.set("pen", "#182320", 1);
  points.forEach(([x, y]) => brush.circle(x, y, 4));
  brush.set("cpencil", "#182320", 1.6);
  brush.spline(fit, 0.5);

  // Forecast continues past the last observation
  brush.set("2B", "#1d4ed8", 1.6);
  [[[372, 198], [396, 180]], [[410, 168], [434, 150]], [[448, 138], [474, 122]], [[488, 114], [515, 96]]]
    .forEach(([[x1, y1], [x2, y2]]) => brush.line(x1, y1, x2, y2));

  brush.pop();
  brush.render();
  canvas.style.width = "100%";
  canvas.style.height = "auto";
  return canvas;
}

export default function HeroArt({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    painting ??= paint();
    painting
      .then((canvas) => active && host.current?.appendChild(canvas))
      // Decorative only: the page works without WebGL2
      .catch((err) => console.warn("Sketch unavailable:", err));
    return () => {
      active = false;
    };
  }, []);

  return <div ref={host} aria-hidden="true" className={className} style={{ aspectRatio: `${W} / ${H}` }} />;
}
