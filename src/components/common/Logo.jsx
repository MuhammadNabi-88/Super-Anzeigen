import { useId } from "react";

// SuperAnzeigen-Logo: blaue Kachel mit "S" und gelbem Funken + Wortmarke
export default function Logo({ size = 36, showWord = true, light = false }) {
  const gid = `lg${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <span className={`logo ${light ? "logo--light" : ""}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={gid}
            x1="0"
            y1="0"
            x2="48"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#4B7BFF" />
            <stop offset="1" stopColor="#1F3FD0" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="13" fill={`url(#${gid})`} />
        <path
          d="M31 17.5c0-4.6-14-4.8-14 1.8 0 7.4 14 3.3 14 10.4 0 6.5-14 6.3-14 1.3"
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="36.5" cy="11.5" r="4.5" fill="#FFC83D" />
      </svg>
      {showWord && (
        <span className="logo__word">
          <b>Super</b>Anzeigen
        </span>
      )}
    </span>
  );
}
