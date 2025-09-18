import React from "react";

type Props = {
  size?: number;
  className?: string;
  label?: string;
  /** Hover transition duration (ms) */
  durationMs?: number;
  /** Hover rotation angles (deg) */
  arrowHoverDeg?: number;
  nutHoverDeg?: number;
};

export default function HoverRotateToolIcon({
  size = 157,
  className = "",
  label = "Tool icon",
  durationMs = 800,
  arrowHoverDeg = 65, // change if you want more/less rotation
  nutHoverDeg = 30,
}: Props) {
  const vars = {
    ["--dur" as any]: `${durationMs}ms`,
    ["--ease" as any]: "cubic-bezier(.22,1,.36,1)",
    ["--arrow-hover-deg" as any]: `${arrowHoverDeg}deg`,
    ["--nut-hover-deg" as any]: `${nutHoverDeg}deg`,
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
        className="morph-tool"
        style={vars}
      >
        <style>{`
          .morph-tool [data-part]{
            transform-box: fill-box;
            transform-origin: center;
            transition: transform var(--dur) var(--ease);
            will-change: transform;
            backface-visibility: hidden;
          }
          /* base poses */
          .morph-tool [data-part="arrow"] { transform: rotate(0deg); }
          .morph-tool [data-part="nut"]   { transform: rotate(0deg); }

          /* hover targets (no opacity changes at all) */
          .morph-tool:hover [data-part="arrow"] { transform: rotate(var(--arrow-hover-deg)); }
          .morph-tool:hover [data-part="nut"]   { transform: rotate(var(--nut-hover-deg)); }

          @media (prefers-reduced-motion: reduce){
            .morph-tool [data-part]{ transition: none; }
          }
        `}</style>

        {/* Nut */}
        <g data-part="nut">
          <path
            d="M38 14.7508L23 6L8 14.7508V32.2492L23 41L38 32.2492V14.7508ZM23 29.7752C21.3527 29.7752 19.7729 29.1141 18.608 27.9372C17.4432 26.7604 16.7888 25.1643 16.7888 23.5C16.7888 21.8357 17.4432 20.2396 18.608 19.0628C19.7729 17.8859 21.3527 17.2248 23 17.2248C24.6473 17.2248 26.2271 17.8859 27.392 19.0628C28.5568 20.2396 29.2112 21.8357 29.2112 23.5C29.2112 25.1643 28.5568 26.7604 27.392 27.9372C26.2271 29.1141 24.6473 29.7752 23 29.7752Z"
            fill="#EA2227"
          />
        </g>

        {/* Arrow */}
        <g data-part="arrow">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M29.5258 30.0831C29.324 30.0001 29.1021 29.9787 28.8881 30.0215C28.6741 30.0644 28.4777 30.1696 28.3234 30.324C28.1692 30.4784 28.0641 30.675 28.0214 30.889C27.9787 31.103 28.0003 31.3248 28.0835 31.5266L35.8199 50.3155C35.9028 50.5168 36.0433 50.6891 36.2237 50.8109C36.4041 50.9327 36.6165 50.9984 36.8342 51C37.0518 51.0015 37.2651 50.9387 37.4473 50.8195C37.6294 50.7003 37.7723 50.5299 37.858 50.3298L40.8254 43.4056C40.9372 43.1449 41.145 42.9371 41.4057 42.8253L48.3298 39.8578C48.5299 39.7721 48.7003 39.6292 48.8195 39.4471C48.9387 39.265 49.0015 39.0517 49 38.834C48.9984 38.6163 48.9327 38.4039 48.8109 38.2235C48.6891 38.0431 48.5168 37.9026 48.3155 37.8197L29.5258 30.0831Z"
            fill="#D2D5DB"
          />
        </g>
      </svg>
    </div>
  );
}
