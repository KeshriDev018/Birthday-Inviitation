import { motion } from "framer-motion";
import GoldDivider from "./GoldDivider";
import SparkleParticles from "./SparkleParticles";

import { quint } from "@/lib/animation";

const ClosingSection = () => {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden" style={{ background: "#1a1425" }}>
      <SparkleParticles count={25} />
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <motion.p
          className="font-body text-base md:text-lg leading-relaxed italic mb-10"
          style={{ color: "rgba(255,251,242,0.8)", textWrap: "pretty" } as React.CSSProperties}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: quint }}
        >
          "One year ago, our world became brighter when our little princess arrived.
          Join us as we celebrate the magical journey of her first year."
        </motion.p>

        <GoldDivider className="mb-10 opacity-40" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="font-heading text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "rgba(184,134,11,0.6)" }}>
            With Love
          </p>
          <p className="font-display text-3xl md:text-4xl mb-1" style={{ color: "#BF953F" }}>
            Neha & Abhimanyu Keshri
          </p>
        </motion.div>

        <motion.div
          className="mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <p
            className="font-heading uppercase tracking-[0.3em]"
            style={{ fontSize: "10px", color: "rgba(184,134,11,0.35)" }}
          >
            Designed with love by Mama Ankit Keshri
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ClosingSection;
