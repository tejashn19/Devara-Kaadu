import { SVGProps } from "react";

export function Logo({
  size = 24,
  className = "",
  ...props
}: SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id="grove-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.85" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="sun-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F9A825" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F9A825" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      {/* Sacred Sun/Aura */}
      <circle cx="50" cy="45" r="45" fill="url(#sun-grad)" />
      {/* Canopy */}
      <path
        d="M50 15 C 20 15, 5 40, 25 55 C 5 65, 20 85, 45 80 L 55 80 C 80 85, 95 65, 75 55 C 95 40, 80 15, 50 15 Z"
        fill="url(#grove-grad)"
      />
      {/* Trunk */}
      <path
        d="M 45 80 Q 45 92 38 98 L 62 98 Q 55 92 55 80 Z"
        fill="currentColor"
        opacity="0.95"
      />
      {/* Leaves Details */}
      <circle cx="35" cy="35" r="4" fill="#ffffff" opacity="0.3" />
      <circle cx="65" cy="45" r="4.5" fill="#ffffff" opacity="0.3" />
      <circle cx="45" cy="55" r="3" fill="#ffffff" opacity="0.3" />
      <circle cx="70" cy="30" r="2.5" fill="#ffffff" opacity="0.3" />
      <circle cx="25" cy="45" r="3" fill="#ffffff" opacity="0.3" />
    </svg>
  );
}
