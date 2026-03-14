import { motion, AnimatePresence } from "framer-motion";

interface RoyalCurtainProps {
  isOpen: boolean;
  onComplete: () => void;
}

const curtainEase = [0.45, 0, 0.55, 1] as const;

const RoyalCurtain = ({ isOpen, onComplete }: RoyalCurtainProps) => {
  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 1.8, duration: 0.5 } }}
        >
          {/* Left curtain */}
          <motion.div
            className="w-1/2 h-full relative"
            style={{
              background: "linear-gradient(135deg, #2D1B33 0%, #1a0f20 50%, #2D1B33 100%)",
              boxShadow: "inset -20px 0 60px rgba(0,0,0,0.5)",
            }}
            initial={{ x: 0 }}
            exit={{ x: "-100%", transition: { duration: 2, ease: curtainEase as unknown as number[] } }}
          >
            <div className="absolute inset-0 opacity-10"
              style={{
                background: "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(184,134,11,0.1) 40px, rgba(184,134,11,0.1) 41px)",
              }}
            />
            <div className="absolute right-0 top-0 h-full w-8"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(184,134,11,0.15))",
              }}
            />
          </motion.div>

          {/* Right curtain */}
          <motion.div
            className="w-1/2 h-full relative"
            style={{
              background: "linear-gradient(225deg, #2D1B33 0%, #1a0f20 50%, #2D1B33 100%)",
              boxShadow: "inset 20px 0 60px rgba(0,0,0,0.5)",
            }}
            initial={{ x: 0 }}
            exit={{ x: "100%", transition: { duration: 2, ease: curtainEase as unknown as number[] } }}
          >
            <div className="absolute inset-0 opacity-10"
              style={{
                background: "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(184,134,11,0.1) 40px, rgba(184,134,11,0.1) 41px)",
              }}
            />
            <div className="absolute left-0 top-0 h-full w-8"
              style={{
                background: "linear-gradient(270deg, transparent, rgba(184,134,11,0.15))",
              }}
            />
          </motion.div>

          {/* Center seal */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            exit={{ opacity: 0, scale: 1.2, transition: { duration: 0.8 } }}
          >
            <div className="text-center">
              <p className="font-heading text-xs tracking-[0.4em] uppercase mb-3"
                style={{ color: "rgba(184,134,11,0.7)" }}>
                You are cordially invited
              </p>
              <h2 className="font-display text-4xl md:text-6xl"
                style={{ color: "#BF953F" }}>
                Princess Anvi
              </h2>
              <p className="font-heading text-xs tracking-[0.3em] uppercase mt-3"
                style={{ color: "rgba(184,134,11,0.5)" }}>
                Turns One
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RoyalCurtain;
