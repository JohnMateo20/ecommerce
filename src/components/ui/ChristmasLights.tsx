"use client";

export default function ChristmasLights() {
  const colors = [
    "#ff0000",
    "#00ff00",
    "#ffff00",
    "#0099ff",
    "#ff6600",
    "#ff00ff",
  ];
  const lights = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    delay: i * 0.2,
  }));

  return (
    <div
      id="christmas-lights"
      className="fixed top-0 left-0 right-0 z-40 pointer-events-none print:hidden"
    >
      {/* Cable */}
      <div className="w-full h-1 bg-green-800" />

      {/* Luces */}
      <div className="flex justify-between px-2 -mt-1">
        {lights.map((light) => (
          <div key={light.id} className="flex flex-col items-center">
            {/* Cable hacia la luz */}
            <div className="w-0.5 h-3 bg-green-800" />
            {/* Foco */}
            <div
              className="w-3 h-4 rounded-b-full animate-twinkle"
              style={{
                backgroundColor: light.color,
                boxShadow: `0 0 10px ${light.color}, 0 0 20px ${light.color}, 0 0 30px ${light.color}`,
                animationDelay: `${light.delay}s`,
              }}
            />
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes twinkle {
          0%,
          100% {
            opacity: 1;
            filter: brightness(1.2);
          }
          50% {
            opacity: 0.5;
            filter: brightness(0.8);
          }
        }
        .animate-twinkle {
          animation: twinkle 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
