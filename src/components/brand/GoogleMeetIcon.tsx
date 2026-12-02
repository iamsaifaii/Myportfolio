"use client";

import { Video } from "lucide-react";

interface GoogleMeetIconProps {
  isActive?: boolean;
}

/**
 * Video call icon: crisp monochrome camera at rest that reveals the
 * full-color Google Meet mark (blue, red, yellow, green) on hover or active click.
 */
export function GoogleMeetIcon({ isActive = false }: GoogleMeetIconProps) {
  return (
    <span className="relative inline-flex items-center justify-center w-[22px] h-[22px]">
      {/* Monochrome resting state */}
      <Video
        size={20}
        strokeWidth={2.2}
        className={`absolute transition-all duration-200 ${
          isActive
            ? "opacity-0 scale-90"
            : "opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-90"
        }`}
        aria-hidden="true"
      />

      {/* Full-color Google Meet camera mark on hover / active */}
      <svg
        viewBox="0 0 24 24"
        className={`w-[22px] h-[22px] transition-all duration-200 ${
          isActive
            ? "opacity-100 scale-110"
            : "opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-110"
        }`}
        aria-hidden="true"
      >
        {/* Top-left red corner triangle */}
        <path d="M2 8.5L6.5 4H7.5V8.5H2Z" fill="#EA4335" />
        {/* Top-center yellow bar */}
        <path d="M7.5 4H14.5C15.6 4 16.5 4.9 16.5 6V8.5H7.5V4Z" fill="#FFBA00" />
        {/* Left blue side */}
        <path d="M2 8.5H7.5V15.5H2V8.5Z" fill="#2684FC" />
        {/* Bottom-left dark blue corner */}
        <path d="M2 15.5H7.5V20H4C2.9 20 2 19.1 2 18V15.5Z" fill="#0066DA" />
        {/* Center & bottom green body */}
        <path d="M7.5 8.5H16.5V18C16.5 19.1 15.6 20 14.5 20H7.5V8.5Z" fill="#00AC47" />
        {/* Right-side dark green fold */}
        <path d="M16.5 10L20.8 6.4C21.4 5.9 22 6.3 22 7.1V16.9C22 17.7 21.4 18.1 20.8 17.6L16.5 14V10Z" fill="#00832D" />
        {/* Bright green diagonal highlight on camera cone */}
        <path d="M16.5 10L22 7.1V12L16.5 14V10Z" fill="#00AC47" />
      </svg>
    </span>
  );
}
