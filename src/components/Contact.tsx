import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const handleEmailClick = () => {
    window.location.href =
      "mailto:info@tspdigitals.com?subject=Schedule%20a%20Consultation&body=Hello%20Team%2C%0AI%20would%20like%20to%20schedule%20a%20consultation%20regarding%20my%20project.%0A%0AThank%20you!";
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom duration-700">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 animate-in fade-in slide-in-from-bottom duration-700 delay-100">
            Let's discuss how we can help transform your ideas into successful digital solutions
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg animate-in fade-in slide-in-from-bottom duration-700 delay-200">
              <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Email Us</h3>
              <p className="text-muted-foreground text-sm">info@tspdigitals.com</p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg animate-in fade-in slide-in-from-bottom duration-700 delay-300">
              <Phone className="w-8 h-8 text-accent mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Call Us</h3>
              <p className="text-muted-foreground text-sm">654179916</p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg animate-in fade-in slide-in-from-bottom duration-700 delay-500">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Visit Us</h3>
              <p className="text-muted-foreground text-sm">Address revealing soon</p>
            </div>
          </div>

          <Button
            size="lg"
            variant="gradient"
            onClick={handleEmailClick}
            className="animate-in fade-in slide-in-from-bottom duration-700 delay-700"
          >
            Schedule a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
