import React from "react";
import { layout, video } from "../theme";

/** Area isi: di dalam zona aman, di bawah penanda bab, di atas takarir. */
export const Stage: React.FC<{ children: React.ReactNode; justify?: React.CSSProperties["justifyContent"]; align?: React.CSSProperties["alignItems"]; gap?: number; style?: React.CSSProperties }> = ({
  children,
  justify = "center",
  align = "flex-start",
  gap = 0,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      left: layout.safe,
      right: layout.safe,
      top: layout.contentTop,
      height: layout.contentBottom - layout.contentTop,
      width: video.width - layout.safe * 2,
      display: "flex",
      flexDirection: "column",
      justifyContent: justify,
      alignItems: align,
      gap,
      ...style,
    }}
  >
    {children}
  </div>
);
