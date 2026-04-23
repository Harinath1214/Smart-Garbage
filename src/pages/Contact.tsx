import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Building2, 
  Clock,
  Send
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const officials = [
  {
    name: "John Kumar",
    designation: "Municipal Commissioner",
    phone: "+91 98765 43210",
    email: "commissioner@smartcity.gov"
  },
  {
    name: "Anita Rao",
    designation: "Waste Management Officer",
    phone: "+91 98765 43211",
    email: "waste.officer@smartcity.gov"
  },
  {
    name: "Rajesh Sharma",
    designation: "Environmental Coordinator",
    phone: "+91 98765 43212",
    email: "environment@smartcity.gov"
  },
  {
    name: "Priya Patel",
    designation: "Public Relations Officer",
    phone: "+91 98765 43213",
    email: "pro@smartcity.gov"
  },
  {
    name: "Suresh Verma",
    designation: "Technical Head",
    phone: "+91 98765 43214",
    email: "tech.head@smartcity.gov"
  },
  {
    name: "Meera Singh",
    designation: "Citizen Services Manager",
    phone: "+91 98765 43215",
    email: "citizen.services@smartcity.gov"
  }
];

const contactInfo = [
  {
    icon: Building2,
    title: "Head Office",
    content: "Smart City Municipal Corporation, Civil Lines, City Center - 400001"
  },
  {
    icon: Phone,
    title: "Helpline",
    content: "1800-XXX-XXXX (Toll Free)"
  },
  {
    icon: Mail,
    title: "General Enquiries",
    content: "info@smartcity.gov"
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: "Mon - Sat: 9:00 AM - 6:00 PM"
  }
];

const Contact = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-eco-mint/20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Send className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Contact Us
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Get in Touch with
              <br />
              <span className="eco-text-gradient">Our Team</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions about our smart waste management solutions? 
              Our dedicated team is here to help you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center hover-lift border-border/50">
                  <CardContent className="pt-6 pb-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <info.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {info.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {info.content}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Officials Table */}
      <section className="py-20 lg:py-28 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Administrative Officials
            </h2>
            <p className="text-muted-foreground">
              Connect with our key personnel for specific queries and assistance.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Desktop Table */}
            <Card className="hidden md:block border-border/50 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-primary-foreground font-semibold">Name</TableHead>
                    <TableHead className="text-primary-foreground font-semibold">Designation</TableHead>
                    <TableHead className="text-primary-foreground font-semibold">Phone</TableHead>
                    <TableHead className="text-primary-foreground font-semibold">Email</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {officials.map((official, index) => (
                    <TableRow key={index} className="hover:bg-muted/50">
                      <TableCell className="font-medium text-foreground">
                        {official.name}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {official.designation}
                      </TableCell>
                      <TableCell>
                        <a 
                          href={`tel:${official.phone.replace(/\s/g, '')}`}
                          className="flex items-center gap-2 text-primary hover:underline"
                        >
                          <Phone className="w-4 h-4" />
                          {official.phone}
                        </a>
                      </TableCell>
                      <TableCell>
                        <a 
                          href={`mailto:${official.email}`}
                          className="flex items-center gap-2 text-primary hover:underline"
                        >
                          <Mail className="w-4 h-4" />
                          {official.email}
                        </a>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {officials.map((official, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg font-semibold text-foreground">
                        {official.name}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {official.designation}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <a 
                        href={`tel:${official.phone.replace(/\s/g, '')}`}
                        className="flex items-center gap-2 text-sm text-primary"
                      >
                        <Phone className="w-4 h-4" />
                        {official.phone}
                      </a>
                      <a 
                        href={`mailto:${official.email}`}
                        className="flex items-center gap-2 text-sm text-primary break-all"
                      >
                        <Mail className="w-4 h-4 flex-shrink-0" />
                        {official.email}
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Find Us
            </h2>
            <p className="text-muted-foreground">
              Visit our office or locate the nearest smart waste collection point.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden border-border/50">
              <div className="h-80 bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <MapPin className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-muted-foreground">
                    Interactive map will be available soon
                  </p>
                  <p className="text-sm text-muted-foreground/70">
                    Smart City Municipal Corporation, City Center
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
