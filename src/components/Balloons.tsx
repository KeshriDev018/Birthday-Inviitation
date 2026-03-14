import { motion } from "framer-motion";
import { useMemo } from "react";

const balloonColors = [
  "#ffbe0b", // Amber
  "#fb5607", // Orange Pantone
  "#ff006e", // Magenta Crayola
  "#8338ec", // Blue Violet Color Wheel
  "#3a86ff", // Azure
];

const Balloon = ({
  size,
  x,
  y,
  duration,
  delay,
  color,
}: {
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  color: string;
}) => {
  return (
    <motion.div
      className="absolute bottom-[-100px]"
      style={{
        left: `${x}%`,
        width: size,
        height: size * 1.2,
      }}
      initial={{ y: 0, opacity: 0.8 }}
      animate={{
        y: -y,
        opacity: [0.8, 1, 1, 0],
      }}
      transition={{
        duration,
        delay,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: 2,
      }}
    >
      <div
        className="w-full h-full rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${color}, #0005)`,
          filter: "blur(1px)",
        }}
      />
      <div
        className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2"
        style={{
          borderBottom: `2px solid ${color}`,
          borderRight: `2px solid ${color}`,
          transform: "rotate(45deg)",
        }}
      />
    </motion.div>
  );
};

const Balloons = ({ count = 15 }) => {
  const balloons = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      size: Math.random() * 40 + 30,
      x: Math.random() * 100,
      y: window.innerHeight + 100,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      color: balloonColors[i % balloonColors.length],
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      {balloons.map((b) => (
        <Balloon key={b.id} {...b} />
      ))}
    </div>
  );
};

export default Balloons;
