import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import SparkleParticles from "./SparkleParticles";
import GoldDivider from "./GoldDivider";

const TARGET_DATE = new Date("2026-03-28T20:00:00+05:30").getTime();

import { quint } from "@/lib/animation";

const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, TARGET_DATE - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section
      className="relative py-20 md:py-32 overflow-hidden"
      style={{ background: "#1a1425" }}
    >
      <SparkleParticles count={40} />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          className="font-heading text-xl md:text-2xl tracking-[0.2em] uppercase mb-4"
          style={{ color: "#BF953F" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: quint }}
        >
          The Royal Celebration Begins In
        </motion.h2>

        <GoldDivider className="mb-12 opacity-50" />

        <div className="flex justify-center gap-4 md:gap-8">
          {units.map((u, i) => (
            <motion.div
              key={u.label}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: quint }}
            >
              <div
                className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center rounded-sm mb-2"
                style={{
                  border: "1px solid rgba(184,134,11,0.3)",
                  background: "rgba(184,134,11,0.05)",
                  overflow: "hidden",
                }}
              >
                <motion.span
                  key={u.value}
                  className="font-heading text-2xl md:text-4xl"
                  style={{
                    color: "#FCF6BA",
                    fontVariantNumeric: "tabular-nums",
                  }}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ ease: "easeOut", duration: 0.4 }}
                >
                  {String(u.value).padStart(2, "0")}
                </motion.span>
              </div>
              <span
                className="font-heading text-[9px] md:text-[10px] tracking-[0.3em] uppercase"
                style={{ color: "rgba(184,134,11,0.6)" }}
              >
                {u.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountdownSection;
