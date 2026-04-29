import { Github, Mail, Facebook, Instagram } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-border bg-obsidian">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <div className="grid md:grid-cols-3 gap-12 items-start">
        <div>
          <div className="font-display text-2xl tracking-wide mb-4">
            Philipe<span className="text-gold">.</span>Nelly
          </div>
          <p className="text-sm text-foreground/55 font-light max-w-xs leading-relaxed">
            Crafting premium digital experiences from a small studio, for clients who care.
          </p>
          <p>
            call: 0791389281
          </p>
        </div>

        <div>
          <div className="text-[10px] uppercase tracking-luxe text-foreground/50 mb-4">Atelier</div>
          <ul className="space-y-2 text-sm text-foreground/75">
            <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
            <li><a href="#work" className="hover:text-gold transition-colors">Selected Work</a></li>
            <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
            <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <div className="text-[10px] uppercase tracking-luxe text-foreground/50 mb-4">Elsewhere</div>
          <div className="flex gap-4">
            {[
              { Icon: Github, href: "https://github.com/Philipe2007", label: "GitHub" },
              { Icon: Facebook, href: "https://web.facebook.com/drphilipnelly.dukuzumuremy/", label: "Facebook" },
              { Icon: Instagram, href: "https://instagram.com/he_is_philipe", label: "Instagram" },
              { Icon: Mail, href: "mailto:philipenelly88@gmail.com", label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="w-10 h-10 border border-border flex items-center justify-center text-foreground/70 hover:text-gold hover:border-gold/50 transition-all duration-500"
              >
                <Icon className="w-4 h-4" strokeWidth={1.2} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] uppercase tracking-luxe text-foreground/45">
        <div>© PHILIPE NELLY. ALL RIGHTS RESERVED.</div>
        <div className="font-display italic normal-case tracking-normal text-sm text-foreground/55">
          Crafted with patience.
        </div>
      </div>
    </div>
  </footer>
);