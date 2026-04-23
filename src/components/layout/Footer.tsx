import { Recycle, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
                <Recycle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold">Smart Garbage</h3>
                <p className="text-sm opacity-80">Classification System</p>
              </div>
            </div>
            <p className="text-sm opacity-80 max-w-xs">
              Revolutionizing waste management through AI-powered classification
              and smart city solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                About
              </Link>
              <Link to="/services" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Services
              </Link>
              <Link to="/contact" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Contact
              </Link>
              <Link to="/prediction" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Prediction
              </Link>
            </nav>
          </div>

          {/* Eco Info */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold flex items-center gap-2">
              <Leaf className="w-4 h-4" />
              Our Impact
            </h4>
            <div className="space-y-2 text-sm opacity-80">
              <p>🌱 Reducing landfill waste by 40%</p>
              <p>♻️ Improving recycling accuracy</p>
              <p>🌍 Building sustainable cities</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-80">
            © 2026 Smart Garbage Classification System. All rights reserved.
          </p>
          <p className="text-sm opacity-80">
            Made for a greener planet
          </p>
        </div>
      </div>
    </footer>
  );
};
