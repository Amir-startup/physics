"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface KineticSectionCardProps {
  children: ReactNode;
  direction?: "left" | "right";
  maxTilt?: number;
  className?: string;
}

/**
 * Scroll-driven tilted floating card container that reproduces the kinetic
 * deck motion from the reference video: cards glide in tilted over the giant
 * background typography, smoothly straighten to 0deg in the reading zone,
 * and tilt softly as they scroll past.
 */
export function KineticSectionCard({
  children,
  direction = "left",
  maxTilt = 4.2,
  className = "",
}: KineticSectionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateTransform = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const center = rect.top + rect.height / 2;
      // Normalized distance from viewport center: -1 (above) to +1 (below)
      const rawOffset = (center - vh / 2) / (vh * 0.85);
      const clamped = Math.max(-1.25, Math.min(1.25, rawOffset));

      // Flat dead-zone in the middle so reading/clicking is rock-steady
      const deadZone = 0.24;
      let active = 0;
      if (Math.abs(clamped) > deadZone) {
        active =
          (Math.abs(clamped) - deadZone) / (1.25 - deadZone) *
          Math.sign(clamped);
      }

      const sign = direction === "left" ? -1 : 1;
      const rotateDeg = active * maxTilt * sign;
      const scale = 1 - Math.abs(active) * 0.055;
      const translateY = active * 22;

      el.style.transform = `perspective(1600px) translate3d(0, ${translateY.toFixed(
        2
      )}px, 0) rotateZ(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTransform);
    };

    updateTransform();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [direction, maxTilt]);

  return (
    <div
      ref={cardRef}
      style={{ willChange: "transform" }}
      className={`transition-shadow duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
