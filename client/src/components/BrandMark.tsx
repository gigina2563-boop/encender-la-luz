import React from "react";

export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-[6px] bg-[#1D4ED8]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        viewBox="0 0 18 18"
        fill="none"
      >
        <rect x="1" y="1" width="7" height="7" fill="#FFFFFF" />
        <rect x="10" y="1" width="7" height="3" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="10" y="6" width="7" height="11" fill="#FFFFFF" />
        <rect x="1" y="10" width="7" height="7" fill="#FFFFFF" fillOpacity="0.6" />
      </svg>
    </span>
  );
}
