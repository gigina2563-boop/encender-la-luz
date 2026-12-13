import React, { useMemo, useState } from "react";
import { MagnifyingGlass, MapPin } from "@phosphor-icons/react";
import { useLocale } from "@/i18n/LocaleContext";

interface CitySpot {
  label: string;
  lat: number;
  lng: number;
  xPct: number;
  yPct: number;
}

const REGIONAL_SPOTS: CitySpot[] = [
  { label: "Austin, TX, USA", lat: 30.2672, lng: -97.7431, xPct: 22, yPct: 44 },
  { label: "Chicago, IL, USA", lat: 41.8781, lng: -87.6298, xPct: 26, yPct: 36 },
  { label: "New York, NY, USA", lat: 40.7128, lng: -74.006, xPct: 30, yPct: 37 },
  { label: "London, UK", lat: 51.5072, lng: -0.1276, xPct: 48, yPct: 30 },
  { label: "Dubai, DIFC, UAE", lat: 25.2114, lng: 55.2809, xPct: 63, yPct: 48 },
  { label: "Riyadh, Saudi Arabia", lat: 24.7136, lng: 46.6753, xPct: 60, yPct: 49 },
  { label: "Singapore", lat: 1.3521, lng: 103.8198, xPct: 77, yPct: 62 },
  { label: "Minato-ku, Tokyo, Japan", lat: 35.6684, lng: 139.7495, xPct: 86, yPct: 40 },
  { label: "Osaka, Japan", lat: 34.6937, lng: 135.5023, xPct: 84, yPct: 42 },
  { label: "Seoul, South Korea", lat: 37.5665, lng: 126.978, xPct: 82, yPct: 38 },
  { label: "São Paulo, Brazil", lat: -23.5505, lng: -46.6333, xPct: 36, yPct: 76 },
  { label: "Madrid, Spain", lat: 40.4168, lng: -3.7038, xPct: 47, yPct: 38 },
];

export function LocationPicker({
  value,
  onChange,
  onCoordsChange,
  id = "location-input",
}: {
  value: string;
  onChange: (nextLocation: string) => void;
  onCoordsChange?: (lat: string, lng: string) => void;
  id?: string;
}) {
  const { t } = useLocale();
  const [mapOpen, setMapOpen] = useState(false);
  const [pin, setPin] = useState<{ xPct: number; yPct: number; lat: number; lng: number }>({
    xPct: 22,
    yPct: 44,
    lat: 30.2672,
    lng: -97.7431,
  });

  const matchingSpots = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return REGIONAL_SPOTS.slice(0, 6);
    const filtered = REGIONAL_SPOTS.filter((s) =>
      s.label.toLowerCase().includes(q)
    );
    return filtered.length > 0 ? filtered.slice(0, 6) : REGIONAL_SPOTS.slice(0, 4);
  }, [value]);

  const selectSpot = (spot: CitySpot) => {
    onChange(spot.label);
    setPin({ xPct: spot.xPct, yPct: spot.yPct, lat: spot.lat, lng: spot.lng });
    onCoordsChange?.(spot.lat.toFixed(4), spot.lng.toFixed(4));
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
    const lng = Number((((xPct / 100) * 360) - 180).toFixed(4));
    const lat = Number((90 - (yPct / 100) * 180).toFixed(4));
    setPin({ xPct, yPct, lat, lng });
    onCoordsChange?.(lat.toFixed(4), lng.toFixed(4));
    // Find nearest named hub within 9% distance or write coordinate label
    let nearest: CitySpot | null = null;
    let bestDist = Infinity;
    for (const spot of REGIONAL_SPOTS) {
      const dist = Math.hypot(spot.xPct - xPct, spot.yPct - yPct);
      if (dist < bestDist) {
        bestDist = dist;
        nearest = spot;
      }
    }
    if (nearest && bestDist < 10) {
      onChange(nearest.label);
    } else {
      onChange(`Pinned location (${lat.toFixed(2)}, ${lng.toFixed(2)})`);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <MagnifyingGlass
            size={16}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#475569]"
          />
          <input
            id={id}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={t.locationSearchPlaceholder}
            className="w-full rounded-[8px] border border-[#CBD5E1] bg-white py-2.5 pr-3 pl-9 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => setMapOpen((prev) => !prev)}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-[8px] border px-3 py-2 text-xs font-semibold transition-colors ${
            mapOpen
              ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
              : "border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#0F172A]"
          }`}
        >
          <MapPin size={15} weight="bold" />
          <span className="hidden sm:inline">{t.locationMapSelectLabel}</span>
        </button>
      </div>

      {/* Quick search suggestions */}
      <div className="flex flex-wrap gap-1.5">
        {matchingSpots.map((spot) => (
          <button
            key={spot.label}
            type="button"
            onClick={() => selectSpot(spot)}
            className="rounded-[6px] border border-[#E2E8F0] bg-[#F8F9FA] px-2.5 py-1 text-xs font-medium text-[#334155] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
          >
            {spot.label}
          </button>
        ))}
      </div>

      {/* Interactive coordinate grid map */}
      {mapOpen && (
        <div className="overflow-hidden rounded-[8px] border border-[#CBD5E1] bg-[#F8F9FA]">
          <div
            onClick={handleMapClick}
            role="button"
            tabIndex={0}
            aria-label={t.locationMapSelectLabel}
            onKeyDown={(e) => {
              if (e.key === "Enter") selectSpot(REGIONAL_SPOTS[0]);
            }}
            className="relative h-44 w-full cursor-crosshair select-none bg-[#F1F5F9]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          >
            {/* Subtle stylized continent silhouettes for spatial context */}
            <svg
              viewBox="0 0 100 50"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
            >
              <path
                d="M12,12 L34,11 L32,26 L21,29 L14,22 Z"
                fill="#CBD5E1"
              />
              <path
                d="M27,29 L39,31 L36,44 L29,42 Z"
                fill="#CBD5E1"
              />
              <path
                d="M44,10 L62,10 L65,24 L45,25 Z"
                fill="#CBD5E1"
              />
              <path
                d="M46,26 L58,26 L56,42 L47,39 Z"
                fill="#CBD5E1"
              />
              <path
                d="M62,11 L90,12 L88,28 L66,29 Z"
                fill="#CBD5E1"
              />
              <path
                d="M78,34 L90,34 L88,43 L79,42 Z"
                fill="#CBD5E1"
              />
            </svg>

            {/* Regional office markers */}
            {REGIONAL_SPOTS.map((spot) => (
              <button
                key={spot.label}
                type="button"
                title={spot.label}
                onClick={(e) => {
                  e.stopPropagation();
                  selectSpot(spot);
                }}
                style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#475569] p-1 transition-transform hover:scale-125 hover:bg-[#1D4ED8]"
              />
            ))}

            {/* Active selected pin */}
            <div
              style={{ left: `${pin.xPct}%`, top: `${pin.yPct}%` }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-full text-[#1D4ED8]"
            >
              <MapPin size={24} weight="fill" />
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-white px-3 py-1.5 font-mono text-[11px] text-[#475569]">
            <span>{t.locationSelectedCoords}</span>
            <span>
              {pin.lat.toFixed(4)}, {pin.lng.toFixed(4)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
