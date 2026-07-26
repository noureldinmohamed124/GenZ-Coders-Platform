import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Routes } from "@/constants/routes";

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string }[];
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  navLinks,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-xs sm:max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                <Link to={Routes.Home} onClick={onClose} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
                    Z
                  </div>
                  <span className="font-extrabold text-lg tracking-tight text-text-primary">
                    Gen Z <span className="text-primary">Coders</span>
                  </span>
                </Link>
                <button
                  onClick={onClose}
                  className="p-2 text-text-secondary hover:text-text-primary rounded-xl hover:bg-surface transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between px-4 py-3 text-base font-semibold text-text-primary hover:text-primary hover:bg-surface rounded-xl transition-all"
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-4 h-4 text-text-secondary opacity-50" />
                  </a>
                ))}
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="border-t border-gray-100 pt-6 mt-6 space-y-3">
              <Link to={Routes.Consultation} onClick={onClose} className="block">
                <Button variant="secondary" fullWidth size="md">
                  Book Free Consultation
                </Button>
              </Link>
              <Link to={Routes.Registration} onClick={onClose} className="block">
                <Button variant="primary" fullWidth size="md" rightIcon={<Sparkles className="w-4 h-4" />}>
                  Register Now
                </Button>
              </Link>
              <p className="text-center text-xs text-text-secondary pt-2">
                From Consumer To Creator
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
