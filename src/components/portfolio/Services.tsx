import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";
import { Compass, Gem, Layers, Sparkles } from "lucide-react";

const services = [
  { icon: Gem, title: "Bespoke Web Design", desc: "Editorial, brand-defining websites built without compromise." },
  { icon: Layers, title: "Full-Stack Engineering", desc: "Resilient applications. Considered architecture. Quiet performance." },
  { icon: Compass, title: "Product Strategy", desc: "Clarity for founders — from first sketch to launched suite." },
  { icon: Sparkles, title: "Motion & Interaction", desc: "Choreographed micro-moments that feel inevitable, never showy." },
];

export const Services = () => (
  <section id="services" className="relative py-32 md:py-44">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <SectionLabel number="03" label="The Offerings" />
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
        <h2 className="font-display text-4xl md:text-6xl text-beige max-w-2xl leading-[1.05]">
          Services, presented as <em className="text-gold-gradient not-italic">offerings</em>.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="group relative bg-background p-10 md:p-12 hover:bg-obsidian-soft transition-colors duration-700"
          >
            <s.icon className="w-8 h-8 text-gold mb-8 transition-transform duration-700 group-hover:scale-110" strokeWidth={1} />
            <h3 className="font-display text-2xl text-beige mb-3">{s.title}</h3>
            <p className="text-sm text-foreground/65 font-light leading-relaxed">{s.desc}</p>
            <div className="absolute bottom-0 left-0 h-px w-0 bg-gold-gradient group-hover:w-full transition-all duration-1000" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
