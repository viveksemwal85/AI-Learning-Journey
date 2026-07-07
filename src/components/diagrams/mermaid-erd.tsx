"use client";

import { useEffect, useId, useRef, useState } from "react";
import mermaid from "mermaid";

interface MermaidErdProps {
  chart: string;
  title?: string;
}

export function MermaidErd({ chart, title = "Entity relationship diagram" }: MermaidErdProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reactId = useId().replace(/:/g, "");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    mermaid.initialize({
      startOnLoad: false,
      theme: "neutral",
      securityLevel: "loose",
      er: {
        useMaxWidth: true,
      },
    });

    async function renderChart() {
      if (!containerRef.current) return;

      try {
        const { svg } = await mermaid.render(`peoplesoft-erd-${reactId}`, chart);
        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to render diagram");
        }
      }
    }

    renderChart();

    return () => {
      cancelled = true;
    };
  }, [chart, reactId]);

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        Could not render diagram: {error}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-4 [&_svg]:mx-auto [&_svg]:max-w-full"
      role="img"
      aria-label={title}
    />
  );
}
