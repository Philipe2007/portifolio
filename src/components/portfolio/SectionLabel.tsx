import { motion } from "framer-motion";

export const SectionLabel = ({ number, label }: { number: string; label: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8 }}
    className="flex items-center gap-4 mb-8"
  >
    <span className="text-gold font-display italic text-sm">— {number}</span>
    <span className="text-xs uppercase tracking-wider-luxe text-foreground/60">{label}</span>
  </motion.div>
);
