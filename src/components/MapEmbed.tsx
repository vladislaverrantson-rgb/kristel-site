"use client";

import { useEffect, useRef } from "react";

export default function MapEmbed({ fallbackHref }: { fallbackHref: string }) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Подключаем Leaflet CSS и JS динамически
    if (!document.querySelector('link[href*="leaflet"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }
    if (!(window as any).L) {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = () => initMap();
      document.head.appendChild(script);
    } else {
      initMap();
    }

    function initMap() {
      const L = (window as any).L;
      if (!L || !mapRef.current) return;

      const map = L.map(mapRef.current, {
        scrollWheelZoom: false,
      }).setView([55.01836, 82.9419622], 16);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
      }).addTo(map);

      L.marker([55.01836, 82.9419622])
        .addTo(map)
        .bindPopup("<b>Kristel</b><br>Кирова, 25, 2 этаж")
        .openPopup();
    }

    return () => {
      if ((window as any).L && mapRef.current) {
        // mapa будет удалена с компонентом
      }
    };
  }, []);

  return (
    <div className="visit-map" ref={mapRef}>
      <a className="visit-map-link" href={fallbackHref} target="_blank" rel="noreferrer" aria-label="Открыть карту в 2ГИС">
        Открыть в 2ГИС ↗
      </a>
      <p className="visit-map-address">Новосибирск, ул. Кирова, 25, ТЦ «Галерея №1», 2 этаж</p>
    </div>
  );
}
