import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import aboutImg from "@/assets/about.jpg";
import { SectionLabel } from "./SectionLabel";

export const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 gradient-radial pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 md:gap-20 items-center">
        <div ref={ref} className="md:col-span-5 relative">
          <motion.div style={{ y }} className="relative aspect-[3/4] overflow-hidden">
            <img
              src={aboutImg}
              alt="Portrait of Philipe Nelly in warm light"
              loading="lazy"
              width={900}
              height={1200}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-gold/20" />
          </motion.div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-gold/40 hidden md:block" />
        </div>

        <div className="md:col-span-7">
          <SectionLabel number="01" label="FIRST MY INTRO AS ME" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-display text-4xl md:text-6xl leading-[1.05] text-beige mb-8"
          >
            Philipe Nelly
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-6 text-foreground/75 leading-relaxed font-light max-w-xl"
          >
            <p>
              A software developer dedicated to building modern, scalable, and
              user-focused digital solutions — clean, efficient web applications
              that pair strong performance with elegant design.
            </p>
            <p>
              Driven by a deep passion for technology and creativity, he transforms
              ideas into powerful, visually refined digital products. The work
              reflects attention to detail, precision, and a commitment to
              high-quality results.
            </p>
            <p>
              Blending modern tools — React, Node.js, and database technologies —
              he crafts solutions that are both functional and impactful, focused
              on seamless user experiences atop robust, scalable systems. Driven
              by innovation and continuous learning, Philipe builds digital
              experiences that stand out and meet real-world needs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.35 }}
            className="mt-16 pt-10 border-t border-border"
          >
            <div className="text-xs uppercase tracking-luxe text-foreground/60 mb-5">Skills & Technologies</div>
            <div className="flex flex-wrap gap-2.5">
              {["MongoDB", "MySQL", "Node.js", "PHP", "Flutter", "Blockchain", "AI Prompting"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-1.5 text-xs uppercase tracking-luxe text-beige border border-gold/30 hover:border-gold/70 hover:text-gold transition-colors duration-500"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="grid grid-cols-3 gap-8 mt-12 pt-10 border-t border-border"
          >
            {[
              { n: "04+", l: "Years" },
              { n: "60+", l: "Projects" },
              { n: "", l: "" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl md:text-4xl text-gold-gradient">{s.n}</div>
                <div className="text-xs uppercase tracking-luxe text-foreground/60 mt-2">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
