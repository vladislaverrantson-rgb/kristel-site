"use client";

import { useState } from "react";

export default function MapEmbed({ src, title, fallbackHref }: { src: string; title: string; fallbackHref: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <a className="visit-map-link" href={fallbackHref} target="_blank" rel="noreferrer" aria-label="Открыть карту в 2ГИС">
        Открыть карту в 2ГИС ↗
      </a>
    );
  }

  return <iframe src={src} title={title} allowFullScreen onError={() => setFailed(true)} />;
}
