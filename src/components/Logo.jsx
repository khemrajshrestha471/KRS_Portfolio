import React, { useId } from "react";

/*
 * KRS mark: a geometric "K" whose arms end in circuit nodes, with a
 * terminal cursor. Same geometry as public/favicon.svg — keep in sync.
 */
export default function Logo({ size = 42, animated = true, className = "" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={`logo ${animated ? "logo--animated" : ""} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="KRS logo"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8b7bff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-bg)`} />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="15.25" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.5" />
      <g stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M19 15v34" />
        <path className="logo__arm" d="M42 15L27 32l15 17" />
      </g>
      <g fill="#fff">
        <circle className="logo__node" cx="42" cy="15" r="4.5" />
        <circle className="logo__node logo__node--2" cx="42" cy="49" r="4.5" />
      </g>
      <g fill="#1b1a3a">
        <circle cx="42" cy="15" r="1.8" />
        <circle cx="42" cy="49" r="1.8" />
      </g>
      <rect className="logo__cursor" x="48" y="45.5" width="8" height="4" rx="1.5" fill="#fff" />
    </svg>
  );
}
