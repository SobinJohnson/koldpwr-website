import { FC } from "react";
import { ShieldCheck, Zap, TrendingUp, GitCommit, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About: FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center text-center overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, hsl(var(--border)) 0, hsl(var(--border)) 1px, transparent 1px, transparent 20px), repeating-linear-gradient(90deg, hsl(var(--border)) 0, hsl(var(--border)) 1px, transparent 1px, transparent 20px)",
          }}
        />
        <div className="relative z-10 px-8 max-w-screen-xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-extrabold leading-tight mb-6">
            Made in India. Built for the World.
          </h1>
          <p className="text-xl md:text-2xl font-inter font-medium text-secondary mb-6">
            Redefining precision packaging for India’s electronics industry.
          </p>
          <div className="tricolor-line w-32 mx-auto animate-fade-up" />
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-8 max-w-screen-2xl grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <h2 className="text-4xl font-manrope font-extrabold mb-6 text-foreground">
              Our Story
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              KoldPwr was founded with one mission — to build India’s first ERP-traceable,
              locally engineered electronics packaging ecosystem. What began as an initiative
              to replace imports has grown into a precision manufacturing operation built
              around speed, quality, and transparency.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every tray, bag, and batch leaving our facility is engineered and digitally
              verified — merging Make-in-India pride with global process discipline.
            </p>
          </div>
          <div className="md:col-span-5">
            <img
              src="/src/assets/esd-tray.jpg"
              alt="Factory shot"
              className="rounded-xl shadow-card border border-border"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-muted/40 border-t border-border">
        <div className="container mx-auto px-8 max-w-screen-2xl grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-manrope font-extrabold mb-4 text-foreground">
              Our Mission
            </h3>
            <p className="text-lg text-muted-foreground opacity-90 leading-relaxed">
              To empower India’s electronics manufacturers with world-class, traceable, and
              customizable packaging — designed, produced, and supported locally.
            </p>
          </div>
          <div>
            <h3 className="text-3xl font-manrope font-extrabold mb-4 text-foreground">
              Our Vision
            </h3>
            <p className="text-lg text-muted-foreground opacity-90 leading-relaxed">
              To establish India as the global center of excellence for electronics packaging
              and materials by 2030 — where speed, precision, and transparency define every process.
            </p>
          </div>
        </div>
      </section>

      {/* The KoldPwr Code */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-8 max-w-screen-2xl text-center">
          <h2 className="text-4xl font-manrope font-extrabold mb-12 text-foreground">
            The KoldPwr Code
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
            {[
              { icon: ShieldCheck, title: "Precision", desc: "Every tolerance engineered." },
              { icon: Zap, title: "Integrity", desc: "Transparency in every batch." },
              { icon: TrendingUp, title: "Innovation", desc: "Constant R&D for performance." },
              { icon: GitCommit, title: "Responsibility", desc: "Eco-efficient manufacturing." },
              { icon: Users, title: "Partnership", desc: "Local support. Global mindset." },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex flex-col items-center bg-background p-6 rounded-lg border border-border shadow-soft hover:shadow-card transition-shadow"
              >
                <Icon className="w-14 h-14 text-secondary mb-4" />
                <h4 className="text-xl font-bold text-foreground mb-2">{title}</h4>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Snapshot */}
      <section className="py-24 bg-muted border-t border-border">
        <div className="container mx-auto px-8 max-w-screen-2xl text-center">
          <h2 className="text-4xl font-manrope font-extrabold mb-12 text-foreground">
            Where Precision Takes Shape.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "industry-defense.jpg",
              "industry-ems.jpg",
              "industry-ev.jpg",
              "industry-semiconductor.jpg",
              "mbb.jpg",
              "solder-paste.jpg",
            ].map((img, i) => (
              <img
                key={i}
                src={`/src/assets/${img}`}
                alt={`factory-${i}`}
                className="rounded-xl border border-border shadow-card hover:shadow-elevated transition-all"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Make-in-India Declaration */}
      <section
        className="py-24 text-center"
        style={{ background: "var(--gradient-gold-cta)" }}
      >
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <p className="text-2xl italic text-primary-foreground font-manrope">
            “We believe India’s electronics manufacturing deserves packaging as advanced
            as the products it builds.”
          </p>
          <p className="text-lg text-primary-foreground/90 mt-6 font-inter">
            Every solution we create is a step towards a self-reliant, high-precision ecosystem.
          </p>
          <p className="text-lg text-primary-foreground font-semibold mt-12">
            Proudly supporting India’s Electronics Manufacturing Vision 2030.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
