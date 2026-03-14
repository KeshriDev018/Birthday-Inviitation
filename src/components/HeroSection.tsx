import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import babyPortrait from "@/assets/baby-portrait.jpg";
import goldFrame from "@/assets/gold-frame.png";
import GoldDivider from "./GoldDivider";
import SparkleParticles from "./SparkleParticles";
import { quint } from "@/lib/animation";

interface HeroSectionProps {
  onEnter: () => void;
}

const HeroSection = ({ onEnter }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 royal-bg opacity-80" />
      </div>

      <SparkleParticles count={30} />

      <motion.div
        className="relative z-10 flex flex-col items-center px-6 text-center max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: quint, delay: 0.3 }}
      >
        <motion.p
          className="font-heading text-xs md:text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          By Royal Decree
        </motion.p>

        <motion.h1
          className="font-heading text-2xl md:text-4xl lg:text-5xl tracking-[0.15em] uppercase gold-gradient-text mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.2, ease: quint }}
        >
          Her Royal Highness Turns One
        </motion.h1>

        <GoldDivider className="my-6" />

        <motion.p
          className="font-display text-4xl md:text-6xl lg:text-7xl gold-gradient-text mb-2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 1.2, ease: quint }}
        >
          Princess Anvi Keshri
        </motion.p>

        {/* Baby portrait with gold frame */}
        <motion.div
          className="relative my-8 md:my-12"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 1.5, ease: quint }}
        >
          <div className="relative w-56 h-56 md:w-72 md:h-72">
            <img
              src={goldFrame}
              alt=""
              className="absolute inset-[-30%] w-[160%] h-[160%] object-contain z-10 pointer-events-none"
            />
            <img
              src={babyPortrait}
              alt="Princess Anvi Keshri"
              className="w-full h-full object-cover rounded-sm"
            />
          </div>
        </motion.div>

        <motion.p
          className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mb-10"
          style={{ textWrap: "pretty" } as React.CSSProperties}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
        >
          A year ago, our lives were blessed with the arrival of our little princess.
          Today we celebrate the magical journey of her first year.
        </motion.p>

        <motion.button
          className="btn-royal"
          onClick={onEnter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          Enter the Celebration
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
