import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-light-surface border-t border-border" style={{ background: "hsl(var(--light-surface))" }}>
      <div className="container mx-auto px-8 py-12 max-w-screen-2xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-manrope font-bold text-lg mb-4 text-foreground">About KoldPwr</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              India's first ERP-traceable electronics packaging manufacturer. Engineered locally, trusted globally.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-manrope font-bold text-lg mb-4 text-foreground">Products</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products#esd-trays" className="text-muted-foreground hover:text-primary transition-colors">
                  ESD Trays & Clamshells
                </Link>
              </li>
              <li>
                <Link to="/products#mbb" className="text-muted-foreground hover:text-primary transition-colors">
                  Moisture Barrier Bags
                </Link>
              </li>
              <li>
                <Link to="/products#paste" className="text-muted-foreground hover:text-primary transition-colors">
                  Solder Paste & Flux Filling
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-manrope font-bold text-lg mb-4 text-foreground">Contact</h3>
            <address className="not-italic text-sm text-muted-foreground space-y-2">
              <p>Pune, Maharashtra, India</p>
              <p>
                <a href="mailto:info@koldpwr.com" className="hover:text-primary transition-colors">
                  info@koldpwr.com
                </a>
              </p>
              <p>
                <a href="tel:+911234567890" className="hover:text-primary transition-colors">
                  +91 12345 67890
                </a>
              </p>
              <p className="text-xs italic mt-2">Factory audits by appointment</p>
            </address>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-manrope font-bold text-lg mb-4 text-foreground">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2026 KOLDPWR Manufacturing Pvt Ltd · Made in India · Powered by Precision</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
