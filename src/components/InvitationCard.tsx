import { motion } from "framer-motion";
import GoldDivider from "./GoldDivider";
import { Calendar, Clock, MapPin } from "lucide-react";

import { quint } from "@/lib/animation";

const InvitationCard = () => {
  return (
    <section className="relative py-20 md:py-32 royal-bg overflow-hidden">
      <div className="relative z-10 flex justify-center px-6">
        <motion.div
          className="invitation-card w-full p-8 md:p-12 flex flex-col items-center justify-center text-center rounded-sm"
          style={{ background: "radial-gradient(circle at 50% 30%, #FFFDF7, #F5F0E1)" }}
          initial={{ opacity: 0, scale: 0.9, rotateY: -5 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: quint }}
          whileHover={{ rotateY: 3, rotateX: -2, transition: { duration: 0.4 } }}
        >
          <p className="font-heading text-[10px] md:text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6">
            You Are Cordially Invited
          </p>

          <GoldDivider className="mb-6" />

          <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-4 max-w-sm">
            To celebrate the First Birthday of our beloved little princess
          </p>

          <h3 className="font-display text-4xl md:text-5xl gold-gradient-text mb-6">
            Anvi Keshri
          </h3>

          <GoldDivider className="mb-8" />

          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-center gap-3">
              <Calendar className="w-4 h-4 text-gold-mid" />
              <p className="font-heading text-sm tracking-[0.15em] uppercase text-foreground">
                March 28, 2026
              </p>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Clock className="w-4 h-4 text-gold-mid" />
              <p className="font-heading text-sm tracking-[0.15em] text-foreground" style={{ fontVariantNumeric: "tabular-nums" }}>
                8:00 PM
              </p>
            </div>
            <div className="flex items-center justify-center gap-3">
              <MapPin className="w-4 h-4 text-gold-mid" />
              <div>
                <p className="font-heading text-sm tracking-[0.1em] text-foreground">
                  Shri Govind International
                </p>
                <p className="font-body text-xs text-muted-foreground mt-1">
                  Ambedkar Chowk, Dehri On Sone
                </p>
              </div>
            </div>
          </div>

          <GoldDivider />
        </motion.div>
      </div>
    </section>
  );
};

export default InvitationCard;
