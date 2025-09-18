import React from "react";

type Props = {
  size?: number;
  className?: string;
  label?: string;
  /** hover transition duration (ms) */
  durationMs?: number;
};

export default function MorphPillHoverIcon({
  size = 157,
  className = "",
  label = "Morphing pill with tool",
  durationMs = 800,
}: Props) {
  const vars = {
    ["--dur" as any]: `${durationMs}ms`,
    ["--ease" as any]: "cubic-bezier(.2,.8,.2,1)",
  } as React.CSSProperties;

  return (
    <div
      className={`morph-tool inline-block ${className}`}
      style={{ width: size, height: size, lineHeight: 0, ...vars }}
      role="img"
      aria-label={label}
    >
      <svg viewBox="0 0 57 57" xmlns="http://www.w3.org/2000/svg">
        <style>{`
          /* transition animations */
          .morph-tool [data-state] { transition: opacity var(--dur) var(--ease); }

          /* base easing & transform animation for subtle rotation */
          .morph-tool .pill-state { 
            transform-box: fill-box;
            transform-origin: center;
            transition: transform var(--dur) var(--ease);
          }

          /* default visibility */
          .morph-tool [data-state="a"] { opacity: 1; }
          .morph-tool [data-state="b"] { opacity: 0; }

          /* on hover, cross-fade + add slight rotation */
          .morph-tool:hover [data-state="a"] { opacity: 0; }
          .morph-tool:hover [data-state="b"] { opacity: 1; }
          .morph-tool:hover .pill-a { transform: rotate(-6deg); }
          .morph-tool:hover .pill-b { transform: rotate(0deg); }
          .morph-tool .pill-b { transform: rotate(6deg); }
        `}</style>

        {/* STATE A: Regular pill */}
        <g data-state="a" className="pill-state pill-a">
          <path
            d="M29 25.5C38.3883 25.5 46 21.6962 46 17C46 12.3038 38.3883 8.5 29 8.5C19.6117 8.5 12 12.3038 12 17C12 21.6962 19.6117 25.5 29 25.5Z"
            fill="#EA2227"
          />
          <path
            opacity="0.5"
            d="M12 29.5V41.5C12 45.92 19.6117 49.5 29 49.5C38.3883 49.5 46 45.92 46 41.5V29.5C46 33.92 38.3883 37.5 29 37.5C19.6117 37.5 12 33.92 12 29.5Z"
            fill="#D2D5DB"
          />
          <path
            d="M12 16.5V29.1C12 33.741 19.6117 37.5 29 37.5C38.3883 37.5 46 33.741 46 29.1V16.5C46 21.141 38.3883 24.9 29 24.9C19.6117 24.9 12 21.141 12 16.5Z"
            fill="#D31F23"
          />
        </g>

        {/* STATE B: Tilted pill */}
        <g data-state="b" className="pill-state pill-b">
          <path
            d="M29.7012 25.3991C38.7121 22.7642 44.9504 16.977 43.6323 12.4695C42.3143 7.96199 33.9409 6.44743 24.93 9.08232C15.9191 11.7172 9.68084 17.5044 10.9989 22.0119C12.3169 26.5194 20.6903 28.0339 29.7012 25.3991Z"
            fill="#EA2227"
          />
          <path
            opacity="0.5"
            d="M16.5459 24.2061L12.3674 35.4551C10.8283 39.5984 16.7171 45.6049 25.5178 48.874C34.3185 52.143 42.7005 51.4376 44.2396 47.2942L48.4181 36.0452C46.879 40.1886 38.497 40.894 29.6963 37.6249C20.8956 34.3559 15.0068 28.3494 16.5459 24.2061Z"
            fill="#D2D5DB"
          />
          <path
            d="M10.8594 21.5322L14.3957 33.6258C15.6982 38.0803 24.059 39.5519 33.0699 36.917C42.0809 34.2821 48.3317 28.5379 47.0291 24.0834L43.4928 11.9898C44.7954 16.4443 38.5446 22.1885 29.5336 24.8234C20.5227 27.4583 12.1619 25.9867 10.8594 21.5322Z"
            fill="#D31F23"
          />
        </g>
      </svg>
    </div>
  );
}
