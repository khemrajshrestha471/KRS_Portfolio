import React from "react";

/*
 * Inline SVG flags (emoji flags don't render on Windows).
 * Drawn on a 30×20 canvas; Switzerland is square, as officially.
 */
const stripesH = (colors) =>
  colors.map((c, i) => <rect key={i} y={(20 / colors.length) * i} width="30" height={20 / colors.length} fill={c} />);

const stripesV = (colors) =>
  colors.map((c, i) => <rect key={i} x={(30 / colors.length) * i} width={30 / colors.length} height="20" fill={c} />);

function AshokaChakra() {
  const spokes = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI * 2) / 24;
    return <line key={i} x1="15" y1="10" x2={15 + 2.6 * Math.cos(a)} y2={10 + 2.6 * Math.sin(a)} />;
  });
  return (
    <g stroke="#000080" fill="none">
      <circle cx="15" cy="10" r="2.75" strokeWidth="0.5" />
      <g strokeWidth="0.22">{spokes}</g>
      <circle cx="15" cy="10" r="0.5" fill="#000080" stroke="none" />
    </g>
  );
}

const FLAGS = {
  IN: { body: <>{stripesH(["#FF9933", "#FFFFFF", "#138808"])}<AshokaChakra /></> },
  DE: { body: stripesH(["#000000", "#DD0000", "#FFCE00"]) },
  FR: { body: stripesV(["#002654", "#FFFFFF", "#CE1126"]) },
  AT: { body: stripesH(["#C8102E", "#FFFFFF", "#C8102E"]) },
  NL: { body: stripesH(["#AE1C28", "#FFFFFF", "#21468B"]) },
  LU: { body: stripesH(["#EF3340", "#FFFFFF", "#00A3E0"]) },
  CZ: { body: <>{stripesH(["#FFFFFF", "#D7141A"])}<path d="M0 0L15 10L0 20Z" fill="#11457E" /></> },
  CH: {
    square: true,
    body: (
      <>
        <rect width="20" height="20" fill="#DA291C" />
        <rect x="8.25" y="4" width="3.5" height="12" fill="#FFFFFF" />
        <rect x="4" y="8.25" width="12" height="3.5" fill="#FFFFFF" />
      </>
    ),
  },
};

export default function Flag({ code, name, className = "" }) {
  const flag = FLAGS[code];
  if (!flag) return null;
  return (
    <span className={`flag ${flag.square ? "flag--square" : ""} ${className}`}>
      <svg viewBox={flag.square ? "0 0 20 20" : "0 0 30 20"} role="img" aria-label={`Flag of ${name}`}>
        {flag.body}
      </svg>
    </span>
  );
}
