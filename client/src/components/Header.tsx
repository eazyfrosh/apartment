import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

/**
 * Header Component - Minimalist Luxury Navigation
 * Design: Clean, elegant navigation with gold accents
 * Typography: Playfair Display for logo, Lato for nav items
 */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container">
        <div className="flex items-center justify-between py-6">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out">
              <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">Spicerhaart</h1>
                <p className="text-xs text-muted-foreground">Real Estate</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/properties">
              <span className="text-foreground hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                Properties
              </span>
            </Link>
            <Link href="/about">
              <span className="text-foreground hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                About
              </span>
            </Link>
            <Link href="/contact">
              <span className="text-foreground hover:text-accent transition-all duration-300 ease-out cursor-pointer">
                Contact
              </span>
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-foreground hover:text-accent">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-all duration-300 ease-out"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-6 border-t border-border pt-6 flex flex-col gap-4">
            <Link href="/properties">
              <span className="block text-foreground hover:text-accent transition-all duration-300 ease-out cursor-pointer py-2">
                Properties
              </span>
            </Link>
            <Link href="/about">
              <span className="block text-foreground hover:text-accent transition-all duration-300 ease-out cursor-pointer py-2">
                About
              </span>
            </Link>
            <Link href="/contact">
              <span className="block text-foreground hover:text-accent transition-all duration-300 ease-out cursor-pointer py-2">
                Contact
              </span>
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Link href="/login">
                <Button variant="outline" className="w-full">
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="w-full bg-accent text-accent-foreground">
                  Sign Up
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
