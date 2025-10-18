import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-horizontal.png";


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed  top-0 left-0 right-0 z-50 transition-all duration-300 bg-background ${
        isScrolled ? "shadow-md" : "shadow-sm"
      }`}
      style={{ height: "72px" }}
    >
      <div className="container  mx-auto h-full flex items-center justify-between px-8 max-w-screen-xl">
        {/* Logo */}
        <Link to="/" className="flex flex-col">
          <img
                      src={logo}
                      alt="KoldPwr Logo"
                      className="object-cover h-12"
                    />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative text-sm font-inter font-medium transition-colors duration-200 ${
                isActive(link.path) ? "text-foreground" : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary" />
              )}
              {!isActive(link.path) && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary scale-x-0 hover:scale-x-100 transition-transform duration-300 origin-left" />
              )}
            </Link>
          ))}
          <Button asChild variant="default" size="sm" className="bg-primary text-primary-foreground hover:shadow-[0_4px_16px_hsla(43,51%,60%,0.2)] transition-shadow">
            <Link to="/contact">Get a Quote</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-t border-border shadow-md">
          <div className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-inter py-2 ${
                  isActive(link.path) ? "text-primary font-semibold" : "text-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Button asChild variant="default" className="bg-primary text-primary-foreground">
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                Get a Quote
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
