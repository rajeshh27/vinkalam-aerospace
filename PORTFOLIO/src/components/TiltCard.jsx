import React, { useRef, useState } from "react";

export default function TiltCard({ className = "", children, style }) {
  const ref = useRef(null);
  const [vars, setVars] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;

    const ry = (px - 50) / 8; // left/right
    const rx = -(py - 50) / 10; // up/down
    setVars({ rx, ry, mx: px, my: py });
  };

  const onLeave = () => setVars({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseEnter={() => window.dispatchEvent(new CustomEvent("cursor-card-hover", { detail: true }))}
      onMouseMove={onMove}
      onMouseLeave={() => {
        onLeave();
        window.dispatchEvent(new CustomEvent("cursor-card-hover", { detail: false }));
      }}
      style={{
        ...style,
        ["--rx"]: `${vars.rx}deg`,
        ["--ry"]: `${vars.ry}deg`,
        ["--mx"]: `${vars.mx}%`,
        ["--my"]: `${vars.my}%`,
      }}
    >
      {children}
    </div>
  );
}

