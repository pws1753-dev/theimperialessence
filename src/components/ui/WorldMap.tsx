"use client";

import React from "react";
import Image from "next/image";

interface MapProps {
  dots?: Array<{
    start: { lat: number; lng: number; label?: string };
    end: { lat: number; lng: number; label?: string };
  }>;
  lineColor?: string;
  theme?: "dark" | "light";
}

export function WorldMap({
  dots = [],
  lineColor = "#D4AF37",
  theme = "light"
}: MapProps) {
  const isDark = theme === "dark";

  const projectPoint = (lat: number, lng: number) => {
    const x = (lng + 180) * (800 / 360);
    const y = (90 - lat) * (400 / 180);
    return { x, y };
  };

  const createCurvedPath = (
    start: { x: number; y: number },
    end: { x: number; y: number }
  ) => {
    const midX = (start.x + end.x) / 2;
    const midY = Math.min(start.y, end.y) - 40;
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  return (
    <div className={`w-full h-full min-h-[380px] lg:min-h-[460px] rounded-3xl relative overflow-hidden font-sans border ${isDark ? 'border-white/15 bg-[#1f190f]' : 'border-[#d4af37]/35 bg-white'} shadow-sm flex items-center justify-center`}>
      {/* Pre-generated static dotted world map */}
      <Image
        src={isDark ? "/images/world-map-dark.webp" : "/images/world-map-light.webp"}
        className="h-full w-full [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] pointer-events-none select-none object-cover"
        alt="Imperial Essence Trading LLC Global Trade Routes"
        height={400}
        width={800}
        sizes="(max-width: 1280px) 100vw, 1180px"
        draggable={false}
      />

      <svg
        viewBox="0 0 800 400"
        className="w-full h-full absolute inset-0 pointer-events-none select-none"
      >
        <defs>
          <linearGradient id="trade-path-gradient-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.2" />
            <stop offset="50%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Animated Curved Trade Routes */}
        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);
          return (
            <g key={`path-group-${i}`}>
              <path
                d={createCurvedPath(startPoint, endPoint)}
                fill="none"
                stroke="url(#trade-path-gradient-gold)"
                strokeWidth="2.5"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="1"
                className="world-map-route"
                style={{ animationDelay: `${0.3 * i}s` }}
              />
            </g>
          );
        })}

        {/* Pulsing Location Markers */}
        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);
          return (
            <g key={`points-group-${i}`}>
              {/* Dubai Origin Point */}
              {i === 0 && (
                <g key="origin-dubai">
                  <circle
                    cx={startPoint.x}
                    cy={startPoint.y}
                    r="5"
                    fill="#D4AF37"
                  />
                  <circle
                    cx={startPoint.x}
                    cy={startPoint.y}
                    r="5"
                    fill="#D4AF37"
                    opacity="0.6"
                  >
                    <animate
                      attributeName="r"
                      from="5"
                      to="16"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      from="0.8"
                      to="0"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <text
                    x={startPoint.x}
                    y={startPoint.y - 12}
                    fill="#B8860B"
                    fontSize="11"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    Dubai (HQ)
                  </text>
                </g>
              )}

              {/* Destination Point */}
              <g key={`end-${i}`}>
                <circle
                  cx={endPoint.x}
                  cy={endPoint.y}
                  r="4"
                  fill={isDark ? "#FFFFFF" : "#071321"}
                />
                <circle
                  cx={endPoint.x}
                  cy={endPoint.y}
                  r="4"
                  fill="#D4AF37"
                  opacity="0.5"
                >
                  <animate
                    attributeName="r"
                    from="4"
                    to="12"
                    dur="1.8s"
                    begin={`${i * 0.2}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.6"
                    to="0"
                    dur="1.8s"
                    begin={`${i * 0.2}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                {dot.end.label && (
                  <text
                    x={endPoint.x}
                    y={endPoint.y + 14}
                    fill={isDark ? "#FFFFFF" : "#071321"}
                    fontSize="9"
                    fontWeight="bold"
                    opacity="0.9"
                    textAnchor="middle"
                  >
                    {dot.end.label}
                  </text>
                )}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
