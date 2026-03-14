import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import babyPortrait from "@/assets/baby-portrait.jpg";
import GoldDivider from "./GoldDivider";

import { quint } from "@/lib/animation";

// Using the same placeholder for all; user will replace with real photos
const galleryImages = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  src: babyPortrait,
  alt: `Princess Anvi - Photo ${i + 1}`,
  aspect: i % 3 === 0 ? "aspect-square" : i % 3 === 1 ? "aspect-[4/5]" : "aspect-[3/4]",
}));

const GallerySection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="relative py-20 md:py-32 royal-bg overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: quint }}
        >
          <h2 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase gold-gradient-text">
            Royal Photo Gallery
          </h2>
          <GoldDivider className="mt-6" />
        </motion.div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              className="break-inside-avoid polaroid-frame cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: quint }}
              whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              onClick={() => setSelected(img.id)}
            >
              <img src={img.src} alt={img.alt} className={`w-full ${img.aspect} object-cover`} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: "rgba(26,20,37,0.92)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.button
              className="absolute top-6 right-6 text-gold-light"
              whileHover={{ scale: 1.1 }}
              onClick={() => setSelected(null)}
            >
              <X size={28} />
            </motion.button>
            <motion.img
              src={galleryImages[selected].src}
              alt={galleryImages[selected].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-sm"
              style={{ border: "1px solid rgba(184,134,11,0.3)" }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: quint }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
