import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { MapPin, Mail, Phone, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    productInterest: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Thank you! Our team will reach out within 24 hours.", {
      description: "We've received your inquiry successfully.",
    });

    setFormData({
      name: "",
      email: "",
      company: "",
      productInterest: "",
      message: "",
    });

    setIsSubmitting(false);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Header */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-background" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "repeating-linear-gradient(0deg, hsl(var(--border)) 0, hsl(var(--border)) 1px, transparent 1px, transparent 20px), repeating-linear-gradient(90deg, hsl(var(--border)) 0, hsl(var(--border)) 1px, transparent 1px, transparent 20px)" }} />
        <div className="container mx-auto px-8 max-w-screen-2xl relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-extrabold leading-tight mb-6">
              Get in Touch. We're Closer Than You Think.
            </h1>
            <p className="text-xl md:text-2xl font-inter font-medium text-primary mb-6">
              Partner with India's first ERP-traceable electronics packaging manufacturer.
            </p>
            <div className="tricolor-line w-32 mx-auto animate-fade-up" />
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card p-8 rounded-xl border border-border shadow-card">
              <h2 className="text-3xl md:text-4xl font-manrope font-extrabold mb-8">
                Send Us Your Inquiry.
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="font-grotesk text-sm text-foreground">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="mt-2 bg-input border-border focus:ring-2 focus:ring-secondary focus:border-transparent"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="font-grotesk text-sm text-foreground">
                    Work Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="mt-2 bg-input border-border focus:ring-2 focus:ring-secondary focus:border-transparent"
                  />
                </div>

                <div>
                  <Label htmlFor="company" className="font-grotesk text-sm text-foreground">
                    Company (Optional)
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    className="mt-2 bg-input border-border focus:ring-2 focus:ring-secondary focus:border-transparent"
                  />
                </div>

                <div>
                  <Label htmlFor="productInterest" className="font-grotesk text-sm text-foreground">
                    Product Interest *
                  </Label>
                  <Select
                    value={formData.productInterest}
                    onValueChange={(value) => handleChange("productInterest", value)}
                    required
                  >
                    <SelectTrigger className="mt-2 bg-input border-border">
                      <SelectValue placeholder="Select a product" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="esd-trays">ESD Trays</SelectItem>
                      <SelectItem value="mbb">Moisture Barrier Bags</SelectItem>
                      <SelectItem value="solder-paste">Solder Paste</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message" className="font-grotesk text-sm text-foreground">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className="mt-2 bg-input border-border focus:ring-2 focus:ring-secondary focus:border-transparent"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:shadow-[0_4px_16px_hsla(43,51%,60%,0.2)] transition-shadow"
                  size="lg"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-manrope font-bold mb-6">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border shadow-soft">
                    <MapPin className="text-secondary mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold mb-1">Factory & R&D Center</p>
                      <p className="text-muted-foreground">Pune, Maharashtra, India</p>
                      <p className="text-sm text-muted-foreground italic mt-2">Factory audits by appointment</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border shadow-soft">
                    <Mail className="text-secondary mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold mb-1 text-foreground">Email</p>
                      <a href="mailto:info@koldpwr.com" className="text-secondary hover:underline">
                        info@koldpwr.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border shadow-soft">
                    <Phone className="text-secondary mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold mb-1 text-foreground">Phone</p>
                      <a href="tel:+911234567890" className="text-secondary hover:underline">
                        +91 12345 67890
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[hsl(207,54%,96%)] p-6 rounded-lg border border-secondary/30 shadow-soft">
                <h4 className="font-manrope font-bold text-lg mb-3 text-foreground">Quick Response Promise</h4>
                <p className="text-sm text-muted-foreground">
                  Our team typically responds to inquiries within 24 hours during business days.
                  For urgent requirements, please mention it in your message.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section id="downloads" className="py-24 bg-light-surface" style={{ background: "hsl(var(--light-surface))" }}>
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-manrope font-extrabold mb-4">
              Technical Documents & Brochures.
            </h2>
            <p className="text-lg text-muted-foreground">
              All downloads are digitally verified and up-to-date.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: "ESD Tray Specifications", subtitle: "Complete technical datasheet" },
              { title: "Moisture Barrier Bag Datasheet", subtitle: "Material specs & certifications" },
              { title: "Solder Paste Handling Guide", subtitle: "Best practices & storage" },
            ].map((doc, i) => (
              <div
                key={i}
                className="group p-6 bg-card rounded-xl border border-border hover:border-secondary/50 transition-all duration-300 shadow-soft hover:shadow-card cursor-pointer"
              >
                <div className="flex items-center gap-4 mb-3">
                  <FileText className="text-secondary group-hover:scale-110 transition-transform" size={32} />
                  <div className="flex-1">
                    <h3 className="font-manrope font-bold">{doc.title}</h3>
                    <p className="text-sm text-muted-foreground">{doc.subtitle}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full border-secondary text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground hover:shadow-[0_4px_16px_hsla(207,54%,50%,0.15)] transition-all">
                  Download PDF
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-background border-t-2 border-primary">
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <h2 className="text-4xl font-manrope font-extrabold text-center mb-12">Visit Us.</h2>

          <div className="relative rounded-xl overflow-hidden border-2 border-primary shadow-elevated" style={{ height: "500px" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.3036344475286!2d73.8567437!3d18.5204303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c0779cfa13c3%3A0x60e5e102c0c22e94!2sPune%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="KoldPwr Factory Location"
            />
            <div className="absolute top-4 left-4 bg-card/95 backdrop-blur-sm p-4 rounded-lg border border-border shadow-soft">
              <p className="font-inter font-medium text-sm text-foreground">Factory & R&D Center — Pune, Maharashtra</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20" style={{ background: "var(--gradient-gold-cta)" }}>
        <div className="container mx-auto px-8 max-w-screen-2xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-manrope font-extrabold mb-4 text-primary-foreground">
              Ready to Get Started?
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90">
              Let's build India's most reliable electronics packaging network — together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:shadow-[0_8px_24px_hsla(207,54%,50%,0.3)] transition-shadow">
                Request a Call
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all">
                Upload Specs
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
