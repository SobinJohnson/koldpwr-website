import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroBg from "@/assets/hero-bg.jpg";
import industryEms from "@/assets/industry-ems.jpg";
import industryEv from "@/assets/industry-ev.jpg";
import industrySemiconductor from "@/assets/industry-semiconductor.jpg";
import industryDefense from "@/assets/industry-defense.jpg";

const Index = () => {
  const [isVisible, setIsVisible] = useState(false);
  const kpiRef = useRef<HTMLDivElement>(null);
  const [kpiAnimated, setKpiAnimated] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !kpiAnimated) {
          setKpiAnimated(true);
        }
      },
      { threshold: 0.5 }
    );

    if (kpiRef.current) {
      observer.observe(kpiRef.current);
    }

    return () => observer.disconnect();
  }, [kpiAnimated]);

  const industries = [
    {
      title: "EMS / PCB Assembly",
      description: "Precision ESD packaging for SMT & reflow lines.",
      image: industryEms,
    },
    {
      title: "EV / Battery Modules",
      description: "Custom-fit trays for EV electronics.",
      image: industryEv,
    },
    {
      title: "Semiconductors",
      description: "Moisture-safe packaging for sensitive devices.",
      image: industrySemiconductor,
    },
    {
      title: "Defense / Aerospace",
      description: "Traceable packaging for high-value modules.",
      image: industryDefense,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative min-h-[80vh] mt-20 flex items-center justify-center overflow-hidden bg-background rounded-3xl"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.5)), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-8 max-w-screen-2xl z-10">
          <div className={`max-w-3xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-extrabold leading-tight mb-6 text-foreground">
              Powering India's Electronics Supply Chain.
            </h1>
            <p className="text-xl md:text-2xl font-inter font-medium  mb-8">
              Locally engineered. Globally trusted.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:shadow-[0_4px_16px_hsla(43,51%,60%,0.2)] transition-shadow">
                <Link to="/products">Explore Products</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground hover:shadow-[0_4px_16px_hsla(207,54%,50%,0.15)] transition-all">
                <Link to="/contact">Get a Quote</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-secondary" size={32} />
        </div>
      </section>

      {/* Advantage Map Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <h2 className="text-4xl md:text-5xl font-manrope font-extrabold text-center mb-4">
            The 2026 Advantage Map
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">Why choose KoldPwr</p>

          <div className="overflow-x-auto shadow-card rounded-xl">
            <table className="w-full border-collapse bg-card">
              <thead>
                <tr className="border-b-2 border-primary/20">
                  <th className="p-4 text-left font-grotesk text-sm text-foreground">Criteria</th>
                  <th className="p-4 text-left font-grotesk text-sm text-secondary bg-[hsl(207,54%,96%)]">KOLDPWR</th>
                  <th className="p-4 text-left font-grotesk text-sm text-foreground">India (Local)</th>
                  <th className="p-4 text-left font-grotesk text-sm text-foreground">China (Export)</th>
                  <th className="p-4 text-left font-grotesk text-sm text-foreground">Global (OEM)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Delivery Time", "2–3 days", "7–10 days", "10–15 days", "14–21 days"],
                  ["MOQ", "500–1000 pcs", "2000–5000", "5000+", "10,000+"],
                  ["Customization", "PCB/module-specific", "Limited", "Standard sizes", "High, costly"],
                  ["Traceability", "ERP batch-to-operator", "Manual", "None", "Partial ERP"],
                  ["Quality Control", "Automated QC + lab", "Visual/manual", "Inconsistent", "Certified stable"],
                  ["Technical Support", "On-site within 48 hrs", "Minimal/phone", "Remote/delayed", "Ticket-based"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-medium text-foreground">{row[0]}</td>
                    <td className="p-4 text-secondary font-semibold bg-[hsl(207,54%,96%)]">{row[1]}</td>
                    <td className="p-4 text-muted-foreground">{row[2]}</td>
                    <td className="p-4 text-muted-foreground">{row[3]}</td>
                    <td className="p-4 text-muted-foreground">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 bg-light-surface" style={{ background: "hsl(var(--light-surface))" }}>
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <h2 className="text-4xl md:text-5xl font-manrope font-extrabold text-center mb-16">
            Capabilities & Technology
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              "ERP-Integrated Production",
              "Automated QC & Lab Testing",
              "End-to-End Batch Traceability",
            ].map((capability, i) => (
              <div key={i} className="text-center p-8 bg-card rounded-xl border border-border shadow-soft hover:shadow-card transition-shadow">
                <h3 className="text-xl font-manrope font-bold mb-2">{capability}</h3>
              </div>
            ))}
          </div>

          {/* KPI Bar */}
          <div ref={kpiRef} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "2–3", label: "Day Dispatch" },
              { value: "<1%", label: "QC Rejection" },
              { value: "500", label: "MOQ" },
              { value: "100%", label: "ERP Traceable" },
            ].map((kpi, i) => (
              <div key={i} className={`text-center p-6 bg-card rounded-xl border border-primary/30 shadow-soft hover:shadow-card transition-shadow ${kpiAnimated ? "animate-count-up" : "opacity-0"}`}>
                <div className="text-4xl font-grotesk font-bold text-secondary mb-2">{kpi.value}</div>
                <div className="text-sm font-inter text-muted-foreground">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <h2 className="text-4xl md:text-5xl font-manrope font-extrabold text-center mb-16">
            Industries Served
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, i) => (
              <Link
                key={i}
                to="/products"
                className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:scale-105 shadow-soft hover:shadow-elevated"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={industry.image}
                    alt={industry.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-manrope font-bold text-lg mb-2 text-foreground">{industry.title}</h3>
                  <p className="text-sm text-muted-foreground">{industry.description}</p>
                </div>
                <div className="absolute inset-0 border-2 border-secondary opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Make in India CTA */}
      <section className="py-24 relative overflow-hidden" style={{ background: "var(--gradient-gold-cta)" }}>
        <div className="absolute inset-0 shimmer" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)" }} />
        <div className="container mx-auto px-8 max-w-screen-2xl relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-manrope font-extrabold mb-6 text-primary-foreground">
              Built in India. Trusted by the World.
            </h2>
            <p className="text-lg mb-4 text-primary-foreground/90">
              Every tray, bag, and batch engineered locally under ERP-traceable systems.
            </p>
            <p className="text-xl font-semibold mb-8 text-primary-foreground">
              Partner with KoldPwr for your next production cycle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:shadow-[0_8px_24px_hsla(207,54%,50%,0.3)] transition-shadow">
                <Link to="/contact">Get a Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all">
                <Link to="/contact#downloads">Download Brochure</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
