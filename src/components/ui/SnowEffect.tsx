"use client";

import { useState } from "react";

interface Snowflake {
  id: number;
  left: number;
  animationDuration: number;
  opacity: number;
  size: number;
  delay: number;
}

export default function SnowEffect() {
  const [snowflakes] = useState<Snowflake[]>(() => {
    const flakes: Snowflake[] = [];
    for (let i = 0; i < 50; i++) {
      flakes.push({
        id: i,
        left: Math.random() * 100,
        animationDuration: 5 + Math.random() * 10,
        opacity: 0.4 + Math.random() * 0.6,
        size: 3 + Math.random() * 8,
        delay: Math.random() * 5,
      });
    }
    return flakes;
  });

  return (
    <div
      id="christmas-snow"
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden print:hidden"
    >
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute animate-snowfall"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.animationDuration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: flake.opacity,
          }}
        >
          <div
            className="rounded-full bg-white"
            style={{
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              boxShadow: "0 0 10px rgba(255,255,255,0.8)",
            }}
          />
        </div>
      ))}
      <style jsx global>{`
        @keyframes snowfall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
          }
        }
        .animate-snowfall {
          animation: snowfall linear infinite;
        }
      `}</style>
    </div>
  );
}
