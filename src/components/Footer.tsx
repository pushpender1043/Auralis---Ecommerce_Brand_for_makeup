import { Link } from "react-router-dom";
import { Instagram, Twitter, ArrowUpRight } from "lucide-react";
import auralisLogo from "@/assets/auralis-logo.png";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2.5 mb-3">
            <img src={auralisLogo} alt="Auralis" className="w-8 h-8" />
            <span className="font-display text-xl tracking-[0.15em] text-foreground">AURALIS</span>
          </Link>
          <p className="font-body text-xs text-muted-foreground leading-relaxed">
            Weightless beauty born from the earth. Organic, cruelty-free, and endlessly refillable.
          </p>
        </div>

        <div>
          <h4 className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4 font-medium">Shop</h4>
          <ul className="space-y-2.5">
            {["Lips", "Eyes", "Face", "Cheeks"].map((c) => (
              <li key={c}>
                <Link to="/shop" className="group/link inline-flex items-center gap-1 font-body text-sm text-foreground/70 hover:text-primary transition-all duration-300">
                  <span className="underline-reveal">{c}</span>
                  <ArrowUpRight size={12} className="opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4 font-medium">Company</h4>
          <ul className="space-y-2.5">
            {[{ label: "About", to: "/about" }, { label: "Contact", to: "/about" }, { label: "Careers", to: "/about" }].map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="group/link inline-flex items-center gap-1 font-body text-sm text-foreground/70 hover:text-primary transition-all duration-300">
                  <span className="underline-reveal">{l.label}</span>
                  <ArrowUpRight size={12} className="opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4 font-medium">Follow Us</h4>
          <div className="flex gap-3">
            <a href="#" className="p-2.5 rounded-xl border border-border text-foreground/40 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-300">
              <Instagram size={16} />
            </a>
            <a href="#" className="p-2.5 rounded-xl border border-border text-foreground/40 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-300">
              <Twitter size={16} />
            </a>
          </div>
          <p className="mt-6 font-body text-xs text-muted-foreground">hello@auralis.com</p>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-border text-center">
        <p className="font-body text-[10px] text-muted-foreground tracking-widest uppercase">
          © 2026 Auralis · Weightless Beauty · All rights reserved
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
