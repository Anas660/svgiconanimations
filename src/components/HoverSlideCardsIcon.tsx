import React from "react";

type Props = {
  size?: number;
  className?: string;
  label?: string;
  /** hover transition duration in ms */
  durationMs?: number;
};

export default function HoverSlideCardsIconExact({
  size = 157,
  className = "",
  label = "Sliding stacked cards",
  durationMs = 800,
}: Props) {
  const vars = {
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
        className="cards-hover"
        style={vars}
      >
        <style>{`
          .cards-hover { --ease: cubic-bezier(.2,.8,.2,1); }

          /* Layering:
             - base-first: EXACT first SVG (always rendered). Fades out on hover.
             - anim-second: built in final positions; starts offset to match first,
               moves to zero on hover and fades in. */

          .base-first {
            transition: opacity var(--dur) var(--ease);
            opacity: 1;
          }
          .cards-hover:hover .base-first,
          .cards-hover:focus-visible .base-first {
            opacity: 0;
          }

          .anim-second {
            transition: opacity var(--dur) var(--ease);
            opacity: 0;
          }
          .cards-hover:hover .anim-second,
          .cards-hover:focus-visible .anim-second {
            opacity: 1;
          }

          .piece {
            transform-box: fill-box;
            transform-origin: center;
            transition: transform var(--dur) var(--ease);
            will-change: transform, opacity;
          }

          /* Offsets so the anim layer visually MATCHES the first SVG before hover */
          /* Final (second) white y=13.2285 → first white y=22.2285 => +9px */
          .white { transform: translateY(9px); }
          /* Grey: 13.1143 → 14.1143 => +1px */
          .grey  { transform: translateY(1px); }
          /* Red: 13 → 6 => -7px */
          .red   { transform: translateY(-7px); }
          /* Text block: second baseline around 26–32 → first 37–43 => +11px */
          .text  { transform: translateY(11px); }

          .cards-hover:hover .piece,
          .cards-hover:focus-visible .piece {
            transform: translateY(0);
          }

          @media (prefers-reduced-motion: reduce) {
            .base-first,
            .anim-second,
            .piece {
              transition: none !important;
            }
          }
        `}</style>

        {/* ---------- BASE LAYER: EXACT FIRST SVG (no changes) ---------- */}
        <g className="base-first">
          <g clipPath="url(#clip0_first)">
            <rect
              x="8"
              y="22.2285"
              width="41"
              height="28.1143"
              rx="5.54054"
              fill="#FAFAFA"
            />
          </g>
          <g clipPath="url(#clip1_first)">
            <rect
              x="8"
              y="14.1143"
              width="41"
              height="28.1143"
              rx="5.54054"
              fill="#D2D5DB"
            />
          </g>
          <g clipPath="url(#clip2_first)">
            <rect
              x="8"
              y="6"
              width="41"
              height="28.1143"
              rx="5.54054"
              fill="#EA2227"
            />
            <path
              d="M20.82 37.61C20.82 39.73 19.22 41 17.2 41H15.1V34.32H17.27C19.39 34.32 20.82 35.64 20.82 37.61ZM20.16 37.61C20.16 36 18.96 34.92 17.27 34.92H15.74V40.4H17.2C18.82 40.4 20.16 39.37 20.16 37.61ZM23.323 41.1C21.893 41.1 20.823 40.01 20.823 38.56C20.823 37.16 21.793 36.03 23.213 36.03C24.623 36.03 25.543 37.04 25.543 38.42V38.79H21.433C21.533 39.78 22.293 40.51 23.323 40.51C23.983 40.51 24.583 40.26 24.933 39.64L25.413 39.9C24.973 40.7 24.213 41.1 23.323 41.1ZM21.453 38.29H24.923C24.903 37.28 24.193 36.62 23.213 36.62C22.203 36.62 21.543 37.35 21.453 38.29ZM27.4766 41.09C26.6566 41.09 25.9766 40.74 25.6166 40.03L26.1266 39.75C26.4166 40.31 26.8666 40.51 27.4566 40.51C28.1066 40.51 28.6466 40.23 28.6466 39.67C28.6466 38.45 25.7666 39.3 25.7666 37.46C25.7666 36.65 26.5066 36.08 27.4366 36.08C28.2266 36.08 28.8266 36.42 29.1466 37L28.6366 37.29C28.3766 36.8 27.9566 36.66 27.4466 36.66C26.9066 36.66 26.3866 36.95 26.3866 37.45C26.3866 38.63 29.2666 37.82 29.2666 39.66C29.2666 40.54 28.4366 41.09 27.4766 41.09ZM30.1323 34.98C29.8823 34.98 29.6823 34.78 29.6823 34.52C29.6823 34.26 29.8823 34.06 30.1323 34.06C30.3823 34.06 30.5723 34.26 30.5723 34.52C30.5723 34.78 30.3823 34.98 30.1323 34.98ZM29.8223 36.15H30.4423V41H29.8223V36.15ZM33.3695 43.34C32.3895 43.34 31.5195 42.91 31.0795 42.1L31.5995 41.81C31.9495 42.42 32.5995 42.75 33.3595 42.75C34.5395 42.75 35.3595 41.89 35.3595 40.58V39.9C35.0195 40.58 34.2995 41.08 33.3695 41.08C31.9795 41.08 30.8895 39.97 30.8895 38.56C30.8895 37.18 31.9795 36.04 33.4295 36.04C34.8595 36.04 35.9795 37.14 35.9795 38.56V40.6C35.9795 42.26 34.8895 43.34 33.3695 43.34ZM33.4295 40.49C34.4995 40.49 35.3595 39.62 35.3595 38.55C35.3595 37.49 34.4995 36.63 33.4295 36.63C32.3695 36.63 31.5095 37.49 31.5095 38.55C31.5095 39.62 32.3695 40.49 33.4295 40.49ZM38.8873 36.63C37.7873 36.63 37.1973 37.54 37.1973 38.57V41H36.5773V38.52C36.5773 37.12 37.4273 36.04 38.8873 36.04C40.3773 36.04 41.2473 37.11 41.2473 38.51V41H40.6273V38.58C40.6273 37.54 40.0173 36.63 38.8873 36.63Z"
              fill="white"
            />
          </g>
        </g>

        {/* ---------- ANIMATED LAYER: SECOND SVG (moves into place on hover) ---------- */}
        <g className="anim-second">
          {/* White card (final y=13.2285), starts +9px to match first */}
          <g clipPath="url(#clipWhite_final)">
            <rect
              className="piece white"
              x="8"
              y="13.2285"
              width="41"
              height="28.1143"
              rx="5.54054"
              fill="#FAFAFA"
            />
          </g>

          {/* Grey card (final y=13.1143), starts +1px */}
          <g clipPath="url(#clipGrey_final)">
            <rect
              className="piece grey"
              x="8"
              y="13.1143"
              width="41"
              height="28.1143"
              rx="5.54054"
              fill="#D2D5DB"
            />
          </g>

          {/* Red card + text (final y=13), card starts -7px; text starts +11px */}
          <g clipPath="url(#clipRed_final)">
            <rect
              className="piece red"
              x="8"
              y="13"
              width="41"
              height="28.1143"
              rx="5.54054"
              fill="#EA2227"
            />
            <path
              className="piece text"
              d="M20.82 26.61C20.82 28.73 19.22 30 17.2 30H15.1V23.32H17.27C19.39 23.32 20.82 24.64 20.82 26.61ZM20.16 26.61C20.16 25 18.96 23.92 17.27 23.92H15.74V29.4H17.2C18.82 29.4 20.16 28.37 20.16 26.61ZM23.323 30.1C21.893 30.1 20.823 29.01 20.823 27.56C20.823 26.16 21.793 25.03 23.213 25.03C24.623 25.03 25.543 26.04 25.543 27.42V27.79H21.433C21.533 28.78 22.293 29.51 23.323 29.51C23.983 29.51 24.583 29.26 24.933 28.64L25.413 28.9C24.973 29.7 24.213 30.1 23.323 30.1ZM21.453 27.29H24.923C24.903 26.28 24.193 25.62 23.213 25.62C22.203 25.62 21.543 26.35 21.453 27.29ZM27.4766 30.09C26.6566 30.09 25.9766 29.74 25.6166 29.03L26.1266 28.75C26.4166 29.31 26.8666 29.51 27.4566 29.51C28.1066 29.51 28.6466 29.23 28.6466 28.67C28.6466 27.45 25.7666 28.3 25.7666 26.46C25.7666 25.65 26.5066 25.08 27.4366 25.08C28.2266 25.08 28.8266 25.42 29.1466 26L28.6366 26.29C28.3766 25.8 27.9566 25.66 27.4466 25.66C26.9066 25.66 26.3866 25.95 26.3866 26.45C26.3866 27.63 29.2666 26.82 29.2666 28.66C29.2666 29.54 28.4366 30.09 27.4766 30.09ZM30.1323 23.98C29.8823 23.98 29.6823 23.78 29.6823 23.52C29.6823 23.26 29.8823 23.06 30.1323 23.06C30.3823 23.06 30.5723 23.26 30.5723 23.52C30.5723 23.78 30.3823 23.98 30.1323 23.98ZM29.8223 25.15H30.4423V30H29.8223V25.15ZM33.3695 32.34C32.3895 32.34 31.5195 31.91 31.0795 31.1L31.5995 30.81C31.9495 31.42 32.5995 31.75 33.3595 31.75C34.5395 31.75 35.3595 30.89 35.3595 29.58V28.9C35.0195 29.58 34.2995 30.08 33.3695 30.08C31.9795 30.08 30.8895 28.97 30.8895 27.56C30.8895 26.18 31.9795 25.04 33.4295 25.04C34.8595 25.04 35.9795 26.14 35.9795 27.56V29.6C35.9795 31.26 34.8895 32.34 33.3695 32.34ZM33.4295 29.49C34.4995 29.49 35.3595 28.62 35.3595 27.55C35.3595 26.49 34.4995 25.63 33.4295 25.63C32.3695 25.63 31.5095 26.49 31.5095 27.55C31.5095 28.62 32.3695 29.49 33.4295 29.49ZM38.8873 25.63C37.7873 25.63 37.1973 26.54 37.1973 27.57V30H36.5773V27.52C36.5773 26.12 37.4273 25.04 38.8873 25.04C40.3773 25.04 41.2473 26.11 41.2473 27.51V30H40.6273V27.58C40.6273 26.54 40.0173 25.63 38.8873 25.63Z"
              fill="white"
            />
          </g>
        </g>

        {/* CLIPS (separate ids for each layer to avoid collisions) */}
        <defs>
          {/* First SVG clips */}
          <clipPath id="clip0_first">
            <rect
              width="41"
              height="28.1143"
              transform="translate(8 22.2285)"
            />
          </clipPath>
          <clipPath id="clip1_first">
            <rect
              width="41"
              height="28.1143"
              transform="translate(8 14.1143)"
            />
          </clipPath>
          <clipPath id="clip2_first">
            <rect width="41" height="28.1143" transform="translate(8 6)" />
          </clipPath>

          {/* Second SVG clips */}
          <clipPath id="clipWhite_final">
            <rect
              width="41"
              height="28.1143"
              transform="translate(8 13.2285)"
            />
          </clipPath>
          <clipPath id="clipGrey_final">
            <rect
              width="41"
              height="28.1143"
              transform="translate(8 13.1143)"
            />
          </clipPath>
          <clipPath id="clipRed_final">
            <rect width="41" height="28.1143" transform="translate(8 13)" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
