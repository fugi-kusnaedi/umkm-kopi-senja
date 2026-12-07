import { cn } from "@/lib/utils";

export function CoffeeCup({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <defs>
        <linearGradient
          id="cup-body"
          x1="70"
          y1="92"
          x2="180"
          y2="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFF8EC" />
          <stop offset="1" stopColor="#EFCF9F" />
        </linearGradient>
        <linearGradient
          id="coffee-liquid"
          x1="72"
          y1="86"
          x2="170"
          y2="110"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7A4425" />
          <stop offset="1" stopColor="#3B2114" />
        </linearGradient>
        <radialGradient
          id="cup-shadow"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(120 204) rotate(90) scale(88 14)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#000000" stopOpacity="0.45" />
          <stop offset="1" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="120" cy="204" rx="88" ry="14" fill="url(#cup-shadow)" />
      <ellipse cx="120" cy="201" rx="92" ry="14" fill="#1C1310" />
      <ellipse cx="120" cy="196" rx="64" ry="9" fill="#2E1F18" />
      <path
        d="M178 108c26 0 26 52 0 52"
        stroke="#E7C6A2"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M64 92h112v46a56 56 0 0 1-56 56 56 56 0 0 1-56-56V92Z"
        fill="url(#cup-body)"
      />
      <ellipse cx="120" cy="92" rx="56" ry="15" fill="#2E1A10" />
      <ellipse cx="120" cy="90" rx="46" ry="11" fill="url(#coffee-liquid)" />

      <path
        d="M82 64c-6-12 6-18 0-30"
        stroke="#F2D3AC"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.7"
        className="steam"
      />
      <path
        d="M104 60c-6-12 6-18 0-30"
        stroke="#F2D3AC"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.7"
        className="steam steam-delay-1"
      />
      <path
        d="M126 64c-6-12 6-18 0-30"
        stroke="#F2D3AC"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.7"
        className="steam steam-delay-2"
      />
    </svg>
  );
}