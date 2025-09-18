import React from "react";

type Props = {
  size?: number;
  className?: string;
  label?: string;
  durationMs?: number;
  staggerMs?: number;
};

export default function FallIntoPlaceIcon({
  size = 157,
  className = "",
  label = "Falling UI pieces",
  durationMs = 600,
  staggerMs = 80,
}: Props) {
  const styleVars = {
    ["--dur" as any]: `${durationMs}ms`,
    ["--stagger" as any]: `${staggerMs}ms`,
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
        className="fall-icon"
        style={styleVars}
      >
        <style>{`
          .fall-icon { --easing: cubic-bezier(.2,.8,.2,1); }

          /* No animation on mount. Keep pieces in final layout. */
          .piece {
            transform-box: fill-box;
            transform-origin: center;
            will-change: transform, opacity;
          }

          /* Per-piece "fallen" start values (used by keyframes) */
          .piece--1  { --tx:-6px;  --ty:-10px; --rot:-17deg; }
          .piece--2  { --tx:-10px; --ty:-2px;  --rot:-51deg; }
          .piece--3  { --tx:18px;  --ty:-8px;  --rot:42deg; }
          .piece--tick { --tx:0px; --ty:8px; --rot:0deg; }

          /* Apply animation ONLY on hover/focus-visible */
          .fall-icon:hover .piece,
          .fall-icon:focus-visible .piece {
            animation: settle var(--dur) var(--easing) both;
          }
          .fall-icon:hover .piece--1,
          .fall-icon:focus-visible .piece--1 { animation-delay: calc(var(--stagger) * 0); }
          .fall-icon:hover .piece--2,
          .fall-icon:focus-visible .piece--2 { animation-delay: calc(var(--stagger) * 1); }
          .fall-icon:hover .piece--3,
          .fall-icon:focus-visible .piece--3 { animation-delay: calc(var(--stagger) * 2); }
          .fall-icon:hover .piece--tick,
          .fall-icon:focus-visible .piece--tick { animation-delay: calc(var(--stagger) * 3); }

          @keyframes settle {
            0% {
              transform: translate(var(--tx), var(--ty)) rotate(var(--rot));
              opacity: 0.0001;
              filter: drop-shadow(0 2px 0 rgba(0,0,0,0));
            }
            60% {
              opacity: 1;
              transform: translate(0px,0px) rotate(0deg) scale(1.02);
              filter: drop-shadow(0 1px 0 rgba(0,0,0,0.06));
            }
            100% {
              opacity: 1;
              transform: translate(0px,0px) rotate(0deg) scale(1);
              filter: none;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .fall-icon:hover .piece,
            .fall-icon:focus-visible .piece { animation: none !important; }
          }
        `}</style>

        {/* Final-state geometry (hover plays FROM fallen -> TO this) */}
        <rect
          className="piece piece--1"
          x="8"
          y="8"
          width="41"
          height="7"
          rx="3.5"
          fill="#D2D5DB"
        />
        <rect
          className="piece piece--2"
          x="8"
          y="17"
          width="19"
          height="8"
          rx="4"
          fill="#D2D5DB"
        />
        <rect
          className="piece piece--3"
          x="8"
          y="32"
          width="41"
          height="19"
          rx="9.5"
          fill="#EA2227"
        />
        <path
          className="piece piece--tick"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M23.9203 36.0502C23.7986 36.0001 23.6648 35.9871 23.5357 36.013C23.4066 36.0388 23.2881 36.1023 23.1951 36.1954C23.102 36.2886 23.0386 36.4071 23.0129 36.5362C22.9871 36.6653 23.0002 36.7991 23.0503 36.9208L27.717 48.2542C27.767 48.3756 27.8517 48.4795 27.9606 48.553C28.0694 48.6264 28.1975 48.6661 28.3288 48.6671C28.4601 48.668 28.5888 48.6301 28.6986 48.5582C28.8085 48.4863 28.8947 48.3835 28.9463 48.2628L30.7363 44.0862C30.8038 43.9289 30.9291 43.8036 31.0863 43.7362L35.263 41.9462C35.3837 41.8945 35.4865 41.8083 35.5584 41.6984C35.6303 41.5886 35.6682 41.4599 35.6672 41.3286C35.6663 41.1973 35.6266 41.0692 35.5532 40.9604C35.4797 40.8515 35.3758 40.7668 35.2543 40.7168L23.9203 36.0502Z"
          fill="#FAFAFA"
        />
      </svg>
    </div>
  );
}
