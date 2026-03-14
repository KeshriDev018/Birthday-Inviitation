import { motion } from "framer-motion";
import babyPortrait from "@/assets/baby-portrait.jpg";
import GoldDivider from "./GoldDivider";
import SparkleParticles from "./SparkleParticles";

const months = [
  { month: 1, caption: "Our little princess arrived and filled our hearts with joy." },
  { month: 2, caption: "Her first little smiles melted our hearts." },
  { month: 3, caption: "Learning to recognize the world around her." },
  { month: 4, caption: "More giggles, more cuddles." },
  { month: 5, caption: "Curious eyes discovering everything." },
  { month: 6, caption: "Half a year of pure happiness." },
  { month: 7, caption: "Our tiny explorer." },
  { month: 8, caption: "A little bundle of laughter." },
  { month: 9, caption: "Growing stronger and brighter." },
  { month: 10, caption: "Filling every moment with joy." },
  { month: 11, caption: "Our princess almost turns one." },
  { month: 12, caption: "The magical first year complete." },
];

import { quint } from "@/lib/animation";

const TimelineSection = () => {
  return (
    <section className="relative py-20 md:py-32 royal-bg overflow-hidden">
      <SparkleParticles count={15} />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: quint }}
        >
          <h2 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase gold-gradient-text">
            The First Year Journey
          </h2>
          <GoldDivider className="mt-6" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 timeline-line hidden md:block" />
          <div className="absolute left-6 top-0 bottom-0 timeline-line md:hidden" />

          {months.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={item.month}
                className={`relative flex items-start mb-16 md:mb-20 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.9, ease: quint, delay: 0.1 }}
              >
                {/* Dot on timeline */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full gold-gradient-bg z-10 mt-6" />

                {/* Content */}
                <div className={`ml-14 md:ml-0 md:w-[45%] ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"}`}>
                  <div className="polaroid-frame inline-block">
                    <img
                      src={babyPortrait}
                      alt={`Month ${item.month}`}
                      className="w-full max-w-[240px] aspect-[4/5] object-cover"
                    />
                  </div>
                  <p className="font-heading text-xs tracking-[0.25em] uppercase text-gold-mid mt-4 mb-2">
                    Month {item.month}
                  </p>
                  <p className="font-body text-sm text-muted-foreground italic leading-relaxed">
                    "{item.caption}"
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
