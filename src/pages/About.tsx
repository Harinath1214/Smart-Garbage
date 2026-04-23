import { motion } from "framer-motion";
import { 
  Brain, 
  Cpu, 
  Recycle, 
  Target, 
  BarChart3, 
  Globe,
  Leaf,
  Zap,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-smart-bins.jpg";
import aiImage from "@/assets/ai-classification.jpg";
import iotImage from "@/assets/iot-sensors.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const features = [
  {
    icon: Brain,
    title: "AI-Powered Classification",
    description: "Deep learning models accurately identify and categorize waste materials in real-time."
  },
  {
    icon: Cpu,
    title: "Smart Sensors",
    description: "IoT-enabled bins with fill-level sensors optimize collection routes and schedules."
  },
  {
    icon: Recycle,
    title: "Improved Recycling",
    description: "Accurate sorting increases recycling rates and reduces contamination."
  },
  {
    icon: Target,
    title: "Precision Detection",
    description: "Multi-category classification including plastic, metal, paper, glass, and organic waste."
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Comprehensive dashboards provide insights into waste patterns and trends."
  },
  {
    icon: Globe,
    title: "Sustainable Cities",
    description: "Contributing to cleaner, more sustainable urban environments worldwide."
  }
];

const objectives = [
  "Automate waste classification using machine learning",
  "Reduce manual sorting errors and labor costs",
  "Increase recycling efficiency by up to 40%",
  "Enable real-time monitoring of waste bins",
  "Provide actionable insights for city planners"
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Smart garbage classification system"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-eco-forest/95 via-primary/85 to-primary/70" />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-1/4 right-1/4 w-20 h-20 rounded-full bg-eco-leaf/20 blur-xl"
          />
          <motion.div
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-1/3 left-1/4 w-32 h-32 rounded-full bg-accent/20 blur-xl"
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-eco-leaf/20 backdrop-blur-sm border border-eco-leaf/30 mb-6"
            >
              <Leaf className="w-4 h-4 text-eco-leaf" />
              <span className="text-sm font-medium text-eco-mint">
                AI-Powered Waste Management
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight"
            >
              Smart Garbage
              <br />
              <span className="text-eco-leaf">Classification System</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-2xl"
            >
              Revolutionizing waste management with artificial intelligence. 
              Our system automatically classifies garbage into categories, 
              enabling efficient recycling and a cleaner environment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/prediction">
                <Button size="lg" variant="secondary" className="group">
                  Try Prediction
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Explore Services
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-primary-foreground/70 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            {/* Content */}
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-secondary-foreground">
                  About the Project
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                Transforming Waste Management with{" "}
                <span className="eco-text-gradient">Intelligent Technology</span>
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                The Smart Garbage Classification System leverages cutting-edge machine 
                learning algorithms to automatically identify and categorize waste materials. 
                By analyzing images of garbage, our AI can distinguish between recyclables, 
                organic waste, and general trash with remarkable accuracy.
              </p>

              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Our Objectives
                </h3>
                <ul className="space-y-3">
                  {objectives.map((objective, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <span className="text-muted-foreground">{objective}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              variants={fadeInUp}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={aiImage}
                  alt="AI Classification visualization"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-2xl bg-accent/20 blur-2xl" />
              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-primary/10 blur-2xl" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How AI Works Section */}
      <section className="py-20 lg:py-28 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border border-border mb-4">
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                AI Technology
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              How Our AI Classifies Garbage
            </h2>
            <p className="text-lg text-muted-foreground">
              Our deep learning models are trained on thousands of waste images 
              to accurately identify and categorize different types of materials.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover-lift bg-card border-border/50">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-card-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Infrastructure Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            {/* Image */}
            <motion.div
              variants={fadeInUp}
              className="relative order-2 lg:order-1"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={iotImage}
                  alt="IoT sensors on smart bins"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div variants={fadeInUp} className="space-y-6 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary">
                <Cpu className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-secondary-foreground">
                  Smart Infrastructure
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                IoT-Enabled
                <br />
                <span className="eco-text-gradient">Waste Management</span>
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Our smart bins are equipped with fill-level sensors, compactors, 
                and communication modules that enable real-time monitoring and 
                optimized collection routes. This reduces operational costs and 
                environmental impact while ensuring cleaner streets.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-xl bg-secondary">
                  <p className="font-display text-3xl font-bold text-primary">40%</p>
                  <p className="text-sm text-muted-foreground">Reduction in waste</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary">
                  <p className="font-display text-3xl font-bold text-primary">95%</p>
                  <p className="text-sm text-muted-foreground">Classification accuracy</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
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
              Ready to Classify Your Waste?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Try our AI-powered prediction tool and see how accurately 
              we can identify different types of garbage.
            </p>
            <Link to="/prediction">
              <Button size="lg" variant="secondary" className="group">
                Start Prediction
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
