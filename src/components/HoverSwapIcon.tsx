import React from "react";

type Props = {
  size?: number;
  className?: string;
  label?: string;
  /** knob travel animation duration in milliseconds */
  durationMs?: number;
};

export default function HoverSwapIcon({
  size = 157,
  className = "",
  label = "Dual toggles",
  durationMs = 300,
}: Props) {
  // expose a CSS variable for the transition duration
  const varStyle = {
    ["--dur" as any]: `${durationMs}ms`,
  } as React.CSSProperties;

  return (
    <div
      className={`inline-block ${className}`}
      style={{ width: size, height: size, lineHeight: 0 }}
      role="img"
      aria-label={label}
    >
      <svg
        viewBox="0 0 57 57"
        xmlns="http://www.w3.org/2000/svg"
        className="toggle-swap"
        style={varStyle}
      >
        <style>{`
          .toggle-swap { --delta: 26.32px; }
          .knob {
            transform-box: fill-box;
            transform-origin: center;
            transition: transform var(--dur, 300ms) cubic-bezier(.2,.7,.2,1);
          }
          .toggle-swap:hover .knob--left  { transform: translateY(calc(var(--delta) * -1)); }
          .toggle-swap:hover .knob--right { transform: translateY(var(--delta)); }

          @media (prefers-reduced-motion: reduce) {
            .knob { transition: none; }
          }
        `}</style>

        {/* LEFT toggle */}
        <g clipPath="url(#clip0)">
          <path
            d="M7.72656 41.631C7.72656 46.7527 11.8786 50.9048 17.0004 50.9048C22.1222 50.9048 26.2742 46.7527 26.2742 41.631V15.2738C26.2742 10.152 22.1222 6 17.0004 6C11.8786 6 7.72656 10.152 7.72656 15.2738V41.631Z"
            fill="#EA2227"
          />
          <path
            className="knob knob--left"
            d="M9.67871 41.631C9.67871 45.6745 12.9566 48.9524 17.0001 48.9524C21.0437 48.9524 24.3216 45.6745 24.3216 41.631C24.3216 37.5875 21.0437 34.3096 17.0001 34.3096C12.9566 34.3096 9.67871 37.5875 9.67871 41.631Z"
            fill="#FAFAFA"
          />
        </g>

        {/* RIGHT toggle */}
        <g clipPath="url(#clip1)">
          <path
            d="M30.7266 41.631C30.7266 46.7527 34.8786 50.9048 40.0004 50.9048C45.1222 50.9048 49.2742 46.7527 49.2742 41.631V15.2738C49.2742 10.152 45.1222 6 40.0004 6C34.8786 6 30.7266 10.152 30.7266 15.2738V41.631Z"
            fill="#EA2227"
          />
          <path
            d="M30.5 41.631C30.5 46.7527 34.652 50.9048 39.7738 50.9048C44.8956 50.9048 49.0476 46.7527 49.0476 41.631V15.2738C49.0476 10.152 44.8956 6 39.7738 6C34.652 6 30.5 10.152 30.5 15.2738V41.631Z"
            fill="#D2D5DB"
          />
          <path
            className="knob knob--right"
            d="M32.6787 15.3214C32.6787 19.3649 35.9566 22.6429 40.0001 22.6429C44.0437 22.6429 47.3216 19.3649 47.3216 15.3214C47.3216 11.2779 44.0437 8 40.0001 8C35.9566 8 32.6787 11.2779 32.6787 15.3214Z"
            fill="#FAFAFA"
          />
        </g>

        <defs>
          <clipPath id="clip0">
            <rect x="7.5" y="6" width="19" height="45" rx="9.5" />
          </clipPath>
          <clipPath id="clip1">
            <rect x="30.5" y="6" width="19" height="45" rx="9.5" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
