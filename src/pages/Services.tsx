import { motion } from "framer-motion";
import { 
  MapPin, 
  Truck, 
  MessageSquare, 
  Shield,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import smartTruck from "@/assets/smart-truck.jpg";

const services = [
  {
    icon: MapPin,
    title: "Location-Based Garbage Tracking",
    description: "Track garbage bin locations in real-time using advanced GPS and mapping technology.",
    features: [
      "Real-time bin location on interactive map",
      "Fill-level monitoring with alerts",
      "Historical data and patterns",
      "Route optimization suggestions"
    ],
    color: "bg-eco-sky/10 text-eco-sky"
  },
  {
    icon: Truck,
    title: "Vehicle Tracking",
    description: "Monitor garbage collection vehicles in real-time for efficient fleet management.",
    features: [
      "Live vehicle tracking dashboard",
      "Route completion status",
      "Driver performance metrics",
      "Fuel efficiency monitoring"
    ],
    color: "bg-eco-leaf/10 text-eco-leaf"
  },
  {
    icon: MessageSquare,
    title: "People Queries",
    description: "Enable citizens to raise waste-related issues, requests, and feedback easily.",
    features: [
      "Online complaint submission",
      "Request pickup services",
      "Track complaint status",
      "Community feedback system"
    ],
    color: "bg-eco-sun/10 text-eco-sun"
  },
  {
    icon: Shield,
    title: "Compliance Monitoring",
    description: "Ensure waste management rules and regulations are followed across the city.",
    features: [
      "Regulatory compliance tracking",
      "Violation detection alerts",
      "Audit trail and reporting",
      "Environmental impact assessment"
    ],
    color: "bg-accent/10 text-accent"
  }
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-eco-mint/20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Our Services
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Comprehensive Waste
              <br />
              <span className="eco-text-gradient">Management Solutions</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From real-time tracking to citizen engagement, our integrated 
              platform provides everything needed for modern, efficient waste management.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover-lift border-border/50 overflow-hidden group">
                  <CardHeader className="pb-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <service.icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-card-foreground mb-2">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-3">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Tracking Showcase */}
      <section className="py-20 lg:py-28 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border border-border">
                <Truck className="w-4 h-4 text-eco-leaf" />
                <span className="text-sm font-medium text-foreground">
                  Fleet Management
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                Smart Vehicle Tracking for
                <br />
                <span className="eco-text-gradient">Optimized Collection</span>
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Our GPS-enabled garbage trucks provide real-time location data, 
                enabling efficient route planning and reduced operational costs. 
                Monitor your entire fleet from a centralized dashboard.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Live Location</h4>
                    <p className="text-sm text-muted-foreground">
                      Track vehicles on an interactive map in real-time
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border">
                  <div className="w-12 h-12 rounded-xl bg-eco-leaf/10 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-eco-leaf" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Route Completion</h4>
                    <p className="text-sm text-muted-foreground">
                      Monitor collection progress and route efficiency
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={smartTruck}
                  alt="Smart garbage truck with GPS"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-eco-leaf/20 blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 eco-gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Transform Your Waste Management?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Contact our team to learn how our smart solutions can help 
              your city achieve its sustainability goals.
            </p>
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="group">
                Get in Touch
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
