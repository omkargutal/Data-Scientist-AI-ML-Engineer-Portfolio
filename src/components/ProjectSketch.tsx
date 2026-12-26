"use client";

import { useEffect, useRef } from "react";
import rough from "roughjs";
import type { RoughSVG } from "roughjs/bin/svg";

const INK = "#182320";
const ACCENT = "#1d4ed8";
const base = { seed: 11, roughness: 1.4, stroke: INK, strokeWidth: 1.6 };
const dot = { ...base, fill: ACCENT, fillStyle: "solid" };

// Illustrations of each kind of work. They carry no data.
const drawings: Record<string, (rc: RoughSVG) => SVGGElement[]> = {
  LineChart: (rc) => [
    rc.linearPath([[30, 20], [30, 170], [290, 170]], base),
    rc.curve([[35, 140], [75, 110], [110, 128], [150, 80], [190, 96]], base),
    rc.curve([[190, 96], [225, 60], [285, 42]], { ...base, stroke: ACCENT, strokeLineDash: [8, 6] }),
  ],
  Network: (rc) =>
    [[80, 70], [105, 95], [65, 105], [205, 55], [235, 75], [215, 90], [160, 135], [185, 150], [140, 155]]
      .map(([x, y]) => rc.circle(x, y, 18, dot))
      .concat([rc.circle(84, 90, 90, base), rc.circle(218, 74, 84, base), rc.circle(162, 146, 76, base)]),
  BrainCircuit: (rc) => {
    const layers = [[[50, 55], [50, 135]], [[160, 35], [160, 95], [160, 155]], [[270, 95]]];
    const edges = layers.slice(1).flatMap((layer, i) =>
      layer.flatMap(([x, y]) => layers[i].map(([px, py]) => rc.line(px, py, x, y, base)))
    );
    return edges.concat(layers.flat().map(([x, y]) => rc.circle(x, y, 26, dot)));
  },
  Activity: (rc) =>
    [18, 34, 66, 104, 58, 130, 84, 46, 112, 72, 38, 24].map((h, i) =>
      rc.rectangle(34 + i * 21, 95 - h / 2, 10, h, { ...base, fill: ACCENT, hachureGap: 4 })
    ),
  Code2: (rc) => [
    rc.linearPath([[105, 50], [55, 95], [105, 140]], base),
    rc.linearPath([[215, 50], [265, 95], [215, 140]], base),
    rc.line(180, 40, 140, 150, { ...base, stroke: ACCENT }),
  ],
};

export default function ProjectSketch({ name, className = "" }: { name: string; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current!;
    svg.replaceChildren(...(drawings[name] ?? drawings.Code2)(rough.svg(svg)));
  }, [name]);

  return <svg ref={ref} viewBox="0 0 320 190" aria-hidden="true" className={className} />;
}
