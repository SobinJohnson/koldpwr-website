import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import esdTray from "@/assets/esd-tray.jpg";
import mbb from "@/assets/mbb.jpg";
import solderPaste from "@/assets/solder-paste.jpg";

const Products = () => {
  const products = [
    {
      id: "esd-trays",
      title: "ESD Trays & Clamshells",
      tagline: "Precision You Can Stack.",
      description: [
        "Thermoformed anti-static packaging tailored to PCB outlines.",
        "Prevents electrostatic and mechanical damage in transit.",
        "Custom cavities, conductive polymers, and stackable rigidity.",
      ],
      image: esdTray,
      imagePosition: "left",
    },
    {
      id: "mbb",
      title: "Moisture Barrier Bags (MBBs)",
      tagline: "Sealed Against Time.",
      description: [
        "Multi-layer aluminum barrier with ESD & humidity protection.",
        "Ideal for export shipments and long-term component storage.",
        "Supports vacuum sealing & desiccant inclusion.",
      ],
      image: mbb,
      imagePosition: "right",
    },
    {
      id: "paste",
      title: "Solder Paste & Flux Filling",
      tagline: "Consistency in Every Micron.",
      description: [
        "Semi-automated batch filling with viscosity consistency checks.",
        "Controlled environments for shelf-life stability.",
        "ERP-traceable batch codes and labels.",
      ],
      image: solderPaste,
      imagePosition: "left",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-background" style={{ background: "var(--gradient-hero)" }}>
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-extrabold leading-tight mb-6">
              Engineered Protection for Every Circuit.
            </h1>
            <p className="text-xl md:text-2xl font-inter font-medium text-foreground/90 mb-6">
              Designed for precision. Made for India's next generation of electronics.
            </p>
            <div className="tricolor-line w-32 mx-auto mb-8" />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:shadow-[0_4px_16px_hsla(43,51%,60%,0.2)] transition-shadow">
                <Link to="/contact">Get a Custom Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground hover:shadow-[0_4px_16px_hsla(207,54%,50%,0.15)] transition-all">
                <Link to="/contact#downloads">Download Product Brochure</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Overview */}
      <section className="py-16">
        {products.map((product, index) => (
          <div key={product.id} id={product.id} className={`${index % 2 === 0 ? "bg-background" : "bg-light-surface"}`}>
            <div className="container mx-auto px-8 max-w-screen-2xl py-20">
              <div className={`grid md:grid-cols-2 gap-12 items-center ${product.imagePosition === "right" ? "md:flex-row-reverse" : ""}`}>
                <div className={`${product.imagePosition === "right" ? "md:order-2" : ""}`}>
                  <div className="relative overflow-hidden rounded-xl group shadow-card hover:shadow-elevated transition-shadow">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-auto aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
                
                <div className={`${product.imagePosition === "right" ? "md:order-1" : ""}`}>
                  <h2 className="text-3xl md:text-4xl font-manrope font-extrabold mb-3">{product.title}</h2>
                  <p className="text-xl font-inter font-medium text-primary mb-6">{product.tagline}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {product.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-primary mt-1">•</span>
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground hover:shadow-[0_4px_16px_hsla(207,54%,50%,0.15)] transition-all">
                      View Technical Specs
                    </Button>
                    <Button asChild className="bg-primary text-primary-foreground hover:shadow-[0_4px_16px_hsla(43,51%,60%,0.2)] transition-shadow">
                      <Link to="/contact">Request Quote</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            {index < products.length - 1 && <div className="h-px bg-primary/20 mx-auto" style={{ width: "60%" }} />}
          </div>
        ))}
      </section>

      {/* Capabilities Strip */}
      <section className="py-24 bg-light-surface" style={{ background: "hsl(var(--light-surface))" }}>
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <h2 className="text-4xl font-manrope font-bold text-center mb-12">
            Precision Starts at the Source.
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "ERP Traceability",
                description: "Batch-to-operator visibility for every production run.",
              },
              {
                title: "Quality Control",
                description: "Automated inspection with real-time defect detection.",
              },
              {
                title: "Custom Tooling",
                description: "In-house CAD and mold design for perfect PCB fit.",
              },
            ].map((item, i) => (
              <div key={i} className="text-center p-8 bg-card rounded-xl border border-border shadow-soft hover:shadow-card transition-shadow">
                <h3 className="text-xl font-manrope font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Make in India Panel */}
      <section className="py-24 bg-background relative overflow-hidden border-t border-b border-border">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "repeating-linear-gradient(45deg, hsl(var(--foreground)) 0, hsl(var(--foreground)) 1px, transparent 1px, transparent 20px)" }} />
        <div className="container mx-auto px-8 max-w-screen-2xl relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-manrope font-extrabold mb-6">
              Made in India. Built for the World.
            </h2>
            <p className="text-lg text-foreground/90 mb-8">
              Empowering India's electronics ecosystem through traceable, homegrown packaging innovation.
            </p>
            <div className="tricolor-line w-full mx-auto shimmer" />
          </div>
        </div>
      </section>

      {/* CTA Footer Panel */}
      <section className="py-20" style={{ background: "var(--gradient-gold-cta)" }}>
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-manrope font-extrabold mb-4 text-primary-foreground">
              Looking for a Custom Fit?
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90">
              Upload your PCB outline or part dimensions, and we'll build the packaging that fits perfectly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:shadow-glow-blue">
                <Link to="/contact">Upload & Request Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/contact">Talk to Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
