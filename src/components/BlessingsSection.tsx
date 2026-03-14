import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import GoldDivider from "./GoldDivider";

import { quint } from "@/lib/animation";

interface Blessing {
  name: string;
  message: string;
}

const BlessingsSection = () => {
  const [blessings, setBlessings] = useState<Blessing[]>([
    {
      name: "Royal Court",
      message:
        "May Princess Anvi be blessed with joy, health, and endless love throughout her life.",
    },
  ]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [showBurst, setShowBurst] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setBlessings((prev) => [
      { name: name.trim(), message: message.trim() },
      ...prev,
    ]);
    setName("");
    setMessage("");
    setShowBurst(true);
    setTimeout(() => setShowBurst(false), 1500);
  };

  return (
    <section
      className="relative py-20 md:py-32 overflow-hidden"
      style={{
        background: "radial-gradient(circle at 50% 50%, #FFFBF2, #F0EBD8)",
      }}
    >
      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: quint }}
        >
          <h2 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase gold-gradient-text">
            Blessings for the Princess
          </h2>
          <GoldDivider className="mt-6" />
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="relative max-w-md mx-auto mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: quint }}
        >
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 font-body text-sm rounded-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none"
            style={{ border: "1px solid hsl(43 74% 49% / 0.3)" }}
          />
          <textarea
            placeholder="Your blessing for Princess Anvi..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 font-body text-sm rounded-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none resize-none"
            style={{ border: "1px solid hsl(43 74% 49% / 0.3)" }}
          />
          <button type="submit" className="btn-royal w-full">
            Send Your Blessing
          </button>

          {/* Gold dust burst */}
          {showBurst && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-gold-light"
                  style={{
                    left: "50%",
                    top: "50%",
                    animation: `sparkle-float 1s ease-out ${i * 0.05}s forwards`,
                    transform: `translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px)`,
                  }}
                />
              ))}
            </div>
          )}
        </motion.form>

        {/* Blessing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence initial={false}>
            {blessings.map((b, i) => (
              <motion.div
                key={`${b.name}-${i}`}
                className="p-6 rounded-sm"
                style={{
                  border: "1px solid hsl(43 74% 49% / 0.2)",
                  background: "hsl(40 33% 97% / 0.7)",
                  boxShadow: "var(--shadow-card-sm)",
                }}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: quint }}
                whileHover={{ y: -4, boxShadow: "var(--shadow-card)" }}
              >
                <p className="font-body text-sm text-muted-foreground italic leading-relaxed mb-4">
                  "{b.message}"
                </p>
                <p className="font-heading text-xs tracking-[0.2em] uppercase text-gold-dark text-right">
                  - {b.name}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default BlessingsSection;
