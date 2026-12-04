import React from "react";
import { color } from "../theme";

export const CheckIcon: React.FC<{ size?: number; bg?: string; fg?: string; scale?: number }> = ({ size = 56, bg = color.green, fg = "#fff", scale = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" style={{ scale: String(scale), flexShrink: 0 }}>
    <circle cx={28} cy={28} r={28} fill={bg} />
    <path d="M16 29 L25 38 L41 19" stroke={fg} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const WarnIcon: React.FC<{ size?: number }> = ({ size = 96 }) => (
  <svg width={size} height={size} viewBox="0 0 100 92" style={{ flexShrink: 0 }}>
    <path d="M50 6 L95 86 H5 Z" fill={color.amber} stroke={color.amber} strokeWidth={8} strokeLinejoin="round" />
    <rect x={45} y={32} width={10} height={30} rx={5} fill={color.ink} />
    <circle cx={50} cy={73} r={6} fill={color.ink} />
  </svg>
);
