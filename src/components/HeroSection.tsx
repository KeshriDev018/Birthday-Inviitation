import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import babyPortrait from "@/assets/profile.png";
import GoldDivider from "./GoldDivider";
import SparkleParticles from "./SparkleParticles";
import Balloons from "./Balloons";
import { quint } from "@/lib/animation";
import CrownIcon from "./CrownIcon";

interface HeroSectionProps {
  onEnter: () => void;
}

const HeroSection = ({ onEnter }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background: colorful sky + soft palace vibe */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(255, 192, 203, 0.45), transparent 55%), radial-gradient(circle at 85% 30%, rgba(186, 85, 211, 0.28), transparent 60%), radial-gradient(circle at 50% 80%, rgba(252, 246, 186, 0.28), transparent 55%), linear-gradient(180deg, rgba(210, 190, 255, 0.55), rgba(255, 226, 240, 0.55), rgba(252, 246, 186, 0.35))",
          }}
        />
        <div className="absolute inset-0 royal-bg opacity-55" />
      </div>

      <Balloons />
      <SparkleParticles count={45} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Photo first on mobile */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: quint, delay: 0.2 }}
            style={{ animation: "float 6s ease-in-out infinite" }}
          >
            <div className="relative w-[22rem] h-[22rem] sm:w-[26rem] sm:h-[26rem] md:w-[30rem] md:h-[30rem]">
              {/* glow behind */}
              <div
                className="absolute inset-8 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(252,246,186,0.35), transparent 65%)",
                }}
              />

              {/* Crown */}
              <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 z-20">
                <CrownIcon />
              </div>

              {/* Photo (no frame) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  borderRadius: "1.25rem",
                  border: "1px solid hsl(var(--gold-mid) / 0.35)",
                  boxShadow: "var(--shadow-royal)",
                  background: "hsl(40 33% 97% / 0.35)",
                }}
              >
                <img
                  src={babyPortrait}
                  alt="Princess Anvi"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "50% 35%" }}
                />
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            className="order-2 lg:order-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: quint, delay: 0.35 }}
          >
            <div
              className="inline-flex items-center justify-center lg:justify-start gap-2 px-4 py-2 rounded-sm mb-5"
              style={{
                border: "1px solid hsl(var(--gold-mid) / 0.25)",
                background: "hsl(40 33% 97% / 0.65)",
                backdropFilter: "blur(6px)",
              }}
            >
              <span className="font-heading text-[10px] sm:text-xs tracking-[0.32em] uppercase text-muted-foreground">
                First Birthday Celebration
              </span>
            </div>

            <motion.h1
              className="font-heading text-3xl sm:text-4xl md:text-5xl tracking-[0.12em] uppercase gold-gradient-text"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: quint, delay: 0.5 }}
            >
              One Year of Wonder
            </motion.h1>

            <div className="mt-5">
              <GoldDivider className="mx-auto lg:mx-0 opacity-90" />
            </div>

            <motion.p
              className="font-display text-5xl sm:text-6xl md:text-7xl gold-gradient-text mt-5"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: quint, delay: 0.65 }}
            >
              Princess Anvi Keshri
            </motion.p>

            <motion.p
              className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed mt-6 max-w-xl mx-auto lg:mx-0"
              style={{ textWrap: "pretty" } as React.CSSProperties}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.85 }}
            >
              One tiny heartbeat changed everything — and now we’re celebrating
              12 months of cuddles, giggles, and unforgettable moments. Come
              join us as we celebrate Anvi’s first birthday.
            </motion.p>

            <motion.p
              className="font-heading text-xs sm:text-sm tracking-[0.2em] uppercase mt-6"
              style={{ color: "hsl(var(--gold-dark) / 0.75)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.05 }}
            >
              With love, Neha Keshri & Abhimanyu Keshri
            </motion.p>

            <motion.button
              className="btn-royal mt-8 w-full sm:w-auto relative overflow-hidden"
              onClick={onEnter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.8 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Enter the Birthday Party</span>
              <span
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 animate-shimmer"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(252,246,186,0.35), transparent)",
                }}
              />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
