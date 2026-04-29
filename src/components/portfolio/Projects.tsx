import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";
import p1 from "@/assets/project1.jpg";
import p2 from "@/assets/project2.jpg";
import p3 from "@/assets/project3.jpg";

const projects = [
  {
    n: "Suite I",
    title: "KIKI Fashion",
    desc: "A bespoke stock management system for a modern fashion house — real-time inventory, effortless restocks, and analytics rendered with the quiet precision of a private ledger. The signature engagement of the atelier.",
    stack: ["React", "TypeScript", "Supabase", "Tailwind"],
    img: p2,
  },
  {
    n: "Suite II",
    title: "Krizzon The African LTD",
    desc: "A digital identity for a pan-African enterprise — composed with editorial restraint, engineered for scale, and finished with the warmth of its heritage.",
    stack: ["React", "TypeScript", "Tailwind", "Supabase"],
    img: p1,
  },
  {
    n: "Suite III",
    title: "Cargo LTD",
    desc: "A logistics platform tailored for a freight house — shipment tracking, client dashboards, and operations rendered with the calm precision of a private ledger.(this was learning not hosted Project)",
    stack: ["React", "TypeScript", "Node", "Postgres"],
    img: p3,
  },
    {
    n: "Suite IV",
    title: "Car parking Management System LTD",
    desc: "this car parking management system that helps in parkings to manage reserved parkings and shows available spots ",
    stack: ["React", "TypeScript", "Node", "Mysql"],
    img: p1,
  },
];

export const Projects = () => (
  <section id="work" className="relative py-32 md:py-44 bg-obsidian-soft">
    <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
      <SectionLabel number="02" label="Selected Suites" />
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <h2 className="font-display text-4xl md:text-6xl text-beige max-w-2xl leading-[1.05]">
          A residence of <em className="text-gold-gradient not-italic">curated</em> works.
        </h2>
        <p className="text-foreground/60 max-w-sm font-light">
          Three signature engagements — led by KIKI Fashion, the atelier's flagship suite. Other commissions are presently in atelier.
        </p>
      </div>
    </div>

    <div className="space-y-32 md:space-y-44">
      {projects.map((p, i) => (
        <motion.article
          key={p.title}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className={`max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-10 md:gap-16 items-center ${
            i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
          }`}
        >
          <a href="#contact" className="group md:col-span-7 block relative overflow-hidden aspect-[4/3] shadow-luxe">
            <img
              src={p.img}
              alt={p.title}
              loading="lazy"
              width={1600}
              height={1100}
              className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-obsidian/0 transition-colors duration-700" />
            <div className="absolute bottom-6 right-6 text-[10px] uppercase tracking-luxe text-beige bg-obsidian/60 backdrop-blur px-4 py-2 border border-gold/30">
              View Suite →
            </div>
          </a>

          <div className="md:col-span-5">
            <span className="font-display italic text-gold text-sm">— {p.n}</span>
            <h3 className="font-display text-3xl md:text-5xl text-beige mt-3 mb-5 leading-tight">{p.title}</h3>
            <p className="text-foreground/70 font-light leading-relaxed mb-8">{p.desc}</p>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <span key={t} className="text-[10px] uppercase tracking-luxe border border-border px-3 py-1.5 text-foreground/70">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </section>
);
