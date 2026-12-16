import React from "react";
import Image from "next/image";

interface SaifWordmarkProps {
  className?: string;
  color?: string;
  aliColor?: string;
  accentOpacity?: number;
}

/**
 * Geometric faceted block wordmark ("SAIF ali") rendered with single unified paths
 * per letter to avoid subpixel seams while preserving chamfered brick facets.
 */
export function SaifWordmark({
  className = "w-full h-auto",
  color = "currentColor",
  aliColor,
  accentOpacity = 0.72,
}: SaifWordmarkProps) {
  const subtitleFill = aliColor ?? color;

  return (
    <svg
      viewBox="0 0 564 258"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      className={className}
      aria-hidden="true"
    >
      {/* Capital 'S': chamfered geometric brick block */}
      <g>
        <path
          d="M52 70H148V114H56V140H148V208L104 252H8V208H100V182H8V114L52 70Z"
          fill={color}
        />
        <polygon points="8,70 52,70 8,114" fill={color} fillOpacity={accentOpacity} />
        <polygon points="104,252 148,252 148,208" fill={color} fillOpacity={accentOpacity} />
      </g>

      {/* Capital 'A': chamfered architectural arch + crossbar */}
      <g>
        <path
          d="M218 70H316V252H266V194H216V252H166V122L218 70ZM216 112V152H266V112H216Z"
          fill={color}
        />
        <polygon points="166,70 218,70 166,122" fill={color} fillOpacity={accentOpacity} />
      </g>

      {/* Capital 'I': chamfered pillar */}
      <g>
        <polygon points="336,116 382,70 388,70 388,252 336,252" fill={color} />
        <polygon points="336,70 382,70 336,116" fill={color} fillOpacity={accentOpacity} />
      </g>

      {/* Capital 'F': chamfered vertical stem + top & middle arms */}
      <g>
        <path
          d="M456 70H552V114H460V146H534V188H460V252H408V118L456 70Z"
          fill={color}
        />
        <polygon points="408,70 456,70 408,118" fill={color} fillOpacity={accentOpacity} />
      </g>

      {/* 'ali' tucked neatly at top-right above 'F' */}
      <text
        x="552"
        y="50"
        textAnchor="end"
        fill={subtitleFill}
        fontSize="48"
        fontWeight="400"
        letterSpacing="-0.02em"
        style={{ fontFamily: "var(--font-headline), sans-serif" }}
      >
        ali
      </text>
    </svg>
  );
}

interface BrandBadgeProps {
  size?: number;
  className?: string;
}

/**
 * High-resolution circular brand emblem using Saif Ali's crisp brand mark.
 */
export function BrandBadge({ size = 56, className = "" }: BrandBadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-white border border-gray-200/90 shadow-[0_4px_14px_rgba(0,0,0,0.06)] overflow-hidden ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/images/brand-logo.png"
        alt="Saif Ali Logo"
        width={size}
        height={size}
        className="w-[68%] h-[68%] object-contain"
        priority
      />
    </span>
  );
}
