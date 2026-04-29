import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";
import g1 from "@/assets/gallery1.jpg";
import g2 from "@/assets/gallery2.jpg";
import g3 from "@/assets/gallery3.jpg";
import g4 from "@/assets/gallery4.jpg";
import g5 from "@/assets/gallery5.jpg";

const items = [
  { src: g1, h: "row-span-2", alt: "Marble interior with golden light" },
  { src: g2, h: "row-span-1", alt: "Hands typing on keyboard in warm light" },
  { src: g5, h: "row-span-2", alt: "Architectural detail with brass" },
  { src: g3, h: "row-span-1", alt: "Code on monitor with bokeh" },
  { src: g4, h: "row-span-1", alt: "Luxury workspace flat lay" },
];

export const Gallery = () => (
  <section id="gallery" className="relative py-32 md:py-44 bg-obsidian-soft">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <SectionLabel number="04" label="The Gallery" />
      <h2 className="font-display text-4xl md:text-6xl text-beige max-w-2xl leading-[1.05] mb-20">
        Frames from the <em className="text-gold-gradient not-italic">studio</em>.
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-5">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden ${it.h}`}
          >
            <img
              src={it.src}
              alt={it.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-[1800ms] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-obsidian/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute inset-0 ring-1 ring-inset ring-gold/0 group-hover:ring-gold/40 transition-all duration-700" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
