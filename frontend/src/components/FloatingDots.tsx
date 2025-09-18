import React from "react";

const FloatingDots: React.FC = () => {
  const dots = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    color: [
      "bg-pink-400",
      "bg-blue-400",
      "bg-yellow-400",
      "bg-green-400",
      "bg-purple-400",
    ][i % 5],
    size: ["w-2 h-2", "w-3 h-3", "w-4 h-4"][i % 3],
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 4}s`,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {dots.map((dot) => (
        <div
          key={dot.id}
          className={`absolute rounded-full ${dot.color} ${dot.size} opacity-30 animate-bounce`}
          style={{
            left: dot.left,
            top: dot.top,
            animationDelay: dot.animationDelay,
            animationDuration: "3s",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingDots;
