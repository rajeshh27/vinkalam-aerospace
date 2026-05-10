import React from "react";
import { ArrowUpRight, Briefcase, Building2, ShieldCheck } from "lucide-react";
import TiltCard from "./TiltCard";

const stats = [
  { icon: <Briefcase size={16} />, label: "Core services", value: "06" },
  { icon: <Building2 size={16} />, label: "Industries served", value: "08" },
  { icon: <ShieldCheck size={16} />, label: "Safety first", value: "100%" },
];

export default function HeroStats() {
  return (
    <div className="hero-stats">
      <div className="hero-pointer" aria-hidden="true">
        <div className="hero-pointer-line" />
        <div className="hero-pointer-dot" />
      </div>

      <div className="hero-cards">
        {stats.map((s) => (
          <TiltCard key={s.label} className="hero-glass-card glass">
            <div className="hero-card-top">
              <div className="hero-card-icon">{s.icon}</div>
              <div className="hero-card-arrow">
                <ArrowUpRight size={16} />
              </div>
            </div>
            <div className="hero-card-value">{s.value}</div>
            <div className="hero-card-label">{s.label}</div>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}

