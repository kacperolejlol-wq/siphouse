import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src="https://cdn.wegic.ai/assets/onepage/agent/images/1771874786406_edited.png?imageMogr2/format/webp"
              alt="SipHouse Logo"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('technologia')}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Technologia SIP
            </button>
            <button
              onClick={() => scrollToSection('oferta')}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Oferta
            </button>
            <button
              onClick={() => scrollToSection('realizacje')}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Realizacje
            </button>
            <button
              onClick={() => scrollToSection('finansowanie')}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Finansowanie
            </button>
            <button
              onClick={() => scrollToSection('opinie')}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Opinie
            </button>
            <button
              onClick={() => scrollToSection('kontakt')}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Kontakt
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:533025030"
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
            >
              <Phone className="w-5 h-5" />
              <span>533 025 030</span>
            </a>
            <button
              onClick={() => scrollToSection('kontakt')}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Darmowa wycena
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden py-4 border-t border-border"
          >
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('technologia')}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Technologia SIP
              </button>
              <button
                onClick={() => scrollToSection('oferta')}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Oferta
              </button>
              <button
                onClick={() => scrollToSection('realizacje')}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Realizacje
              </button>
              <button
                onClick={() => scrollToSection('finansowanie')}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Finansowanie
              </button>
              <button
                onClick={() => scrollToSection('opinie')}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Opinie
              </button>
              <button
                onClick={() => scrollToSection('kontakt')}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Kontakt
              </button>
              <a
                href="tel:533025030"
                className="flex items-center gap-2 py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                <Phone className="w-5 h-5" />
                <span>533 025 030</span>
              </a>
              <button
                onClick={() => scrollToSection('kontakt')}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity text-center"
              >
                Darmowa wycena
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
