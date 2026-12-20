"use client";
import { useEffect, useRef } from "react";
import { initGrid } from "@/lib/gridCanvas";

export default function GridBackground() {
  const ref = useRef(null);
  useEffect(() => initGrid(ref.current), []);
  return <canvas ref={ref} className="grid-bg" aria-hidden="true" />;
}
