import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Expert team with years of industry experience",
  "Agile development methodology for faster delivery",
  "24/7 support and maintenance services",
  "Scalable solutions that grow with your business",
  "Competitive pricing with transparent quotes",
  "On-time delivery guaranteed",
];

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Why Choose TPS?
            </h2>
            <p className="text-lg text-muted-foreground">
              We are a passionate team of developers, designers, and digital marketers committed to delivering exceptional results. Our mission is to help businesses thrive in the digital landscape through innovative solutions and cutting-edge technology.
            </p>
            <p className="text-lg text-muted-foreground">
              From startups to established enterprises, we provide custom software development, mobile applications, and digital marketing strategies that drive real business growth.
            </p>
          </div>

          <div className="space-y-4 animate-in fade-in slide-in-from-right duration-700">
            {benefits.map((benefit, index) => (
              <div
                key={benefit}
                className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
