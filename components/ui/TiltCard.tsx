"use client";

import Tilt from "react-parallax-tilt";
import { useReducedMotion } from "motion/react";
import { cx } from "@/lib/cx";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  glare?: boolean;
  maxTilt?: number;
  scale?: number;
};

export function TiltCard({
  children,
  className,
  glare = true,
  maxTilt = 8,
  scale = 1.01,
}: TiltCardProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Tilt
      className={cx("transform-gpu [transform-style:preserve-3d]", className)}
      tiltMaxAngleX={maxTilt}
      tiltMaxAngleY={maxTilt}
      perspective={900}
      transitionSpeed={1200}
      scale={scale}
      glareEnable={glare}
      glareMaxOpacity={0.12}
      glareColor="#ffffff"
      glarePosition="all"
      glareBorderRadius="0.5rem"
      gyroscope={false}
    >
      {children}
    </Tilt>
  );
}
