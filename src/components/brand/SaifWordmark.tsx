import React from "react";
import Image from "next/image";

interface SaifWordmarkProps {
  className?: string;
  color?: string;
  aliColor?: string;
  accentOpacity?: number;
}

/**
 * Geometric faceted block wordmark ("saif ali") preserving the exact visual
 * weight, 45-degree chamfered brick facets, and top-right subtitle lockup.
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
      viewBox="0 0 580 266"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Letter 's': uniform geometric block bars with 45-deg chamfered corners */}
      <g>
        <polygon points="8,134 46,96 156,96 156,134" fill={color} />
        <polygon points="8,96 46,96 8,134" fill={color} fillOpacity={accentOpacity} />
        <rect x="8" y="134" width="50" height="62" fill={color} />
        <rect x="58" y="159" width="98" height="37" fill={color} />
        <rect x="106" y="196" width="50" height="26" fill={color} />
        <polygon points="8,222 156,222 118,260 8,260" fill={color} />
        <polygon points="118,260 156,260 156,222" fill={color} fillOpacity={accentOpacity} />
      </g>

      {/* Letter 'a': right stem + chamfered top arm + open rectangular bowl */}
      <g>
        <rect x="276" y="96" width="52" height="164" fill={color} />
        <polygon points="180,136 220,96 276,96 276,136" fill={color} />
        <polygon points="180,96 220,96 180,136" fill={color} fillOpacity={accentOpacity} />
        <path
          d="M176 196L208 164H276V194H226V226H276V260H176V196Z"
          fill={color}
        />
      </g>

      {/* Letter 'i': square block dot + 45-deg beveled vertical stem */}
      <g>
        <rect x="348" y="28" width="52" height="52" fill={color} />
        <polygon points="400,96 400,260 348,260 348,148" fill={color} />
      </g>

      {/* Letter 'f': tall chamfered stem + top arm + crossbar */}
      <g>
        <polygon points="426,104 474,56 478,56 478,260 426,260" fill={color} />
        <polygon points="426,56 474,56 426,104" fill={color} fillOpacity={accentOpacity} />
        <rect x="478" y="56" width="90" height="42" fill={color} />
        <rect x="418" y="142" width="122" height="40" fill={color} />
      </g>

      {/* 'ali' label tucked neatly in top-right position above 'f' */}
      <text
        x="568"
        y="42"
        textAnchor="end"
        fill={subtitleFill}
        fontSize="50"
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
 * High-resolution circular brand emblem using Saif Ali's crisp vector-sharpened logo.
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
