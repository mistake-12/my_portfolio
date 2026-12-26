"use client";

import { useId } from "react";

// Mirror the same two joints about the shell so the hands rise together.
function FlyerArm({ left }: { left?: boolean }) {
  return (
    <g transform={left ? "translate(16 33) scale(-1 1)" : "translate(48 33)"}>
      <g className="flyer-arm" fill="none" stroke="#1b132e">
        <path d="M0 0Q3 .5 5 3" />
        <g transform="translate(5 3)">
          <g className="flyer-forearm">
            <path d="M0 0Q1 2 1 5" />
            <g transform="translate(1 5)">
              <g className="flyer-hand" strokeWidth="1.05">
                <ellipse rx="2.1" ry="2.45" fill="#9985e8" />
                <path d="M-1 -1Q-.6 -1.6 .1 -1.6" stroke="#dfd5ff" strokeWidth=".65" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

export default function CapeFlyer() {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className="cape-flyer block overflow-visible"
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="#20192c"
      stroke="#271935"
      strokeWidth="1.05"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <radialGradient id={id + "-body"} cx=".37" cy=".4" r=".69">
          <stop stopColor="#4632c7" />
          <stop offset=".48" stopColor="#411a9b" />
          <stop offset="1" stopColor="#300948" />
        </radialGradient>
        <radialGradient id={id + "-light"}>
          <stop stopColor="#ffbef4" stopOpacity=".5" />
          <stop offset="1" stopColor="#ed9ddd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "-hat"} x1="0" y1="0" x2=".15" y2="1">
          <stop stopColor="#827e85" />
          <stop offset=".52" stopColor="#302939" />
          <stop offset="1" stopColor="#15121b" />
        </linearGradient>
      </defs>

      {/* A broad collar and a free hem that trails behind the shoulders. */}
      <g className="flyer-cape">
        <path fill="#191524" d="M17 29Q15 42 6 55Q13 53 15 58Q23 54 28 59Q37 54 44 57Q48 52 54 54Q46 41 47 28Z" />
        <path fill="#433352" stroke="none" d="M20 33Q17 46 10 53Q15 51 18 54L24 36ZM29 41L24 55L28 57L33 41ZM41 36L44 55L49 52Z" />
        <path fill="#110e18" stroke="none" d="M23 36Q21 50 16 56Q21 54 25 55L30 40Z" />
      </g>
      <path d="M17 34L11 24L24 28M47 34L54 23L41 28" fill="#17131e" />
      <g className="flyer-feet">
        <path d="M28 52V61M37 52V61" fill="none" strokeWidth="2" />
        <path fill="#fffdf5" d="M28 60Q32 59 32 62H26Q25 60 28 60ZM37 60Q41 59 41 62H35Q34 60 37 60Z" />
      </g>
      <FlyerArm />
      <path fill={`url(#${id}-body)`} d="M13 40C13 26 21 15 32 15C43 15 51 28 51 41C51 53 43 58 32 58S13 52 13 40Z" />
      <ellipse cx="25" cy="47" rx="12" ry="11" stroke="none" fill={`url(#${id}-light)`} />
      <ellipse cx="42" cy="24" rx="7" ry="6" stroke="none" fill={`url(#${id}-light)`} opacity=".55" />
      <FlyerArm left />

      <path fill="none" stroke="#c3a9ff" strokeWidth="1.6" d="M28 23Q29 25 31 25.5M42 23Q41 25 39 25.5" />
      <path className="runner-eyes" fill="none" stroke="white" strokeWidth="2" d="M28 28L31 28.5M39 28.5L42 28" />
      <path fill="#393550" stroke="#170e32" d="M24.5 31Q35 33 45 31C42 39 29 40 24.5 31Z" />
      <path fill="white" strokeWidth=".7" d="M32.5 32H38V34H32.5ZM35.25 32V34" />

      <g className="flyer-hat">
        <path fill="#2c2534" d="M25 15L19 15L22 17L15 18L22 19L19 22L28 20L30 23L35 20L43 21L42 19L50 18L44 16L47 13L38 15Z" />
        <path fill={`url(#${id}-hat)`} d="M25 16Q24 10 20 5Q29 -.3 40 2L39 14Q33 18 25 16Z" />
        <path fill="none" stroke="#bdb4c6" strokeWidth=".85" d="M38.7 3L38.2 11" opacity=".6" />
        <g fill="#4a2c83" strokeWidth=".75">
          <circle cx="19" cy="15" r="1.1" /><circle cx="15" cy="18" r="1.1" />
          <circle cx="47" cy="13" r="1.1" /><circle cx="50" cy="18" r="1.1" />
        </g>
      </g>
    </svg>
  );
}
