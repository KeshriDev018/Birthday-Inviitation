import { motion } from "framer-motion";
import GoldDivider from "./GoldDivider";

import { quint } from "@/lib/animation";

const FamilySection = () => {
  return (
    <section
      className="relative py-20 md:py-32 overflow-hidden"
      style={{
        background: "radial-gradient(circle at 50% 50%, #FFFBF2, #F0EBD8)",
      }}
    >
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: quint }}
        >
          <h2 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase gold-gradient-text mb-4">
            With Love From Her Proud Parents
          </h2>
          <GoldDivider className="mb-12" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {[
            { name: "Neha Keshri", role: "Mother" },
            { name: "Abhimanyu Keshri", role: "Father" },
          ].map((parent, i) => (
            <motion.div
              key={parent.name}
              className="p-8 rounded-sm"
              style={{
                border: "1px solid hsl(43 74% 49% / 0.3)",
                boxShadow: "var(--shadow-card)",
                background: "hsl(40 33% 97% / 0.8)",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: quint, delay: i * 0.2 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "var(--shadow-card-hover)",
              }}
            >
              <p className="font-heading text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
                {parent.role}
              </p>
              <p className="font-display text-3xl md:text-4xl gold-gradient-text">
                {parent.name}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="font-body text-base md:text-lg text-muted-foreground leading-relaxed italic"
          style={{ textWrap: "pretty" } as React.CSSProperties}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          "Our hearts grew fuller the day our little princess came into our
          lives. Every smile, every giggle, every tiny step has made this year
          unforgettable."
        </motion.p>
      </div>
    </section>
  );
};

export default FamilySection;
