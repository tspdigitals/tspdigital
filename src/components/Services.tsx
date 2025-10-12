import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Smartphone, Tablet, Palette, TrendingUp } from "lucide-react";

const services = [
  {
    title: "Web Development",
    description: "Custom website development with modern technologies, responsive design, and seamless user experiences.",
    icon: Globe,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Android App Development",
    description: "Native Android applications built with cutting-edge technology, optimized performance, and intuitive interfaces.",
    icon: Smartphone,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "iOS App Development",
    description: "Premium iOS applications designed for Apple ecosystem, delivering exceptional user experience and functionality.",
    icon: Tablet,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "UI/UX Design",
    description: "Beautiful, user-centered designs that combine aesthetics with functionality to create memorable digital experiences.",
    icon: Palette,
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Digital Marketing",
    description: "Strategic marketing solutions including SEO, social media, and content marketing to grow your online presence.",
    icon: TrendingUp,
    gradient: "from-indigo-500 to-blue-500",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-muted cursor-pointer animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
