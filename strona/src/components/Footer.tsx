import { Instagram, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div>
            <img
              src="https://cdn.wegic.ai/assets/onepage/agent/images/1771874786406_edited.png?imageMogr2/format/webp"
              alt="SipHouse Logo"
              className="h-12 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-sm text-background/80 mb-4">
              Kompleksowa budowa domów w technologii SIP na terenie całej Polski. Szybciej, taniej i cieplej niż tradycyjnie.
            </p>
            <a
              href="https://www.instagram.com/siphouse.com.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-background hover:text-primary transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span className="text-sm">@siphouse.com.pl</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Nawigacja</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('technologia')}
                  className="text-sm text-background/80 hover:text-primary transition-colors"
                >
                  Technologia SIP
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('oferta')}
                  className="text-sm text-background/80 hover:text-primary transition-colors"
                >
                  Oferta
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('realizacje')}
                  className="text-sm text-background/80 hover:text-primary transition-colors"
                >
                  Realizacje
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('finansowanie')}
                  className="text-sm text-background/80 hover:text-primary transition-colors"
                >
                  Finansowanie
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="text-sm text-background/80 hover:text-primary transition-colors"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Offer */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Nasza oferta</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Domy jednorodzinne</li>
              <li>Domy na zgłoszenie</li>
              <li>Zestawy do montażu</li>
              <li>Garaże z płyt SIP</li>
              <li>Pawilony handlowe</li>
              <li>Panele SIP hurt</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:533025030"
                  className="flex items-start gap-2 text-sm text-background/80 hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <p>Tomasz Olejniczak</p>
                    <p className="font-semibold">533 025 030</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="tel:789191021"
                  className="flex items-start gap-2 text-sm text-background/80 hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <p>Oleksandr Iepishyn</p>
                    <p className="font-semibold">789 191 021</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:biurosiphouse@gmail.com"
                  className="flex items-start gap-2 text-sm text-background/80 hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="break-all">biurosiphouse@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:t.olejniczak@siphouse.pl"
                  className="flex items-start gap-2 text-sm text-background/80 hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="break-all">t.olejniczak@siphouse.pl</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:o.iepishyn@siphouse.pl"
                  className="flex items-start gap-2 text-sm text-background/80 hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="break-all">o.iepishyn@siphouse.pl</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-background/80">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Serbinowska 15/43, Kalisz</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-6 text-center text-sm text-background/60">
          <p>&copy; {new Date().getFullYear()} SipHouse. Wszystkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
}
