import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const ConfettiPiece = ({ x, y, angle, distance, duration, color }: any) => {
  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
        width: 8,
        height: 8,
        background: color,
      }}
      initial={{ x: 0, y: 0, opacity: 1, rotate: Math.random() * 360 }}
      animate={{
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        opacity: 0,
        rotate: Math.random() * 720,
      }}
      transition={{ duration, ease: "easeOut" }}
    />
  );
};

const ConfettiCannon = ({ trigger }: { trigger: boolean }) => {
  const [pieces, setPieces] = useState<any[]>([]);

  useEffect(() => {
    if (trigger) {
      const newPieces = Array.from({ length: 100 }).map((_, i) => ({
        id: i + Math.random(),
        angle: Math.random() * Math.PI * 2,
        distance: Math.random() * 200 + 50,
        duration: Math.random() * 2 + 1,
        color: ["#ffbe0b", "#fb5607", "#ff006e", "#8338ec", "#3a86ff"][i % 5],
      }));
      setPieces(newPieces);
      setTimeout(() => setPieces([]), 3000);
    }
  }, [trigger]);

  return (
    <div className="absolute inset-0 pointer-events-none z-50">
      {pieces.map((p) => (
        <ConfettiPiece key={p.id} {...p} />
      ))}
    </div>
  );
};

export default ConfettiCannon;
