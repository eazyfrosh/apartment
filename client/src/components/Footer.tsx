import { Link } from 'wouter';
import { Mail, Phone, MapPin } from 'lucide-react';

/**
 * Footer Component - Minimalist Luxury Design
 * Design: Clean footer with contact info and links
 */
export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground mt-20">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl lg:text-3xl font-display font-bold mb-4">Spicerhaart</h3>
            <p className="text-sm opacity-80">
              Luxury real estate solutions for discerning clients seeking exceptional properties.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="/properties">
                  <span className="hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                    Browse Properties
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/properties?type=house">
                  <span className="hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                    Homes
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/properties?type=apartment">
                  <span className="hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                    Apartments
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/properties?type=land">
                  <span className="hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                    Land
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="/about">
                  <span className="hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                    About Us
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                    Contact
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy">
                  <span className="hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                    Privacy Policy
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service">
                  <span className="hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                    Terms of Service
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>perrybenjamin433@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1" />
                <span>Colwyn House<br />Sheepen Place<br />Colchester, Essex<br />CO3 3LD, England, UK</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent mb-8"></div>

        {/* Copyright */}
        <div className="text-center text-sm opacity-60">
          <p>&copy; 2024 Spicerhaart Real Estate Firm. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
