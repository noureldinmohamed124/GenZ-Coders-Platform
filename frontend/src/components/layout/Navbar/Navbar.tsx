import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/common/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Routes } from "@/constants/routes";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Programs", href: "/#programs" },
    { name: "Why Gen Z", href: "/#why-us" },
    { name: "Creator Mindset", href: "/#mindset" },
    { name: "Learning Journey", href: "/#journey" },
    { name: "Projects", href: "/#projects" },
    { name: "FAQ", href: "/#faq" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-30 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-border py-3"
            : "bg-white py-5 border-b border-transparent"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link to={Routes.Home} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center font-extrabold text-xl shadow-subtle group-hover:scale-105 transition-transform">
                Z
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-text-primary leading-tight">
                  Gen Z <span className="text-primary">Coders</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-text-secondary">
                  Academy
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-text-secondary hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Action CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <Link to={Routes.Consultation}>
                <Button variant="ghost" size="sm">
                  Free Consultation
                </Button>
              </Link>
              <Link to={Routes.Registration}>
                <Button variant="primary" size="sm" rightIcon={<Sparkles className="w-3.5 h-3.5" />}>
                  Register Now
                </Button>
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link to={Routes.Registration} className="sm:hidden">
                <Button variant="primary" size="sm">
                  Register
                </Button>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-text-primary hover:bg-surface rounded-xl border border-border transition-colors"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
};

export default Navbar;
